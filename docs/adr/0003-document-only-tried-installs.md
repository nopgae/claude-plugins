# 0003. 설치 안내에는 직접 해 본 방법만, GitHub 직접 추가는 공개 뒤 확인하고 기본으로

- 상태: 채택
- 날짜: 2026-12-21 ([3c9fdd9](https://github.com/nopgae/claude-plugins/commit/3c9fdd9), [5b0c3fc](https://github.com/nopgae/claude-plugins/commit/5b0c3fc))

## 맥락

- 마켓플레이스는 저장소를 받아 폴더로 추가할 수도 있고, GitHub 저장소 이름으로 바로 추가할 수도 있습니다.
- 처음 만들 때(3c9fdd9)는 저장소가 공개 전이었습니다. 그래서 GitHub 직접 추가는 해 볼 수 없었습니다.

## 결정

- README '확인한 방법'에는 실제로 해 본 것만, 날짜·OS·Claude Code 버전과 함께 적습니다.
- 처음에는 로컬 폴더로 추가하는 방법을 확인했습니다. 빈 폴더에서 추가 → 설치 → `claude -p` 시작 정보로 서버·도구·Skill 확인 → 도구 직접 호출 → 지우기 순서였습니다.
- 공개한 뒤 같은 날 `claude plugin marketplace add nopgae/claude-plugins`로 같은 순서를 다시 해 봤고, 결과가 같았습니다. 그다음에 README의 설치 줄을 그 두 줄로 바꿨습니다(5b0c3fc).
- 해 보지 않은 것도 적습니다. Claude Code 안의 `/plugin` 메뉴, Windows·Linux, Claude Desktop입니다.

## 검토한 대안

- 비교한 기록은 없습니다. 5b0c3fc 커밋 제목에 "공개 뒤 확인했으니"라는 이유만 남아 있습니다.

## 결과

- README의 설치 명령은 모두 한 번 이상 실제로 돌려 본 것입니다.
- 대가: 확인은 맥 한 대에서 한 번씩입니다. 다른 환경에서 되는지는 모릅니다.

## 어떻게 정했나

- 누가 정했는지는 이 저장소 기록에 없습니다.
- 확인과 README 문구는 Claude Code가 했습니다(커밋의 `Co-Authored-By`).
