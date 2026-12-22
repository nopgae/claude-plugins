# 0002. 검사 스크립트 `check.mjs`: 규칙, 고정 커밋의 파일, 공식 검사

- 상태: 채택
- 날짜: 2026-12-21 ([3c9fdd9](https://github.com/nopgae/claude-plugins/commit/3c9fdd9))

## 맥락

- 출처를 커밋 sha로 고정하면([0001](0001-pinned-source-strict-false.md)) 틀리기 쉬운 곳이 생깁니다.
  - sha가 아직 GitHub에 없는 커밋을 가리킬 수 있습니다(원본을 push하기 전).
  - 그 커밋에 MCP 서버 파일이나 `SKILL.md`가 없을 수 있습니다.
- `claude plugin validate`는 marketplace.json의 형식은 보지만, 원본 저장소에 그 파일이 있는지는 보지 않습니다.

## 결정

- [scripts/check.mjs](../../scripts/check.mjs)가 세 가지를 봅니다. 키나 로그인은 필요 없습니다.
  1. marketplace.json 규칙: 이름이 kebab-case인지, 중복이 없는지, GitHub 출처가 40자 sha로 고정됐는지.
  2. 고정한 커밋에 MCP 서버 파일(`${CLAUDE_PLUGIN_ROOT}/…`로 적은 것)과 `skills/<이름>/SKILL.md`가 실제로 있는지. GitHub의 raw 주소에서 받아 확인합니다. 2026-12-22부터는 받은 서버 코드에 등록된 MCP 도구가 플러그인 설명의 "MCP 도구 N개", README 표의 도구 이름과 같은지도 봅니다(고정 커밋을 올린 뒤 설명만 옛 개수로 남은 일이 있었음).
  3. `claude`가 설치돼 있으면 `claude plugin validate --strict .`
- sha를 올릴 때는 원본 저장소를 먼저 push하고, `check.mjs`를 통과시킨 뒤 이 저장소를 push합니다. 순서는 sha를 올린 커밋 메시지마다 적었습니다(예: [065363d](https://github.com/nopgae/claude-plugins/commit/065363d), [4738376](https://github.com/nopgae/claude-plugins/commit/4738376)).

## 검토한 대안

- 비교한 기록은 없습니다.

## 결과

- 원본을 push하기 전에 돌리면 새 sha의 파일을 찾지 못해(HTTP 404) 실패합니다. 이 실패가 push 순서를 지키게 합니다.
- 대가: 인터넷이 있어야 2번 검사를 할 수 있습니다. 설치 뒤 서버가 실제로 뜨는지는 보지 않습니다. 그건 [README](../../README.md) '확인한 방법'처럼 손으로 해 봐야 합니다.

## 어떻게 정했나

- 누가 정했는지는 이 저장소 기록에 없습니다.
- 스크립트는 Claude Code가 작성했습니다(커밋의 `Co-Authored-By`).
