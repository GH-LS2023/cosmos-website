#!/usr/bin/env python3
"""Build, validate, preview, and bundle the production website with no pip packages."""
import argparse
import functools
import http.server
import io
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tarfile
import zipfile
from site_tools import META, validate, require

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'maintenance/output'


def check(root=None):
    config = json.loads((ROOT / 'maintenance/production.json').read_text())
    return validate(root or ROOT / 'website', config)


def git(*args):
    return subprocess.check_output(['git'] + list(args), cwd=str(ROOT), text=True).strip()


def build(commit=None):
    result = check()
    commit = commit or git('rev-parse', 'HEAD')
    dest = OUTPUT / 'build/site'
    if dest.parent.exists():
        shutil.rmtree(str(dest.parent))
    shutil.copytree(str(ROOT / 'website'), str(dest))
    (dest / META).write_text(json.dumps({'gitCommit': commit,
        'contentSha256': result['contentSha256'], 'repository': 'GH-LS2023/cosmos-website'}, indent=2) + '\n')
    (dest.parent / 'manifest.json').write_text(json.dumps(result, indent=2) + '\n')
    return dest, result


def bundle():
    require(not git('status', '--porcelain', '--untracked-files=no'), 'Commit tracked changes before packaging')
    OUTPUT.mkdir(exist_ok=True, parents=True)
    commit = git('rev-parse', 'HEAD')
    git_bundle = OUTPUT / 'cosmos-website.bundle'
    subprocess.run(['git', 'bundle', 'create', str(git_bundle), '--all'], cwd=str(ROOT), check=True)
    target = OUTPUT / '宇宙官网共享包_程泓宁_Mac.zip'
    with zipfile.ZipFile(str(target), 'w', zipfile.ZIP_DEFLATED) as z:
        z.write(str(git_bundle), 'cosmos-website.bundle')
        for file in ('开始使用.md', 'setup-mac.command'):
            z.write(str(ROOT / 'maintenance' / file), file)
        z.writestr('版本.json', json.dumps({'commit': commit,
            'repository': 'https://github.com/GH-LS2023/cosmos-website',
            'recipient': 'hongningcheng'}, ensure_ascii=False, indent=2))
    import hashlib
    sha = hashlib.sha256(target.read_bytes()).hexdigest()
    target.with_suffix('.zip.sha256').write_text(sha + '  ' + target.name + '\n')
    print(json.dumps({'path': str(target), 'sha256': sha, 'commit': commit}, ensure_ascii=False))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['check', 'build', 'preview', 'bundle', 'doctor'])
    parser.add_argument('--port', type=int, default=4321)
    args = parser.parse_args()
    if args.command == 'check':
        result = check()
        print(json.dumps({k: v for k, v in result.items() if k != 'filesBySha256'}, indent=2))
    elif args.command == 'build':
        path, result = build()
        print(json.dumps({'path': str(path), 'contentSha256': result['contentSha256']}))
    elif args.command == 'preview':
        check()
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT / 'website'))
        server = http.server.ThreadingHTTPServer(('127.0.0.1', args.port), handler)
        print('Preview: http://127.0.0.1:%d/ (Ctrl+C stops)' % args.port, flush=True)
        server.serve_forever()
    elif args.command == 'bundle':
        bundle()
    else:
        print('Python:', sys.version.split()[0])
        print('Project:', ROOT)
        print('Git:', git('--version'))
        print('Remote:', git('remote', 'get-url', 'origin'))
        print('Branch:', git('branch', '--show-current'))
        print('Website:', check()['contentPages'], 'content pages')
        subprocess.run(['gh', 'auth', 'status'], cwd=str(ROOT), check=True)


if __name__ == '__main__':
    main()
