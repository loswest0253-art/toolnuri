# Toolnuri v31 — Image format & size tools

Changes:
- Image converter: JPG, PNG, WebP, still GIF (single frame), BMP exports; matching input formats.
- Two focused conversion pages in both languages: JPG to PNG, JPG to GIF, each with a working converter and format-specific explanations.
- Compression: preserve original output format by default, or choose JPG, PNG, WebP, still GIF, BMP. Preserving format means re-encoding, not necessarily smaller. GIF frames are not preserved.
- Resize: keep source aspect ratio, independent width+height, or user-selected width:height aspect ratio.
- All transformations run in the browser. Source files are not uploaded.
- Important: GIF output is an 8-bit, one-frame GIF with a fixed palette; it is not animation. BMP is 24-bit without transparency. JPEG has white backdrop.
- Existing Pages deployment, verification HTML and other files are preserved if you upload without deleting files.
- Test with a nontrivial photographic image and a transparent PNG, especially GIF/BMP output.
