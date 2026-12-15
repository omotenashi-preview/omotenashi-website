from pathlib import Path
import contextlib
import io
import tempfile
import unittest
import xml.etree.ElementTree as ET

import build_cloudflare


class CloudflareBuildTests(unittest.TestCase):
    def test_clean_urls_and_real_not_found_page(self):
        with tempfile.TemporaryDirectory() as directory, contextlib.redirect_stdout(io.StringIO()):
            output = Path(directory) / 'public'
            build_cloudflare.build_pages(output)
            ja = (output / 'contact.html').read_text()
            en = (output / 'en/contact.html').read_text()
            self.assertIn('rel="canonical" href="https://omote-nashi.info/contact"', ja)
            self.assertIn('rel="canonical" href="https://omote-nashi.info/en/contact"', en)
            self.assertIn('href="../contact"', en)
            self.assertIn('href="../"', (output / 'en/index.html').read_text())
            self.assertIn('href="en/"', (output / 'index.html').read_text())
            self.assertNotIn('href="contact.html', (output / 'recruit.html').read_text())
            urls = [node.text for node in ET.parse(output / 'sitemap.xml').findall('.//{*}loc')]
            self.assertEqual(len(urls), 12)
            self.assertTrue(all(not url.endswith('.html') for url in urls))
            self.assertNotIn('404', ''.join(urls))
            self.assertIn('noindex,nofollow', (output / '404.html').read_text())

    def test_branch_preview_omits_production_canonicals(self):
        with tempfile.TemporaryDirectory() as directory, contextlib.redirect_stdout(io.StringIO()):
            output = Path(directory) / 'public'
            build_cloudflare.build_pages(output, preview=True)
            for path in output.rglob('*.html'):
                self.assertIn('noindex,nofollow', path.read_text())
                self.assertNotIn('rel="canonical"', path.read_text())
            self.assertFalse((output / 'sitemap.xml').exists())
