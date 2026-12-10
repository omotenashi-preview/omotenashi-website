"""Build the offline preview and distributable archive from dist/."""
from pathlib import Path
import base64
import mimetypes
import re
import zipfile

root = Path(__file__).resolve().parent
dist = root / 'dist'
public = root / 'github-public'
public.mkdir(exist_ok=True)

def inline_page(filename):
    html = (dist / filename).read_text()
    html = re.sub(r'<link rel="stylesheet" href="styles\.css(?:\?[^"\s]*)?">', lambda _: '<style>\n' + (dist / 'styles.css').read_text() + '\n</style>', html)
    html = re.sub(r'<script src="site\.js(?:\?[^"\s]*)?" defer></script>', '', html)
    html = html.replace('</body>', '<script>\n' + (dist / 'site.js').read_text() + '\n</script></body>')
    for f in (dist / 'assets').iterdir():
        if not f.is_file():
            continue
        mime = mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
        html = html.replace('assets/' + f.name, 'data:' + mime + ';base64,' + base64.b64encode(f.read_bytes()).decode())
    return html

for filename, preview in [('index.html', 'preview.html'), ('company.html', 'preview-company.html'), ('recruit.html', 'preview-recruit.html'), ('business.html', 'preview-business.html'), ('partnership.html', 'preview-partnership.html'), ('contact.html', 'preview-contact.html')]:
    html = inline_page(filename)
    (public / filename).write_text(html)
    html = html.replace('href="company.html', 'href="preview-company.html')
    html = html.replace('href="recruit.html', 'href="preview-recruit.html')
    html = html.replace('href="index.html', 'href="preview.html')
    for slug in ['business', 'partnership', 'contact']:
        html = html.replace('href="' + slug + '.html', 'href="preview-' + slug + '.html')
    (root / preview).write_text(html)

with zipfile.ZipFile(root / 'omotenashi-website.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for folder in ['dist', '.github', 'github-public']:
        for f in (root / folder).rglob('*'):
            if f.is_file():
                archive.write(f, f.relative_to(root))
    for name in ['README.md', 'ASSET-SOURCES.md', 'IMAGE-PROMPTS.md', 'package.json', '.gitignore', 'preview.html', 'preview-company.html', 'preview-recruit.html', 'preview-business.html', 'preview-partnership.html', 'preview-contact.html', 'package_preview.py', 'optimize_images.py']:
        archive.write(root / name, name)
print('Updated offline preview and archive.')
