#!/usr/bin/env python3
"""GitHub Actions entry point: compare, upload only changed files, verify publicly."""
import concurrent.futures
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile
import time
from urllib.parse import quote
from urllib.request import Request, urlopen
from site_tools import META, ORIGIN, require, tree_hash

# Avoid Python's built-in site module name collision.
import importlib.util
spec = importlib.util.spec_from_file_location('cosmos_build', Path(__file__).with_name('site.py'))
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
ROOT = builder.ROOT


def rpc(request, archive=None):
    cmd = ['ssh', '-i', os.environ['COSMOS_SSH_KEY_FILE'], '-o', 'BatchMode=yes',
        '-o', 'IdentitiesOnly=yes', '-o', 'StrictHostKeyChecking=yes',
        '-o', 'UserKnownHostsFile=' + os.environ['COSMOS_KNOWN_HOSTS_FILE'],
        '-o', 'ConnectTimeout=20', os.environ['COSMOS_SSH_TARGET']]
    with tempfile.TemporaryFile() as incoming, tempfile.TemporaryFile() as outgoing:
        incoming.write((json.dumps(request) + '\n').encode())
        if archive:
            import shutil
            with Path(archive).open('rb') as f:
                shutil.copyfileobj(f, incoming)
        incoming.seek(0)
        subprocess.run(cmd, stdin=incoming, stdout=outgoing, check=True, timeout=300)
        outgoing.seek(0)
        return json.load(outgoing)


def public_check(site_dir, files):
    names = [n for n in files if n.endswith(('.html', '.js', '.css', '.xml', '.txt'))]
    def verify(name):
        urlpath = '/' + name[:-10] if name.endswith('index.html') else '/' + name
        url = ORIGIN + quote(urlpath, safe='/')
        for attempt in range(3):
            try:
                with urlopen(Request(url, headers={'Cache-Control': 'no-cache',
                    'User-Agent': 'Cosmos-maintenance-acceptance/1.0'}), timeout=25) as res:
                    data = res.read()
                    # Nginx's configured error page is expected to return 404.
                    require(res.status == 200, 'Unexpected status: ' + url)
                require(hashlib.sha256(data).hexdigest() == files[name], 'Public bytes differ: ' + url)
                return name
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(1)
    # Error documents may be served only through nginx error_page and have special status.
    names = [n for n in names if n not in ('404.html', 'legacy-unavailable.html')]
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        return list(pool.map(verify, names))


def main():
    commit = builder.git('rev-parse', 'HEAD')
    head = builder.git('ls-remote', 'origin', 'refs/heads/main').split()[0]
    require(commit == head, 'This workflow is stale: main has moved; deploy latest main')
    dest, result = builder.build(commit)
    state = rpc({'operation': 'inspect'})
    production_commit = state['release'].get('gitCommit')
    if production_commit:
        require(subprocess.run(['git', 'merge-base', '--is-ancestor', production_commit, commit],
            cwd=str(ROOT)).returncode == 0, 'Production contains an unrelated/newer Git commit')
        # Compare deployed bytes to that commit, not just to its release marker.
        old_map = {}
        listing_raw = subprocess.check_output(['git', 'ls-tree', '-rz', production_commit, 'website/'], cwd=str(ROOT))
        for record in listing_raw.split(b'\x00'):
            if not record:
                continue
            metadata, path = record.split(b'\t', 1)
            name = path.decode()[len('website/'):]
            if name != META:
                data = subprocess.check_output(['git', 'cat-file', 'blob', metadata.split()[2]], cwd=str(ROOT))
                old_map[name] = hashlib.sha256(data).hexdigest()
        require(old_map == state['filesBySha256'], 'Unrecorded production changes; synchronize before publishing')
    else:
        config = json.loads((ROOT / 'maintenance/production.json').read_text())
        require(state['contentSha256'] == config['originalContentSha256'], 'Initial production baseline changed')
    changes = [name for name, sha in result['filesBySha256'].items()
               if state['filesBySha256'].get(name) != sha]
    output = ROOT / 'maintenance/output'
    archive = output / 'delta.tar.gz'
    with tarfile.open(str(archive), 'w:gz') as tar:
        for name in changes:
            tar.add(str(dest / name), arcname=name, recursive=False)
    require(builder.git('ls-remote', 'origin', 'refs/heads/main').split()[0] == commit,
            'main moved during preparation; latest workflow will publish')
    release_id = 'gh-%s-%s-%s' % (commit[:12], os.environ['GITHUB_RUN_ID'], os.environ['GITHUB_RUN_ATTEMPT'])
    response = rpc({'operation': 'activate', 'expectedState': state['stateToken'],
        'gitCommit': commit, 'releaseId': release_id, 'filesBySha256': result['filesBySha256']}, archive)
    try:
        current = rpc({'operation': 'inspect'})
        require(current['release']['gitCommit'] == commit, 'Wrong active Git revision')
        checked = public_check(dest, result['filesBySha256'])
        with urlopen(ORIGIN + '/__release.json', timeout=20) as res:
            require(json.load(res)['gitCommit'] == commit, 'Public release marker differs')
    except Exception:
        # Compare-and-swap rollback cannot undo somebody else's successful publication.
        try:
            current = rpc({'operation': 'inspect'})
            if current['release'].get('gitCommit') == commit:
                rpc({'operation': 'rollback', 'expectedState': current['stateToken']})
        finally:
            raise
    evidence = {'gitCommit': commit, 'releaseId': release_id,
        'contentSha256': result['contentSha256'], 'changedFiles': changes,
        'publicVerifiedFiles': len(checked), 'activated': response['activated']}
    (output / 'publication.json').write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(evidence, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
