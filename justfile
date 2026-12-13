serve:
    python3 -m http.server

walgreens image:
    uv run generate_walgreens_4x6_image.py {{image}}
