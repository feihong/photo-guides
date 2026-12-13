serve:
    python3 -m http.server

walgreens +images:
    uv run generate_walgreens_4x6_image.py {{images}}
