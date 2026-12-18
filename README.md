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


## v33 변경 사항 (2026-12-18)
- `/ko/`, `/en/` 도구 목록에는 자동 광고 스크립트를 제거했습니다. 개별 도구 광고 코드는 그대로 유지합니다. 탐색 목록이 정책 위반이라고 확정된 것은 아닙니다.
- 이미지 관련 7종 도구 × 2개 언어, 총 14개 페이지에 검증 사례, 형식별 한계, 재현 가능한 샘플 다운로드를 추가했습니다.
- `assets/sample-image-1200x800.png`는 직접 생성한 샘플이며, 개인정보가 들어 있지 않습니다. 실제 브라우저에서 사용해 압축 비율과 출력물을 검증하세요.
- JPG/WebP/GIF 등 변환 후 바이트 수·색상 차이는 브라우저/설정/이미지별로 달라지므로 고정 결과 수치를 보장하지 않습니다.
- 수정 범위: 한국어·영어 index, 이미지 도구 14페이지, style.css, 신규 샘플 파일, README. 기능 JS 변경 없음.
- 배포 시 기존 네이버 인증 HTML 파일을 지우지 마세요.
