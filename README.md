# nopgae-plugins

직접 만든 Claude Code 스킬과 MCP 서버를 플러그인 두 개로 묶은 마켓플레이스입니다. 설치하면 Claude가 온비드 차량 공매 시세와 스타벅스 주차 정보를 도구로 직접 찾아 답합니다.

```bash
claude plugin marketplace add nopgae/claude-plugins
claude plugin install onbid-auction@nopgae-plugins        # 또는 starbucks-parking@nopgae-plugins
```

## 들어 있는 것

| 플러그인 | 하는 일 | 들어 있는 것 | 필요한 것 | 원본 |
|---|---|---|---|---|
| `onbid-auction` | 공공기관 차량 공매(온비드): 진행 중 공매 찾기, 예상 낙찰가와 그 검증 숫자, 몇 회차에 팔리나, 비슷한 차 낙찰 사례, 방법·한계를 저장소 문서에서 원문 인용 | Skill 1개, MCP 도구 7개 (`search_auctions` `estimate_price` `sale_timing` `similar_cars` `search_docs` `verify_quote` `query_ontology`) | Node 24 이상, 인터넷(진행 중 공매 목록은 배포된 사이트의 JSON을 받아 옴) | [used-car-compare](https://github.com/nopgae/used-car-compare) · [도구 설명](https://github.com/nopgae/used-car-compare/blob/main/docs/MCP.md) |
| `starbucks-parking` | 한국 스타벅스 매장의 주차 가능 여부·무료 시간·조건을 장소 이름으로 찾기 | Skill 1개, MCP 도구 1개 (`find_parking`) | [uv](https://docs.astral.sh/uv/) (처음 실행 때 Python 3.10 이상과 `mcp` 패키지를 받음) | [starbucks-parking-finder](https://github.com/nopgae/starbucks-parking-finder) |

플러그인 파일은 원본 저장소에 그대로 있고, 이 저장소는 [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) 하나로 두 저장소의 **고정한 커밋**을 가리킵니다. 원본 저장소에 플러그인 전용 파일을 따로 두지 않았기 때문에(`strict: false`), Skill은 원본의 `skills/<이름>/SKILL.md`에서 자동으로 잡히고 MCP 서버 실행 명령은 marketplace.json 안에 적었습니다.

설치 뒤 Skill은 `/onbid-auction:onbid-auction`, `/starbucks-parking:starbucks-parking`으로 보이고, 도구는 `mcp__plugin_onbid-auction_onbid-car-auction__estimate_price`처럼 플러그인 이름이 붙습니다. "쏘나타 2019년식 12만km 공매로 사면 얼마쯤?", "공덕 근처 무료 주차 되는 스타벅스"처럼 물으면 Claude가 Skill을 읽고 도구를 부릅니다.

지우기:

```bash
claude plugin uninstall onbid-auction@nopgae-plugins
claude plugin marketplace remove nopgae-plugins   # 이 마켓플레이스의 플러그인도 같이 지움
```

## 확인한 방법

2026-12-21, macOS, Claude Code 2.1.353에서 한 번 해 본 것만 적었습니다.

1. `claude plugin validate --strict .` 통과.
2. 빈 폴더에서 `claude plugin marketplace add <이 저장소 폴더> --scope local` → `claude plugin install onbid-auction@nopgae-plugins --scope local`, `starbucks-parking@…`도 같은 방법 → 둘 다 설치·켜짐. `onbid-auction`은 설치할 때 Claude Code가 원본의 `package-lock.json`으로 의존성을 자동 설치함.
3. 그 폴더에서 `claude -p`를 한 번 실행해 세션 시작 정보를 확인: MCP 서버 2개 `connected`, 도구 7개(그때 공매 6·주차 1)와 Skill 2개가 목록에 있음.
4. 설치된 복사본의 서버를 MCP 클라이언트로 직접 띄워 `estimate_price`(쏘나타 2019년식 12만km), `search_docs`, `find_parking`(공덕, 무료) 호출 → 결과가 옴.
5. `claude plugin uninstall`과 `claude plugin marketplace remove`로 지움 → 목록과 설정에서 빠짐.

공개 뒤 같은 날 GitHub에서 바로 추가(`claude plugin marketplace add nopgae/claude-plugins`, 위 설치 줄)도 빈 폴더에서 같은 순서로 해 봤고, 설치 2개, 서버 2개 `connected`, 도구 7개, Skill 2개가 똑같이 나왔습니다. Claude Code 안의 `/plugin` 메뉴로 설치하는 방법은 해 보지 않았습니다.

같은 날 오후 `onbid-auction`을 used-car-compare `db9c71b`로 올렸고(온톨로지 조회 도구 `query_ontology`가 더해져 공매 도구 7개), 다시 `2dbf610`으로 올렸습니다(수입차 이름이 국산 모델 계열로 잘못 묶이던 규칙 수정, 그런 차의 처음 예측은 무효 표시).

2026-12-22에 이 `2dbf610` 고정본을 같은 Claude Code 2.1.353에서 다시 확인했습니다.

1. 빈 폴더에서 GitHub로 바로 추가(`claude plugin marketplace add nopgae/claude-plugins --scope local`) → 두 플러그인을 `--scope local`로 설치 → 둘 다 켜짐(`onbid-auction` 버전 `2dbf61067f81`).
2. 그 폴더에서 `claude -p`를 한 번 실행: MCP 서버 2개 `connected`, 도구 8개(공매 7·주차 1), Skill 2개.
3. 설치된 복사본의 공매 서버를 MCP 클라이언트로 직접 띄움: 도구 7개.
   - `search_auctions`('콰트로포르테'): 1대, 모델 계열 없음, `estimate: null`과 무효 이유(`estimateVoid`)를 돌려줌.
   - `query_ontology`: 그 물건 하나(관계 rounds·modelGroup·propertyType·cluster)와 rounds 관계(8회차, 회차마다 같은 무효 표시)를 가져옴.
   - 다른 차를 찾은 `search_auctions` 결과에는 추정값이 그대로 있음.
4. `claude plugin uninstall`과 `claude plugin marketplace remove`로 지움 → 목록과 설정에서 빠짐. 설치본 파일(`~/.claude/plugins/cache/nopgae-plugins`, 약 440MB)은 지운 직후에도 남아 있었습니다.

`starbucks-parking`은 이번에 연결과 도구 목록만 봤고 `find_parking`은 다시 부르지 않았습니다.

같은 날 `onbid-auction`을 `7abe5c6`(필요한 도구에서만 낙찰 전체를 읽어 응답이 빨라짐), `starbucks-parking`을 `6fce9ad`("공덕역", "서울 강남구" 같은 말로도 찾음)로 올렸습니다. 두 커밋의 서버를 MCP 클라이언트로 직접 띄워 `estimate_price`와 `find_parking`(공덕역)이 답하는 것까지 봤고, 플러그인으로 다시 설치해 보지는 않았습니다.

검사 스크립트 `node scripts/check.mjs`는 marketplace.json 규칙(kebab-case 이름, 중복, 커밋 sha 고정)과, 고정한 커밋에 MCP 서버 파일과 `skills/<이름>/SKILL.md`가 실제로 있는지(GitHub에서 받아 확인), 이 README와 설명에 적은 MCP 도구가 그 커밋에 등록된 도구와 같은지를 보고, `claude`가 있으면 `claude plugin validate --strict`도 돌립니다. 키나 로그인은 필요 없습니다.

## 한계

- 커밋을 고정했기 때문에 원본 저장소가 바뀌어도 자동으로 따라가지 않습니다. 새 버전을 내려면 marketplace.json의 `sha`를 바꾸고 `node scripts/check.mjs`를 돌립니다. (`onbid-auction`의 낙찰가 데이터 자체는 배포된 사이트에서 받으므로 매일 바뀜. 검증 숫자와 문서는 고정한 커밋 기준.)
- `onbid-auction`은 웹앱 저장소 전체를 받고 웹앱 의존성까지 설치해서 설치 크기가 큽니다(이번 확인에서 약 430MB, 대부분 `node_modules`). MCP 서버만 따로 패키지로 떼면 줄일 수 있습니다.
- `starbucks-parking`의 매장 데이터는 2026-11-06 수집 기준이라 바뀌었을 수 있습니다. 공매 낙찰가는 관용 퇴역차·압류차 등의 거래가라 일반 중고차 소매 시세와 다릅니다.
- 확인은 이 맥 한 대에서만 했습니다(2026-12-21·22). Windows·Linux, Claude Desktop은 해 보지 않았습니다.

## 라이선스

- 이 저장소: MIT ([LICENSE](LICENSE)). 플러그인 코드는 각 원본 저장소의 라이선스를 따릅니다(둘 다 MIT).
- 데이터는 코드 라이선스에 들지 않습니다. 공매 데이터는 공공데이터포털의 온비드(한국자산관리공사) 공매 정보, 매장 데이터는 스타벅스 코리아 매장 찾기에서 모은 것이라 이용 조건은 각 출처를 따릅니다.

무엇을 왜 그렇게 정했는지(설계 결정 기록, ADR): [docs/adr/](docs/adr/README.md)

이 저장소의 파일은 Claude Code와 함께 작성했습니다.
