# 툴누리 v26 — Codex 진단 대응 및 재심사 전 개선

기준: v25. 기능·SEO·광고 코드·20종 도구 유지. 원본 네이버 인증 파일은 기존 GitHub 저장소에 남겨 두세요.

## 변경
- 루트에 `404.html` 생성: Cloudflare Pages 정적 사이트에서 없는 URL의 SPA 대체 200 응답을 방지하도록 설정. 실제 HTTP 상태는 배포 후 확인 필요.
- KO/EN 문의 페이지의 운영자용 메모 삭제. 실제 이메일이 확인되지 않아 가짜 주소를 추가하지 않음. GitHub Issues 가능 여부는 관리자가 점검해야 함.
- KO/EN 소개 페이지에 계산 한계와 오류 신고 절차 설명.
- KO/EN 넓이·데이터·대출·이미지→PDF 총 8개 페이지에 재현 가능한 수치·계산 원리·오류 대응 사례 추가. 외부에서 수행하지 않은 브라우저 테스트를 수행했다고 주장하지 않음.
- 관련 도구 간 내부 링크 추가.

## 배포 확인 (필수)
1. `https://toolnuri.kr/not-a-real-page-2026` → 브라우저는 404 페이지, 개발자 도구 Network의 **상태 코드 404** 확인. 200이면 Cloudflare 리다이렉트/Workers/캐시 규칙을 따로 점검해야 함.
2. `/ko/contact/`와 `/en/contact/`의 운영자용 문구 제거 확인. GitHub 저장소의 Issues가 활성화되어 있는지 확인.
3. `/ko/loan/`: 원금 12,000,000원, 연 6%, 1년의 원리금균등 계산 결과 검산. 이 ZIP에 있는 예시는 자체 공식 기반의 예시임.
4. 핵심 도구의 원래 계산·PDF 작업과 모바일 표시 확인.
5. 이 버전이 구글 애드센스 승인을 보장하지는 않음. 재심사 여부는 실제 작동 및 내용 검증 후 판단.


## v27 final audit patch
- The extra-payment interest-savings figure now equals the subtraction of the two displayed rounded interest totals (prevents a 1 KRW visual discrepancy).
- Source audit: 40 tool pages and two language directory pages include Auto Ads; redirect, about/contact/privacy, root landing and 404 pages do not.
- No other scripts or layouts were changed from v26.
