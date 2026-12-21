# 0001. 원본 저장소의 고정 커밋을 가리키는 마켓플레이스, `strict: false`

- 상태: 채택
- 날짜: 2026-12-21 ([3c9fdd9](https://github.com/nopgae/claude-plugins/commit/3c9fdd9))

## 맥락

- 두 저장소에 이미 Agent Skill과 MCP 서버가 있었습니다.
  - [used-car-compare](https://github.com/nopgae/used-car-compare): `skills/onbid-auction/SKILL.md`, `mcp/server.ts`
  - [starbucks-parking-finder](https://github.com/nopgae/starbucks-parking-finder): `skills/starbucks-parking/SKILL.md`, `mcp/server.py`
- 둘 다 설치하려면 저장소를 받아 MCP 서버를 따로 등록해야 했습니다. Claude Code 플러그인으로 묶으면 명령 두 줄로 설치됩니다.

## 결정

- 이 저장소에는 [.claude-plugin/marketplace.json](../../.claude-plugin/marketplace.json) 하나만 둡니다. 플러그인 파일은 원본 저장소에 그대로 있습니다.
- 각 플러그인의 출처는 GitHub 저장소와 **40자 커밋 sha**로 고정합니다. 브랜치를 따라가지 않습니다.
- `strict: false`로 둡니다. 그래서 원본 저장소에 플러그인 전용 파일(`plugin.json`)을 따로 두지 않습니다.
  - Skill은 원본의 `skills/<이름>/SKILL.md`에서 자동으로 잡힙니다.
  - MCP 서버 실행 명령은 marketplace.json 안에 적습니다(`node ${CLAUDE_PLUGIN_ROOT}/mcp/server.ts`, `uv run ${CLAUDE_PLUGIN_ROOT}/mcp/server.py`).

## 검토한 대안

- 원본 저장소에 플러그인 파일을 두는 방식이나 MCP 서버를 npm·PyPI 패키지로 내는 방식과 비교한 기록은 없습니다.
- MCP 서버만 따로 패키지로 떼는 것은 [README](../../README.md) '한계'에 설치 크기를 줄이는 방법으로 적혀 있습니다.

## 결과

- 2026-12-21 macOS에서 확인했습니다. 마켓플레이스 추가 → 설치 2개 → MCP 서버 2개 `connected`, 도구 7개, Skill 2개였습니다. 공개 뒤 GitHub에서 바로 추가해도 같았습니다([README](../../README.md) '확인한 방법').
- 원본이 바뀌어도 설치된 플러그인은 따라가지 않습니다. 새 버전은 sha를 바꾼 커밋으로 냅니다. 예: [065363d](https://github.com/nopgae/claude-plugins/commit/065363d), [4738376](https://github.com/nopgae/claude-plugins/commit/4738376), [ac00a23](https://github.com/nopgae/claude-plugins/commit/ac00a23), [975d9da](https://github.com/nopgae/claude-plugins/commit/975d9da).
- 대가: `onbid-auction`은 웹앱 저장소 전체와 그 의존성까지 설치합니다. 확인 때 설치 크기가 약 430MB였고, 대부분 `node_modules`였습니다.

## 어떻게 정했나

- 마켓플레이스를 만들기로 누가 정했는지는 이 저장소 기록에 없습니다.
- `strict: false`와 sha 고정은 Claude Code가 Claude Code 공식 문서(플러그인 마켓플레이스·플러그인 참고 문서)를 보고 골랐습니다. 원본 저장소를 고치지 않아도 되는, 지금 구조에서 가장 단순한 방식이었습니다.
