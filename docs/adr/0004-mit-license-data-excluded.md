# 0004. MIT 라이선스, 데이터는 라이선스에 넣지 않음

- 상태: 채택
- 날짜: 2026-12-21 ([b9aba08](https://github.com/nopgae/claude-plugins/commit/b9aba08))

## 맥락

- 처음 공개할 때(3c9fdd9) 이 저장소와 두 원본 저장소 모두 라이선스가 없었습니다. 라이선스가 없으면 남이 설치해 쓰거나 고쳐 써도 되는지가 분명하지 않습니다.
- 플러그인이 다루는 데이터는 이 프로젝트가 만든 것이 아닙니다.
  - 공매 데이터: 공공데이터포털의 온비드(한국자산관리공사) 공매 정보
  - 매장 데이터: 스타벅스 코리아 매장 찾기

## 결정

- 이 저장소에 MIT 라이선스를 둡니다([LICENSE](../../LICENSE), 'Copyright (c) 2026 nopgae').
- 원본 두 저장소에도 같은 문안을 넣었습니다(starbucks-parking-finder [0fd55cb](https://github.com/nopgae/starbucks-parking-finder/commit/0fd55cb), used-car-compare [05142fb](https://github.com/nopgae/used-car-compare/commit/05142fb)).
- README '라이선스'에 두 가지를 적습니다.
  - 데이터는 코드 라이선스에 들지 않고, 이용 조건은 각 출처를 따릅니다.
  - 플러그인 코드는 각 원본 저장소의 라이선스를 따릅니다.

## 검토한 대안

- 다른 라이선스와 비교한 기록은 없습니다.

## 결과

- 코드를 쓰고 고쳐도 되는 범위가 분명해졌습니다.
- 데이터에 대해서는 권리를 주장하지 않습니다.

## 어떻게 정했나

- 라이선스를 붙이는 것은 사용자 결정입니다(2026-12-21).
- 문안(데이터를 빼는 문장)은 Claude Code가 썼습니다.
