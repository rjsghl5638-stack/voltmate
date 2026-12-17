# VoltMate - 전기 계산 & 안전 점검 도우미

전력·전류·전압·저항 계산, 가정용 전기요금, 전선·차단기 가이드, 단계별 안전 검토, AI 제품 검색·판별을 제공하는 웹앱입니다.

- `index.html`: 메인 웹앱
- `netlify/functions/gemini.mjs`: Gemini API 중계 함수 (`/api/gemini`)
- 환경변수 `GEMINI_API_KEY` 를 Netlify에 설정해야 AI 탭이 동작합니다.

계산 결과는 참고용이며, 실제 시공은 전문가 검토가 필요합니다.
