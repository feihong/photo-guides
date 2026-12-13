# /// script
# dependencies = ["pillow"]
# ///

"""
Take some image files and generate a grid of images that can be printed in 4x6 format at Walgreens
"""

import itertools
import sys
from pathlib import Path

from PIL import Image, ImageDraw

image_paths = [Path(arg) for arg in sys.argv[1:]]
images = [Image.open(p) for p in image_paths]
images.sort(key=lambda img: img.width * img.height, reverse=True)
image = images[0]  # largest image

output_path = image_paths[0].with_stem("walgreens_4x6")

ideal_ratio = 33 / 48

# Calculate everything based on the largest image, so this works only if all the images are roughly the same size
w, h = image.size

# Resize if necessary so that every box has 33:48 ratio
if w / h < ideal_ratio:
    w = h * ideal_ratio
else:
    h = w / ideal_ratio

hgap = w / 5 * (6 * 25.4 / 33 - 4)
vgap = h / 3 * (4 * 25.4 / 48 - 2)

size = (round(5 * hgap + 4 * w), round(3 * vgap + 2 * h))

output = Image.new(image.mode, size, "#fff")
draw = ImageDraw.Draw(output)

images_iter = itertools.cycle(images)

for i in range(4):
    for j in range(2):
        x = round((i + 1) * hgap + i * w)
        y = round((j + 1) * vgap + j * h)
        image = next(images_iter)
        output.paste(image, (x, y))
        draw.rectangle((x, y, x + w, y + h), fill=None, outline="#999", width=1)

output.save(output_path)

for image in images:
    image.close()

print(f"Generated 4x6 image to {output_path}")
