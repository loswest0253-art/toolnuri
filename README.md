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


## v32 추가 변경
- 이미지 크기 조절: 사용자 비율 선택 시 여백 추가/가운데 자르기/늘리기 3가지 방식.
- 이미지 용량 줄이기: 실제 원본 대비 증감률, JPG·WebP 80% 출력 용량 비교, 더 작은 대안 파일 다운로드. 8MP 초과는 비교 생략.
- GIF 첫 프레임 정책과 출력 형식별 특성 유지.
- JPEG는 투명도를 표현할 수 없고, 여백 추가 시 흰색 여백을 사용.
