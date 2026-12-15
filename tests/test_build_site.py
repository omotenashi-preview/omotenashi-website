import contextlib
import importlib.util
import io
from pathlib import Path
import re
import tempfile
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('build_site', ROOT / 'build_site.py')
site = importlib.util.module_from_spec(spec)
spec.loader.exec_module(site)


class BilingualBuildTests(unittest.TestCase):
    def test_preview_has_static_english_and_valid_relative_assets(self):
        with tempfile.TemporaryDirectory() as directory, contextlib.redirect_stdout(io.StringIO()):
            output = Path(directory) / 'site'
            site.build(output)
            english = (output / 'en/index.html').read_text()
            self.assertIn('<html lang="en">', english)
            self.assertIn('The heart of Japan,', english)
            self.assertIn('href="../index.html"', english)
            self.assertIn('noindex,nofollow', english)
            self.assertNotIn('rel="canonical"', english)
            self.assertNotIn('assets/../', english)
            self.assertFalse((output / 'sitemap.xml').exists())
            for page in output.rglob('*.html'):
                for asset in re.findall(r'(?:\.\./)?assets/[\w.-]+', page.read_text()):
                    self.assertTrue((page.parent / asset).is_file(), (page, asset))
            self.assertIn('viewBox="160 790 1180 440"', english)

    def test_production_has_self_canonicals_and_reciprocal_languages(self):
        with tempfile.TemporaryDirectory() as directory, contextlib.redirect_stdout(io.StringIO()):
            output = Path(directory) / 'site'
            base = 'https://example.invalid/site/'
            site.build(output, base, True)
            for filename in ['index.html', 'company.html', 'contact.html']:
                ja, en = (site.page_url(base, filename, lang) for lang in ['ja', 'en'])
                for relative, own in [(filename, ja), ('en/' + filename, en)]:
                    html = (output / relative).read_text()
                    self.assertIn(f'rel="canonical" href="{own}"', html)
                    self.assertIn(f'hreflang="ja" href="{ja}"', html)
                    self.assertIn(f'hreflang="en" href="{en}"', html)
                    self.assertNotIn('noindex', html)
            sitemap = ET.parse(output / 'sitemap.xml')
            urls = [node.text for node in sitemap.findall('.//{*}loc')]
            self.assertEqual(len(urls), len(list(output.glob('*.html'))) * 2)
            self.assertIn(base + 'en/', urls)
            self.assertIn('Sitemap: ' + base + 'sitemap.xml', (output / 'robots.txt').read_text())

    def test_indexing_requires_a_real_domain_configuration(self):
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaises(ValueError):
                site.build(Path(directory) / 'site', '', True)


if __name__ == '__main__':
    unittest.main()
