"""Build WebP images from preserved originals. Requires Pillow with WebP support."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'source-assets' / 'optimization-originals'
OUTPUT = ROOT / 'dist' / 'assets'
# Widths preserve the existing composition; SVG image coordinates stay unchanged.
VARIANTS = {
    'aka-craft': [640, 1280, 2100],
    'aka-interior': [480, 800, 1200, 1600],
    'urayama-interior': [480, 800, 1200, 1600],
    'kuro-interior': [480, 800, 1200, 1600],
    'omotenashi-about': [480, 800, 1200, 1600],
    'footer-sushi': [480, 800, 1440],
    'philosophy-hands': [1440],
    'vision-chef': [1440],
}

def main():
    for name, widths in VARIANTS.items():
        source = SOURCE / (name + '.jpg')
        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original).convert('RGB')
            for width in widths:
                width = min(width, image.width)
                height = round(image.height * width / image.width)
                resized = image.resize((width, height), Image.Resampling.LANCZOS)
                filename = name + ('' if width == widths[-1] else f'-{width}') + '.webp'
                path = OUTPUT / filename
                resized.save(path, 'WEBP', quality=84, method=6)
            print(f'{name}: {source.stat().st_size // 1024} → {path.stat().st_size // 1024} KB (largest variant)')


if __name__ == "__main__":
    main()
