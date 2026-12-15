"""Package a committed revision for Sakura; never upload repository files."""
from hashlib import sha256
from pathlib import Path
import json
import shutil
import subprocess
import tempfile
import zipfile

from build_site import ROOT, build


def package():
    def git(*args):
        return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()

    if git('status', '--porcelain'):
        raise SystemExit('Commit the reviewed changes before packaging a release.')
    revision = git('rev-parse', 'HEAD')
    config = json.loads((ROOT / 'site-config.json').read_text())
    destination = ROOT / '.releases' / revision
    if destination.exists():
        raise SystemExit(f'Release already exists: {destination}')

    with tempfile.TemporaryDirectory() as directory:
        staging = Path(directory)
        public = staging / 'public'
        build(public, config['base_url'], config['indexable'])
        files = sorted(path for path in public.rglob('*') if path.is_file())
        allowed = {'.html', '.css', '.js', '.xml', '.txt', '.webp', '.svg', '.woff2'}
        for path in files:
            relative = path.relative_to(public)
            if (path.is_symlink() or any(part.startswith('.') for part in relative.parts)
                    or path.suffix not in allowed
                    or (len(relative.parts) > 1 and relative.parts[0] not in {'assets', 'en'})):
                raise SystemExit(f'Unexpected file in public directory: {relative}')
        manifest = {
            'git_revision': revision,
            'site_config': config,
            'files': {str(path.relative_to(public)): sha256(path.read_bytes()).hexdigest()
                      for path in files},
        }
        (staging / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
        with zipfile.ZipFile(staging / 'omotenashi-server.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
            for path in files:
                archive.write(path, path.relative_to(public))
        destination.parent.mkdir(exist_ok=True)
        shutil.copytree(staging, destination)
    print(f'Release: {destination}\nUpload only the contents of public/ (or the ZIP contents).')


if __name__ == '__main__':
    package()
