"""Build self-contained Japanese/English previews and the distributable archive."""
from pathlib import Path
import base64
import mimetypes
import re
import zipfile

root = Path(__file__).resolve().parent
dist = root / 'dist'
public = root / 'github-public'
public.mkdir(exist_ok=True)


def inline_page(path):
    html = path.read_text()
    html = re.sub(r'<link rel="stylesheet" href="(?:\.\./)?styles\.css(?:\?[^"\s]*)?">', lambda _: '<style>\n' + (dist / 'styles.css').read_text() + '\n</style>', html)
    html = re.sub(r'<script src="(?:\.\./)?site\.js(?:\?[^"\s]*)?" defer></script>', '', html)
    html = html.replace('</body>', '<script>\n' + (dist / 'site.js').read_text() + '\n</script></body>')
    for asset in (dist / 'assets').iterdir():
        if not asset.is_file():
            continue
        mime = mimetypes.guess_type(asset.name)[0] or 'application/octet-stream'
        data = 'data:' + mime + ';base64,' + base64.b64encode(asset.read_bytes()).decode()
        html = re.sub(r'(?:\.\./)?assets/' + re.escape(asset.name), lambda _: data, html)
    return html


def preview_name(stem):
    return 'preview.html' if stem == 'index' else 'preview-' + stem + '.html'


pages = sorted(dist.glob('*.html')) + sorted((dist / 'en').glob('*.html'))
stems = '|'.join(re.escape(path.stem) for path in dist.glob('*.html'))
preview_paths = []
for path in pages:
    relative = path.relative_to(dist)
    html = inline_page(path)
    destination = public / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(html)
    html = re.sub(r'href="((?:\.\./)?(?:en/)?)(' + stems + r')\.html',
                  lambda m: 'href="' + m.group(1) + preview_name(m.group(2)), html)
    preview = root / relative.parent / preview_name(path.stem)
    preview.parent.mkdir(parents=True, exist_ok=True)
    preview.write_text(html)
    preview_paths.append(preview)

with zipfile.ZipFile(root / 'omotenashi-website.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for folder in ['dist', '.github', 'github-public', 'translations']:
        for path in (root / folder).rglob('*'):
            if path.is_file():
                archive.write(path, path.relative_to(root))
    names = ['README.md', 'ASSET-SOURCES.md', 'IMAGE-PROMPTS.md', 'package.json', '.gitignore',
             'package_preview.py', 'optimize_images.py', 'build_site.py', 'site-config.json']
    for path in [*(root / name for name in names), *preview_paths]:
        archive.write(path, path.relative_to(root))
print('Updated bilingual offline previews and archive.')
