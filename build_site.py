"""Generate static English pages and domain-specific SEO metadata.

Japanese source pages live in dist/*.html; translations live in translations/en.json.
Preview builds remain noindex. Use the real base_url and indexable setting only
when preparing the production domain. No third-party Python modules are required.
"""
from argparse import ArgumentParser
from hashlib import sha256
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import re
import shutil
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'dist'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}
SEO_BLOCK = re.compile(r'\n?<!-- seo:start -->.*?<!-- seo:end -->\n?', re.S)


def attribute(tag, name, value):
    """Change one attribute without lowercasing SVG viewBox/preserveAspectRatio."""
    pattern = re.compile(r'\s' + re.escape(name) + r'(?=[\s=>/])(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?', re.I)
    replacement = '' if value is None else f' {name}="{escape(value, quote=True)}"'
    if pattern.search(tag):
        return pattern.sub(lambda _: replacement, tag, count=1)
    return re.sub(r'\s*/?>$', lambda m: replacement + m.group(), tag)


class EnglishHTML(HTMLParser):
    def __init__(self, copy):
        super().__init__(convert_charrefs=True)
        self.copy, self.parts, self.stack, self.missing = copy, [], [], set()

    def handle_decl(self, decl):
        self.parts.append('<!' + decl + '>')

    def handle_comment(self, comment):
        self.parts.append('<!--' + comment + '-->')

    def start(self, tag, attrs, closed=False):
        values = dict(attrs)
        raw = self.get_starttag_text()
        for key in ['alt', 'aria-label', 'title', 'placeholder']:
            if key in values:
                raw = attribute(raw, key, self.copy.get(values[key], values[key]))
        if tag == 'meta':
            key = values.get('name', values.get('property'))
            if key in ['description', 'og:title', 'og:description']:
                raw = attribute(raw, 'content', self.copy.get(values['content'], values['content']))
            if key == 'og:locale':
                raw = attribute(raw, 'content', 'en_US')
        if tag == 'html' or 'hero' in values.get('class', '').split():
            raw = attribute(raw, 'lang', 'en')
        # Keep each language's normal page links inside its own directory.
        for key in ['src', 'href', 'srcset', 'imagesrcset']:
            if key not in values:
                continue
            value = values[key]
            if value.startswith('assets/') or key in ['srcset', 'imagesrcset']:
                value = value.replace('assets/', '../assets/')
            elif value.startswith(('styles.css', 'site.js')):
                value = '../' + value
            if value != values[key]:
                raw = attribute(raw, key, value)
        self.parts.append(raw)
        if tag not in VOID and not closed:
            inherited = self.stack[-1][1] if self.stack else False
            self.stack.append((tag, inherited or 'data-keep-language' in values or tag in ['script', 'style']))

    def handle_starttag(self, tag, attrs):
        self.start(tag, attrs)

    def handle_startendtag(self, tag, attrs):
        self.start(tag, attrs, True)

    def handle_endtag(self, tag):
        self.parts.append('</' + tag + '>')
        if self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_data(self, data):
        raw = self.stack and self.stack[-1][0] in ['script', 'style']
        keep = self.stack and self.stack[-1][1]
        key = data.strip()
        if not keep and key:
            if key in self.copy:
                data = data.replace(key, self.copy[key], 1)
            elif re.search(r'[\u3040-\u30ff\u3400-\u9fff]', key):
                self.missing.add(key)
        self.parts.append(data if raw else escape(data, quote=False))


def language_links(filename, language):
    japanese = '../' + filename if language == 'en' else filename
    english = filename if language == 'en' else 'en/' + filename
    active_ja = ' aria-current="true"' if language == 'ja' else ''
    active_en = ' aria-current="true"' if language == 'en' else ''
    return ('<div class="site-language" role="group" aria-label="Language">'
            f'<a href="{japanese}" data-language="ja" hreflang="ja" lang="ja" aria-label="日本語"{active_ja}>JP</a>'
            '<span aria-hidden="true">/</span>'
            f'<a href="{english}" data-language="en" hreflang="en" lang="en" aria-label="English"{active_en}>EN</a></div>')


def page_url(base, filename, language, clean_urls=False):
    if clean_urls and filename != 'index.html':
        filename = filename.removesuffix('.html')
    path = ('' if language == 'ja' else 'en/') + ('' if filename == 'index.html' else filename)
    return base + path


