# 프로젝트 규칙
- 한국어로 설명하고, 작업이 끝나면 변경한 파일과 이유를 3줄로 요약한다.
- 한 번에 한 단계만 작업하고, 작업 후 확인 방법을 알려 준다.
- 기술: React + Vite(JavaScript). TypeScript와 Tailwind는 쓰지 않는다.
- 화면은 src/pages, 화면을 이루는 부품(Header, Footer 등)은 src/components, 스타일은 src/styles 의 일반 CSS 파일로 만든다.
- 화면 이동은 HashRouter 를 쓴다.
- 미리보기(npm run dev)는 직접 켜지 않는다. 학생이 터미널에서 켠다.
- 이 저장소는 공개 저장소다. 비밀 값(API 키, 토큰, 비밀번호)은 코드와 저장소에 절대 쓰지 않는다. 필요하면 .env 를 쓰고 .gitignore 에 등록한다.
- 개인정보는 가상 데이터(예: 010-0000-0000)만 쓴다.
- 화면을 만들거나 고칠 때 docs/plan.md 의 기획을 먼저 확인하고, 기획과 다르게 만들게 되면 먼저 물어본다.
