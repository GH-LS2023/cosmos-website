#!/usr/bin/python3
"""Installed root-owned behind a restricted SSH key; accepts only site operations."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
from site_tools import META, MAX_BYTES, MAX_FILES, file_map, require, safe_path, tree_hash, validate

BASE = Path('/var/www/cosmosebike-com')
CONFIG = Path('/usr/local/lib/cosmos-site/production.json')
LOCK = Path('/var/lock/cosmos-site-publish.lock')


def inspect(base=BASE):
    base = Path(base).resolve()
    current = (base / 'current').resolve()
    require(current.is_dir() and current.parent.parent == base / 'releases', 'Invalid current site')
    files = file_map(current)
    raw = (current / META).read_bytes()
    content = tree_hash(files)
    state = hashlib.sha256((str(current) + '\n' + content).encode() + raw).hexdigest()
    return {'current': str(current), 'contentSha256': content, 'stateToken': state,
            'release': json.loads(raw.decode()), 'filesBySha256': files}


def switch(base, site):
    base = Path(base).resolve()
    pending = base / 'current.cosmos-pending'
    if pending.is_symlink():
        pending.unlink()
    require(not pending.exists(), 'Unexpected pending path')
    pending.symlink_to(site)
    os.replace(str(pending), str(base / 'current'))


def activate(request, stream, base=BASE, config=None, health=True):
    base = Path(base).resolve()
    state = inspect(base)
    require(request['expectedState'] == state['stateToken'], 'Production changed; inspect and rebuild')
    commit = request['gitCommit']
    release_id = request['releaseId']
    require(re.fullmatch(r'[0-9a-f]{40}', commit) is not None, 'Invalid Git commit')
    require(re.fullmatch(r'gh-[0-9a-f]{12}-[0-9]+-[0-9]+', release_id) is not None, 'Invalid release ID')
    wanted = request['filesBySha256']
    require(isinstance(wanted, dict) and 0 < len(wanted) <= MAX_FILES, 'Invalid manifest')
    for name, digest in wanted.items():
        safe_path(name)
        require(name != META and re.fullmatch(r'[0-9a-f]{64}', digest) is not None, 'Invalid digest')
    changes = {name for name, sha in wanted.items() if state['filesBySha256'].get(name) != sha}
    release = base / 'releases' / release_id
    require(not release.exists(), 'Release already exists; use a new run attempt')
    old = Path(state['current'])
    with tempfile.TemporaryDirectory(prefix='.cosmos-pending-', dir=str(base / 'releases')) as tmp:
        candidate = Path(tmp) / 'site'
        shutil.copytree(str(old), str(candidate))
        for name in set(state['filesBySha256']) - set(wanted):
            (candidate / name).unlink()
        seen = set()
        total = 0
        with tarfile.open(fileobj=stream, mode='r|gz') as archive:
            for member in archive:
                require(member.isfile() and member.name in changes and member.name not in seen,
                        'Unexpected or duplicate archive entry')
                safe_path(member.name)
                total += member.size
                require(0 <= member.size <= MAX_BYTES and total <= MAX_BYTES, 'Archive too large')
                target = candidate / member.name
                target.parent.mkdir(parents=True, exist_ok=True)
                with archive.extractfile(member) as src, target.open('wb') as dst:
                    shutil.copyfileobj(src, dst)
                target.chmod(0o644)
                require(hashlib.sha256(target.read_bytes()).hexdigest() == wanted[member.name], 'Checksum mismatch')
                seen.add(member.name)
        require(seen == changes, 'Missing changed files')
        require(file_map(candidate) == wanted, 'Complete-site checksum mismatch')
        config = config or json.loads(CONFIG.read_text())
        result = validate(candidate, config)
        marker = {'gitCommit': commit, 'releaseId': release_id,
                  'contentSha256': result['contentSha256'],
                  'repository': 'GH-LS2023/cosmos-website', 'previous': str(old)}
        (candidate / META).write_text(json.dumps(marker, indent=2) + '\n')
        release.mkdir(mode=0o755)
        os.rename(str(candidate), str(release / 'site'))
    switch(base, release / 'site')
    try:
        if health:
            raw = subprocess.check_output(['curl', '--fail', '--silent', '--show-error',
                '--max-time', '20', '--resolve', 'cosmosebike.com:443:127.0.0.1',
                'https://cosmosebike.com/__release.json'], timeout=25)
            require(json.loads(raw.decode()) == marker, 'Local HTTPS release check failed')
    except BaseException:
        switch(base, old)
        raise
    return {'activated': True, 'changedFiles': len(changes), 'release': marker,
            'current': str(release / 'site')}


def rollback(request, base=BASE):
    base = Path(base).resolve()
    state = inspect(base)
    require(state['stateToken'] == request['expectedState'], 'Production changed; rollback refused')
    previous = state['release'].get('previous')
    require(previous is not None, 'No previous managed release')
    target = Path(previous).resolve()
    require(target.parent.parent == base / 'releases' and target.is_dir(), 'Invalid rollback target')
    switch(base, target)
    return {'rolledBack': True, 'current': str(target)}


def main():
    line = sys.stdin.buffer.readline(1024 * 1024 + 1)
    require(len(line) <= 1024 * 1024 and line.endswith(b'\n'), 'Invalid request header')
    request = json.loads(line.decode())
    with LOCK.open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        operation = request.get('operation')
        if operation == 'inspect':
            result = inspect()
        elif operation == 'activate':
            result = activate(request, sys.stdin.buffer)
        elif operation == 'rollback':
            result = rollback(request)
        else:
            raise ValueError('Unsupported operation')
    print(json.dumps(result, ensure_ascii=True, sort_keys=True))


if __name__ == '__main__':
    main()
