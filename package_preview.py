"""Build the offline preview and distributable archive from dist/."""
from pathlib import Path
import base64
import mimetypes
import zipfile

root = Path(__file__).resolve().parent
dist = root / 'dist'
html = (dist / 'index.html').read_text()
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + (dist / 'styles.css').read_text() + '\n</style>')
html = html.replace('<script src="site.js" defer></script>', '')
html = html.replace('</body>', '<script>\n' + (dist / 'site.js').read_text() + '\n</script></body>')
for f in (dist / 'assets').iterdir():
    if not f.is_file():
        continue
    mime = mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
    html = html.replace('assets/' + f.name, 'data:' + mime + ';base64,' + base64.b64encode(f.read_bytes()).decode())
(root / 'preview.html').write_text(html)
public = root / 'github-public'
public.mkdir(exist_ok=True)
(public / 'index.html').write_text(html)
with zipfile.ZipFile(root / 'omotenashi-website.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for folder in ['dist', '.github', 'github-public']:
        for f in (root / folder).rglob('*'):
            if f.is_file():
                archive.write(f, f.relative_to(root))
    for name in ['README.md', 'ASSET-SOURCES.md', 'IMAGE-PROMPTS.md', 'package.json', '.gitignore', 'preview.html', 'package_preview.py']:
        archive.write(root / name, name)
print('Updated offline preview and archive.')
