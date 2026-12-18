# Toolnuri v30 — Image utilities

Based on v29 source. Adds five standalone image utilities in Korean and English:

- Image compression (JPEG/WebP quality, optional pixel dimensions)
- Image format conversion (PNG/JPG/WebP)
- Multi-size ICO creation (PNG entries in ICO container)
- Image resize (pixel dimensions, aspect ratio lock)
- Image upscale (2x/4x canvas interpolation, optional sharpening; **not AI restoration**)

Browser processing; no file upload to site server. Canvas export may strip metadata and animation. PNG quality slider is not meaningful; output may be larger. ICO embeds PNG images and may not work with legacy readers. No promise of AdSense approval.

Deploy files inside this directory to the repo root. Preserve Naver verification HTML on GitHub. Test with real photos in Chrome and mobile after deploy.
