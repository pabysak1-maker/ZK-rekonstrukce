"""Convert the source photos to WebP for the web.

Long side capped at 1920 px, never upscaled, originals left untouched.
EXIF rotation is baked in so phone photos are not sideways.
"""
import os
import sys
from PIL import Image, ImageOps

SRC = 'fotky'
DST = os.path.join('public', 'fotky')
MAX_SIDE = 1920
QUALITY = 82

os.makedirs(DST, exist_ok=True)

rows = []
for name in sorted(os.listdir(SRC)):
    low = name.lower()
    if not low.endswith(('.jpg', '.jpeg', '.png')):
        continue
    if 'okna' in low:
        print(f'SKIP  {name}  (obsahuje "okna")')
        continue
    src = os.path.join(SRC, name)
    im = ImageOps.exif_transpose(Image.open(src))
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGB')
    w, h = im.size
    long_side = max(w, h)
    if long_side > MAX_SIDE:
        scale = MAX_SIDE / long_side
        new = (max(1, round(w * scale)), max(1, round(h * scale)))
        im = im.resize(new, Image.LANCZOS)
        action = f'resize {w}x{h} -> {new[0]}x{new[1]}'
    else:
        action = f'keep   {w}x{h} (delší strana {long_side} <= {MAX_SIDE})'
    out = os.path.join(DST, os.path.splitext(name)[0] + '.webp')
    im.save(out, 'WEBP', quality=QUALITY, method=6)
    src_kb = os.path.getsize(src) / 1024
    out_kb = os.path.getsize(out) / 1024
    rows.append((name, os.path.basename(out), im.size, src_kb, out_kb, action))

print()
print(f'{"zdroj":<26}{"výstup":<20}{"rozměr":<12}{"jpg kB":>9}{"webp kB":>9}  akce')
for n, o, size, sk, ok, act in rows:
    print(f'{n:<26}{o:<20}{size[0]}x{size[1]:<8}{sk:>9.0f}{ok:>9.0f}  {act}')
tot_in = sum(r[3] for r in rows)
tot_out = sum(r[4] for r in rows)
print(f'\ncelkem {len(rows)} souborů: {tot_in/1024:.1f} MB -> {tot_out/1024:.2f} MB '
      f'({100 - tot_out / tot_in * 100:.0f} % menší)')
