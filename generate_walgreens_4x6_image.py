# /// script
# dependencies = ["pillow"]
# ///

"""
Take an image file and generate 2x4 grid image that can be printed in 4x6 format at Walgreens
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw

image_path = Path(sys.argv[1])
output_path = image_path.with_stem(image_path.stem + "_4x6")

ideal_ratio = 33 / 48

with Image.open(image_path) as img:
    w, h = img.size

    # Resize if necessary so that every box has 33:48 ratio
    if w / h < ideal_ratio:
        w = h * ideal_ratio
    else:
        h = w / ideal_ratio

    hgap = w / 5 * (6 * 25.4 / 33 - 4)
    vgap = h / 3 * (4 * 25.4 / 48 - 2)

    size = (round(5 * hgap + 4 * w), round(3 * vgap + 2 * h))

    output = Image.new(img.mode, size, "#fff")
    draw = ImageDraw.Draw(output)

    for i in range(4):
        for j in range(2):
            x = round((i + 1) * hgap + i * w)
            y = round((j + 1) * vgap + j * h)
            output.paste(img, (x, y))
            draw.rectangle((x, y, x + w, y + h), fill=None, outline="#999", width=1)

    output.save(output_path)

print(f"Generated 4x6 image to {output_path}")
