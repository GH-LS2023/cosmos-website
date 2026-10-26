import io
import json
from pathlib import Path
import sys
import tarfile
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from site_tools import META, ORIGIN, file_map, page_guards, tree_hash, validate
from receiver import activate, inspect, rollback


class PublicationTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.base = Path(self.tmp.name).resolve()
        self.old = self.base / 'releases/original/site'
        self.old.mkdir(parents=True)
        self.html = ('<!doctype html><html lang="zh-CN"><head><link rel="canonical" href="' +
                     ORIGIN + '/"><script defer src="/cosmos-metrics.js" data-cosmos-id="example"></script>' +
                     '</head><body><h1>原文</h1><a href="/analytics-privacy/">统计说明</a>浙ICP备2023052659号-4</body></html>')
        (self.old / 'index.html').write_text(self.html)
        (self.old / 'cosmos-metrics.js').write_text('// tracker')
        (self.old / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: ' + ORIGIN + '/sitemap.xml\n')
        (self.old / 'sitemap.xml').write_text('<urlset><url><loc>' + ORIGIN + '/</loc></url></urlset>')
        (self.old / META).write_text('{"id":"original"}')
        (self.base / 'current').symlink_to(self.old)
        self.config = {'originalFiles': list(file_map(self.old)), 'pageGuards': page_guards(self.old),
                       'sitemapUrls': [ORIGIN + '/']}

    def tearDown(self):
        self.tmp.cleanup()

    def request(self, text=None):
        text = text or self.html.replace('原文', '新文')
        import hashlib
        files = file_map(self.old)
        files['index.html'] = hashlib.sha256(text.encode()).hexdigest()
        request = {'expectedState': inspect(self.base)['stateToken'], 'gitCommit': 'a' * 40,
                   'releaseId': 'gh-aaaaaaaaaaaa-1-1', 'filesBySha256': files}
        return request, self.archive([('index.html', text.encode())])

    def archive(self, entries):
        stream = io.BytesIO()
        with tarfile.open(fileobj=stream, mode='w:gz') as tar:
            for name, data in entries:
                info = tarfile.TarInfo(name)
                info.size = len(data)
                tar.addfile(info, io.BytesIO(data))
        stream.seek(0)
        return stream

    def test_text_change_preserves_other_files_and_rollback(self):
        request, archive = self.request()
        response = activate(request, archive, self.base, self.config, health=False)
        self.assertTrue(response['activated'])
        current = (self.base / 'current').resolve()
        self.assertIn('新文', (current / 'index.html').read_text())
        self.assertEqual((current / 'cosmos-metrics.js').read_bytes(), (self.old / 'cosmos-metrics.js').read_bytes())
        self.assertIn('原文', (self.old / 'index.html').read_text())
        rollback({'expectedState': inspect(self.base)['stateToken']}, self.base)
        self.assertEqual((self.base / 'current').resolve(), self.old)

    def test_stale_state_cannot_overwrite(self):
        request, archive = self.request()
        (self.old / META).write_text('{"id":"changed-by-somebody-else"}')
        with self.assertRaisesRegex(ValueError, 'Production changed'):
            activate(request, archive, self.base, self.config, health=False)
        self.assertEqual((self.base / 'current').resolve(), self.old)

    def test_tampered_or_missing_payload_cannot_activate(self):
        for entries in ([], [('index.html', b'wrong bytes')]):
            request, _ = self.request()
            with self.assertRaises(ValueError):
                activate(request, self.archive(entries), self.base, self.config, health=False)
            self.assertEqual((self.base / 'current').resolve(), self.old)

    def test_archive_traversal_and_duplicate_rejected(self):
        for entries in ([('../outside', b'x')], [('index.html', b'x'), ('index.html', b'x')]):
            request, _ = self.request()
            with self.assertRaises(ValueError):
                activate(request, self.archive(entries), self.base, self.config, health=False)
            self.assertFalse((self.base / 'outside').exists())

    def test_metadata_and_analytics_cannot_disappear(self):
        request, archive = self.request(self.html.replace('data-cosmos-id="example"', 'data-cosmos-id="wrong"'))
        with self.assertRaisesRegex(ValueError, 'Protected metadata'):
            activate(request, archive, self.base, self.config, health=False)
        self.assertEqual((self.base / 'current').resolve(), self.old)

    def test_missing_original_page_rejected(self):
        request, archive = self.request()
        del request['filesBySha256']['sitemap.xml']
        with self.assertRaisesRegex(ValueError, 'Existing production file removed'):
            activate(request, archive, self.base, self.config, health=False)

    def test_stale_rollback_cannot_undo_new_publication(self):
        old_token = inspect(self.base)['stateToken']
        request, archive = self.request()
        activate(request, archive, self.base, self.config, health=False)
        with self.assertRaisesRegex(ValueError, 'Production changed'):
            rollback({'expectedState': old_token}, self.base)


if __name__ == '__main__':
    unittest.main()
