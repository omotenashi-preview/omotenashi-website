"""Build the static website for Cloudflare Pages without changing local previews."""
from pathlib import Path
import json
import os
import re

from build_site import ROOT, build


def build_pages(output, preview=False):
    config = json.loads((ROOT / 'site-config.json').read_text())
    form_id = '' if preview else config.get('formspree_id', '')
    if form_id and not re.fullmatch('[a-zA-Z0-9]+', form_id):
        raise ValueError('Invalid Formspree form ID')
    build(output, '' if preview else config['base_url'],
          False if preview else config['indexable'], clean_urls=True)
    for path in output.rglob('*.html'):
        html = path.read_text()
        # Only local page links; external restaurant URLs are left intact.
        def link(match):
            prefix, filename = match.groups()
            return 'href="' + (prefix or './') if filename == 'index' else 'href="' + prefix + filename
        html = re.sub(r'href="((?:\.\./)?(?:en/)?)(index|company|recruit|business|partnership|contact)\.html(?=["?#])', link, html)
        if form_id and path.name == 'contact.html':
            html = html.replace('id="contact-form"', f'id="contact-form" data-formspree="{form_id}"')
        path.write_text(html)
    # Keep all Pages-hosted copies out of search when the custom domain launches.
    (output / '_headers').write_text('''https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
''')
    # Disable Pages' SPA fallback for nonexistent URLs.
    (output / '404.html').write_text('''<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>ページが見つかりません | Omotenashi</title>
<style>body{margin:0;padding:12vh 8vw;background:#f5f2ec;color:#25231f;font:18px/1.8 Georgia,serif}a{color:inherit}h1{font-size:1.8rem}</style></head>
<body><main><p>404</p><h1>ページが見つかりません</h1><p lang="en">The page you requested could not be found.</p>
<p><a href="/">トップページへ</a> / <a href="/en/" lang="en">English home</a></p></main></body></html>''')


if __name__ == '__main__':
    build_pages(ROOT / '.cloudflare/public',
                preview=bool(os.environ.get('CF_PAGES_BRANCH')) and os.environ['CF_PAGES_BRANCH'] != 'main')