def seo(html, filename, language, base, indexable, clean_urls=False):
    html = SEO_BLOCK.sub('\n', html)
    html = re.sub(r'<meta name="robots" content="[^"]*">',
                  '<meta name="robots" content="' + ('index,follow' if indexable else 'noindex,nofollow') + '">', html)
    if base:
        ja, en = (page_url(base, filename, lang, clean_urls) for lang in ['ja', 'en'])
        own = en if language == 'en' else ja
        block = ('<!-- seo:start -->\n'
                 f'  <link rel="canonical" href="{own}">\n'
                 f'  <link rel="alternate" hreflang="ja" href="{ja}">\n'
                 f'  <link rel="alternate" hreflang="en" href="{en}">\n'
                 f'  <link rel="alternate" hreflang="x-default" href="{ja}">\n'
                 f'  <meta property="og:url" content="{own}">\n'
                 '<!-- seo:end -->\n')
        html = html.replace('</head>', block + '</head>')
    return html


def build(output, base='', indexable=False, clean_urls=False):
    if base:
        url = urlsplit(base)
        if url.scheme != 'https' or not url.hostname or url.query or url.fragment or url.username or url.password:
            raise ValueError('base_url must be an HTTPS site URL without a query or fragment')
        if re.search(r'[\s<>"\']', base):
            raise ValueError('Invalid characters in base_url')
        base = base.rstrip('/') + '/'
    if indexable and not base:
        raise ValueError('Set the real base_url before enabling indexing')
    if output.resolve() != SOURCE.resolve():
        shutil.copytree(SOURCE, output, dirs_exist_ok=True)
    (output / 'en').mkdir(exist_ok=True)
    copy = json.loads((ROOT / 'translations/en.json').read_text())
    script = (SOURCE / 'site.js').read_text()
    script = re.sub(r'/\* english-copy:start \*/.*?/\* english-copy:end \*/',
                    lambda _: '/* english-copy:start */\nconst englishCopy = ' + json.dumps(copy, ensure_ascii=False, indent=2) + ';\n/* english-copy:end */', script, flags=re.S)
    (output / 'site.js').write_text(script)
    css_hash = sha256((output / 'styles.css').read_bytes()).hexdigest()[:10]
    js_hash = sha256(script.encode()).hexdigest()[:10]
    pages = sorted(SOURCE.glob('*.html'))
    missing = set()
    for source in pages:
        html = SEO_BLOCK.sub('\n', source.read_text())
        html = re.sub(r'(?<=href=")styles\.css(?:\?[^"\s]*)?', 'styles.css?v=' + css_hash, html)
        html = re.sub(r'(?<=src=")site\.js(?:\?[^"\s]*)?', 'site.js?v=' + js_hash, html)
        html = re.sub(r'<div class="site-language".*?</div>', lambda _: language_links(source.name, 'ja'), html, flags=re.S)
        (output / source.name).write_text(seo(html, source.name, 'ja', base, indexable, clean_urls))
        parser = EnglishHTML(copy)
        parser.feed(html)
        english = ''.join(parser.parts)
        english = re.sub(r'<div class="site-language".*?</div>', lambda _: language_links(source.name, 'en'), english, flags=re.S)
        (output / 'en' / source.name).write_text(seo(english, source.name, 'en', base, indexable, clean_urls))
        missing.update(parser.missing)
    if missing:
        raise ValueError('Missing English translations:\n' + '\n'.join(sorted(missing)))
    sitemap = output / 'sitemap.xml'
    robots = 'User-agent: *\nAllow: /\n'
    if base:
        namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9'
        ET.register_namespace('', namespace)
        tree = ET.Element('{' + namespace + '}urlset')
        for source in pages:
            for language in ['ja', 'en']:
                item = ET.SubElement(tree, '{' + namespace + '}url')
                ET.SubElement(item, '{' + namespace + '}loc').text = page_url(base, source.name, language, clean_urls)
        ET.indent(tree)
        sitemap.write_bytes(ET.tostring(tree, encoding='utf-8', xml_declaration=True))
        robots += 'Sitemap: ' + base + 'sitemap.xml\n'
    elif sitemap.exists():
        sitemap.unlink()
    (output / 'robots.txt').write_text(robots)
    print(f'Built {len(pages) * 2} static pages; indexing={indexable}; domain={base or "pending"}')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--base-url')
    indexing = parser.add_mutually_exclusive_group()
    indexing.add_argument('--indexable', action='store_true', default=None)
    indexing.add_argument('--no-index', action='store_false', dest='indexable')
    parser.add_argument('--output', type=Path, default=SOURCE)
    args = parser.parse_args()
    config = json.loads((ROOT / 'site-config.json').read_text())
    build(args.output, args.base_url if args.base_url is not None else config['base_url'],
          args.indexable if args.indexable is not None else config['indexable'])
