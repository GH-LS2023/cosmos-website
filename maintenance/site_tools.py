"""Shared, dependency-free checks for the adopted production source. Python >=3.6."""
import hashlib
import json
import re
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ORIGIN = 'https://cosmosebike.com'
META = '__release.json'
MAX_FILES = 3000
MAX_BYTES = 400 * 1024 * 1024


def require(ok, message):
    if not ok:
        raise ValueError(message)


def safe_path(name):
    p = PurePosixPath(name)
    require(isinstance(name, str) and name and '\\' not in name and '\x00' not in name,
            'Invalid file name')
    require(not p.is_absolute() and str(p) == name and all(x not in ('..', '.') for x in p.parts),
            'Unsafe file path: ' + name)
    require(not any(x.startswith('.') for x in p.parts), 'Hidden file forbidden: ' + name)
    require(p.suffix.lower() not in ('.pem', '.key', '.sqlite', '.db', '.py', '.sh'),
            'Private/executable file forbidden: ' + name)
    return p


def file_map(root):
    root = Path(root)
    result = {}
    for p in sorted(root.rglob('*')):
        require(not p.is_symlink(), 'Symlink forbidden: ' + str(p))
        if p.is_file():
            rel = p.relative_to(root).as_posix()
            safe_path(rel)
            if rel != META:
                result[rel] = hashlib.sha256(p.read_bytes()).hexdigest()
    require(0 < len(result) <= MAX_FILES, 'Invalid file count')
    require(sum((root / name).stat().st_size for name in result) <= MAX_BYTES, 'Site too large')
    return result


def tree_hash(files):
    return hashlib.sha256(json.dumps(files, sort_keys=True, ensure_ascii=True,
                                    separators=(',', ':')).encode()).hexdigest()


class Page(HTMLParser):
    def __init__(self, text):
        HTMLParser.__init__(self, convert_charrefs=True)
        self.canonical = []
        self.robots = []
        self.scripts = []
        self.resources = []
        self.links = []
        self.google = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical.append(a.get('href'))
        if tag == 'meta' and a.get('name') == 'robots':
            self.robots.append(a.get('content', ''))
        if tag == 'meta' and a.get('name') == 'google-site-verification':
            self.google.append(a.get('content'))
        if tag == 'script' and a.get('src') == '/cosmos-metrics.js':
            self.scripts.append(a)
        if tag in ('script', 'img', 'source', 'video'):
            for attr in ('src', 'poster'):
                if a.get(attr):
                    self.resources.append(a[attr])
        if tag == 'link' and a.get('rel') in ('stylesheet', 'modulepreload') and a.get('href'):
            self.resources.append(a['href'])
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])


def page_guards(root):
    result = {}
    for p in sorted(Path(root).rglob('*.html')):
        text = p.read_text(encoding='utf-8')
        page = Page(text)
        result[p.relative_to(root).as_posix()] = {
            'canonical': page.canonical, 'scripts': page.scripts,
            'google': page.google, 'robots': page.robots,
            'icp': re.findall(r'浙ICP备\d+号-\d+', text),
            'privacyLink': '/analytics-privacy/' in page.links,
        }
    return result


def validate(root, config):
    root = Path(root)
    files = file_map(root)
    require(set(config['originalFiles']).issubset(set(files)), 'Existing production file removed')
    guards = page_guards(root)
    for name, expected in config['pageGuards'].items():
        require(guards.get(name) == expected, 'Protected metadata/analytics changed: ' + name)
    for name in files:
        if not name.endswith('.html'):
            continue
        text = (root / name).read_text(encoding='utf-8')
        require('<html' in text.lower() and '</html>' in text.lower(), 'Incomplete HTML: ' + name)
        page = Page(text)
        for ref in page.resources:
            parsed = urlsplit(ref)
            if parsed.scheme or parsed.netloc or not parsed.path:
                continue
            resolved = root / unquote(parsed.path.lstrip('/')) if parsed.path.startswith('/') else root / name.rsplit('/', 1)[0] / unquote(parsed.path) if '/' in name else root / unquote(parsed.path)
            require(resolved.is_file(), 'Missing resource in ' + name + ': ' + ref)
    sitemap = ET.parse(str(root / 'sitemap.xml'))
    urls = [x.text for x in sitemap.iter() if x.tag.endswith('}loc') or x.tag == 'loc']
    require(set(config['sitemapUrls']).issubset(set(urls)), 'Existing sitemap URL removed')
    for url in urls:
        require(url.startswith(ORIGIN + '/'), 'Wrong sitemap origin: ' + str(url))
        p = root / unquote(urlsplit(url).path.lstrip('/')) / 'index.html'
        require(p.is_file(), 'Missing sitemap page: ' + url)
        require(Page(p.read_text(encoding='utf-8')).canonical == [url], 'Wrong canonical: ' + url)
    robots = (root / 'robots.txt').read_text(encoding='utf-8')
    require('Disallow: /\n' not in robots and ORIGIN + '/sitemap.xml' in robots,
            'Production robots changed to block indexing')
    return {'files': len(files), 'contentPages': len(urls), 'htmlFiles': len(guards),
            'contentSha256': tree_hash(files), 'filesBySha256': files}
