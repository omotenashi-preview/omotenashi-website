"""Compare every published file with the release manifest over verified HTTPS."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote
import hashlib
import json
import sys
import time


def verify(release):
    manifest = json.loads((release / 'manifest.json').read_text())
    base = manifest['site_config']['base_url']
    if base != 'https://omote-nashi.info/':
        raise ValueError('Unexpected production domain')
    for name, expected in manifest['files'].items():
        url = base + quote(name) + '?release=' + manifest['git_revision']
        for attempt in range(3):
            try:
                request = Request(url, headers={'Cache-Control': 'no-cache', 'Accept-Encoding': 'identity'})
                with urlopen(request, timeout=20) as response:
                    actual = hashlib.sha256(response.read()).hexdigest()
                if actual != expected:
                    raise ValueError(f'Published file differs from release: {name}')
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(2)
    print(f"HTTPS verified: {len(manifest['files'])} files; commit {manifest['git_revision']}")


if __name__ == '__main__':
    verify(Path(sys.argv[1]))
