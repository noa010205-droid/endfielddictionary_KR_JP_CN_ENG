# Endfield Dictionary — 진행 기록

## Build 26 (2026-12-28)

- 추가 (한·일·중 간체·영): **버섯의 비밀** / **キノコ秘話** / **菌类秘事** / **Esoteric Mycology**. 12월 27일 12:00(서버 시간) 개방된 「숨겨진 구역의 여행자 특별편」 공간 그룹을 임무·콘텐츠 분류에 등록했습니다.
- 기존 2,036개 항목 및 기존 「숨겨진 구역의 여행자」 ID를 유지하여 총 2,037개. 개별 프로토콜 공간의 명칭은 4개 언어 원문이 확인되지 않아 추가하지 않았습니다. 게임 내부 ID 및 이미지도 추정하지 않았습니다.
- 공식 버전 안내: [한국어](https://endfield.gryphline.com/ko-kr/news/0740) · [일본어](https://endfield.gryphline.com/ja-jp/news/0740) · [중국어 간체](https://endfield.hypergryph.com/news/5979) · [영어](https://endfield.gryphline.com/en-us/news/0740).

## Build 25 (2026-12-22)

- 추가 (한·일·중 간체·영): **정리자! 선물을 관리할 시간이야!** / **仕分けの達人** / **分拣吧！管礼员** / **Endmin! Let's Sort the Prezzies!** (12월 23일 개방 예정).
- 추가 (한·일·중 간체·영): **'행운의 당근'의 별난 놀이** / **『ラッキーキャロット』のわくわくゲーム** / **“幸运萝卜”的妙趣游乐** / **Lucky Carrot's Games of Wonder** (12월 23일 콘텐츠 갱신 예정).
- 기존 2,034개 항목 유지, 총 2,036개. 공식 명칭만 추가하며 미확인 이미지·스테이지 ID는 추정하지 않았습니다.
- 공식 버전 안내: [한국어](https://endfield.gryphline.com/ko-kr/news/0740) · [일본어](https://endfield.gryphline.com/ja-jp/news/0740) · [중국어 간체](https://endfield.hypergryph.com/news/5979) · [영어](https://endfield.gryphline.com/en-us/news/0740).

## Build 24 (2026-12-19)

- 추가 (한·일·중 간체·영): 도전 이벤트 **방흥! 경기 대회!** / **方興！アリーナ！** / **方兴！竞技大会！** / **RISE! MEGA ARENA!**. 12월 18일 도전 콘텐츠가 추가로 열린 행사로, 임무·콘텐츠 분류에 등록했습니다.
- 검증: 기존 2,033개 항목과 이벤트 보상 명칭을 유지했습니다. 공식 공지에서 확인되지 않은 개별 스테이지 이름·게임 내부 ID·이미지는 넣지 않았습니다.
- 공식 버전 안내: [한국어](https://endfield.gryphline.com/ko-kr/news/0740) · [일본어](https://endfield.gryphline.com/ja-jp/news/0740) · [중국어 간체](https://endfield.hypergryph.com/news/5979) · [영어](https://endfield.gryphline.com/en-us/news/0740).

## Build 23 (2026-12-16)

- 추가 (한·일·중 간체·영): 당근 돈다발(이벤트 교환 재화), 왕관을 빼앗은 자의 샛별(프로필 프레임), 고급 육성 선택 상자 II(기존 I형과 별개), 경계의 회상(전쟁의 메아리 시즌).
- 검증: 미미노·떠오르는 별과 복각 대상인 로시·늑대의 혈흔은 이미 등록되어 있어 기존 항목을 유지했습니다. 신규 항목의 게임 내부 ID나 이미지, 시즌 스테이지 이름은 추정하지 않았습니다.
- 공식 버전 안내: [한국어](https://endfield.gryphline.com/ko-kr/news/0740) · [일본어](https://endfield.gryphline.com/ja-jp/news/0740) · [중국어 간체](https://endfield.hypergryph.com/news/5979) · [영어](https://endfield.gryphline.com/en-us/news/0740).

## Build 22 (2026-12-10)

- 미미노의 기존 ID를 유지하고 한·일·중(간체)·영 표기를 공식 버전 공지로 검증했습니다.
- 5성 권총 떠오르는 별을 독립 무기 항목으로 추가했습니다. 기존 캐릭터 그림은 변경하지 않았습니다.
- 자동 배포 빌드에 공식 명칭 보완 단계를 연결했습니다. 무기 이미지와 게임 내부 ID는 추정하지 않았습니다.

기준일: 2026-12-07 (Asia/Seoul)

## 이번 작업 완료

- 검색 결과 행과 상세 창에서 용어별 이미지, 이미지 자리표시자, 이미지 출처 UI를 제거했습니다. 번역기 후보 행의 이미지 표시도 삭제했습니다.
- 웹 프로젝트의 게임 아이템 이미지 133개와 잘못 매칭되던 이미지 리소스를 제거했습니다. 앱 이름은 텍스트 E 마크로 표시합니다.
- 아이템 이미지 관련 JSON 메타데이터를 빌드 결과에서 제거하고 검증기에 재유입 차단 검사를 추가했습니다.
- Facility 분류에서 확인 가능한 영문 항목 136개를 추가했습니다. 기존 항목과 중복되는 이름은 기존 번역을 보존하면서 출처를 연결했습니다.
- GitHub Pages 빌드와 데이터 생성 절차에 시설 자료 단계를 추가했습니다. `web/data/dictionary.json` 현재 287개 용어, 시설 분류 139개(기존 항목 포함)입니다.
- 캐시 버전을 올리고, 이미지 파일에 대한 캐시 동작을 제거했습니다.

## 미완료 및 자료 한계

- Talos Wiki의 Item 문서는 현재 공사 중이며 12개 하위 분류 이름만 안내합니다. 실제 전체 Item은 19개 하위 분류에 1,769개 페이지로 분류되어 있어, 요청한 전체 개별 아이템과 4개 언어 표기를 이번 자료 경로에서 모두 가져오지 못했습니다.
- Facility 분류 검색 결과는 전체 138개 페이지라고 표시하지만, 검색 결과에 노출된 이름은 136개입니다. 확인된 136개만 추가했고 2개를 추정해 만들지 않았습니다.
- 추가 시설 항목은 영문명만 출처로 확인했습니다. 한국어·일본어·중국어 명칭은 임의로 채우지 않아 비어 있으며, 한국어 검색은 해당 추가 용어에 대해 아직 되지 않습니다.
- 사용자가 첨부한 Endfield 로고 이미지는 현재 작업공간 파일로 전달되지 않아 적용하지 않았습니다. 텍스트 E 마크를 유지합니다.
- GitHub Pages 배포는 사용자 저장소에 새 ZIP을 올려야 반영됩니다. 이 작업환경에서는 외부 저장소에 직접 푸시하지 않았습니다.

## 검증 결과

- `node scripts/prepare-data.mjs`: PASS, 기존 146개 + 기존 보완 데이터 생성.
- `node scripts/add-industry.mjs`: PASS, 총 161개.
- `node scripts/add-wiki-catalog.mjs`: PASS, 시설 분류 자료 반영 후 총 287개.
- `node scripts/validate-data.mjs`: PASS, ID/카테고리/출처/언어 필드 검증, 이미지 메타데이터 0개. 빈 현지화 이름 386개 경고.
- JavaScript 구문 검사: PASS, 11개 앱·서비스워커·데이터 스크립트.
- ZIP 생성/검증: PASS, 29개 파일, 287개 용어.
- 로컬 HTTP 스모크 테스트: SKIP, 실행환경이 loopback HTTP 연결을 차단했습니다.

## 재개 시 이어서 할 일

1. wiki.gg Item 하위 분류 19개에서 실제 아이템 목록을 확보하고 중복을 제거해 추가합니다.
2. 시설 목록의 2개 차이 항목과 추가된 시설의 공식 KO/JA/ZH 표기를 검증합니다.
3. 최종 ZIP을 만들고 검증한 뒤 사용자에게 GitHub Pages에 올릴 파일을 제공합니다.



## 추가 조사 (2026-12-07)

- 검색으로 ItemTable 및 CN/EN/JP/TC/KR 로컬라이제이션 테이블을 포함하는 EndFieldGameData 릴리스 미러를 확인했습니다. 2026-06-22 추출본 기준 2,376개 ItemTable 레코드가 별도 자료에서 보고됩니다. 최근 게임 상태보다 오래된 스냅샷일 수 있으므로 최신 여부 확인이 필요합니다.
- EndfieldTools는 1,031개, Endfield DB는 최신 export 기준 1,754개 아이템을 표시합니다. 서로 다른 분류·수집 범위이므로 개수를 합산하지 않았습니다.
- Endfield 데이터 API 문서도 확인했습니다. 아이템과 시설 이름은 EN/JA/KO/ZH-Hans 등으로 제공된다고 설명하지만, 실제 API 호출에는 API 키가 필요합니다.
- 현재 실행환경에서 GitHub 호스트명 조회와 API 도메인 접근이 차단되어 원본 JSON/ZIP을 로컬로 가져오지 못했습니다. 개별 아이템 페이지에서 다국어 표기를 직접 확인한 Siegeknuckles Gauntlets 1건은 반영했습니다. 전체 Item 목록과 시설 KO/JA/ZH 현지화는 아직 남아 있습니다.
- 재개에 필요한 입력: 최신 ItemTable 및 해당 EN/JA/KR/CN 현지화 JSON, 또는 이를 담은 최신 export ZIP. 받은 뒤 전체 아이템과 시설 이름을 기존 4언어 스키마에 병합합니다.

- wiki.gg 개별 페이지에서 Siegeknuckles Gauntlets의 EN/JA/ZH/KR 표기를 확인해 사전에 추가했습니다. Item 메인 페이지 자체는 공사 중이며 개별 목록을 제공하지 않습니다.


## 직접 조사 후 반영 (2026-12-07)

- Talos Wiki 개별 문서의 In Other Languages 표를 대조하여 Siegeknuckles Gauntlets, T-Cuprium, T-Cuprium Part, Cuprium Solution, Cuprium Bottle, Xiranite Component를 4개 언어 이름으로 추가하거나 갱신했습니다. 기존 Talosite 항목도 한국어 별칭 검색을 보존하면서 한국어·일본어·간체중국어·영어 표기를 확인해 보완했습니다.
- 위키 Category:Facilities에서 확인 가능한 시설명 136개를 유지했습니다. Item 안내 페이지는 Under Construction 상태로 전체 목록이 아니라 12개 분류 링크만 제공하고, Items 분류는 1,769개 페이지 규모라서 이번에 직접 문서별 표기를 확인한 품목만 등록했습니다. Facility 분류에 표시된 138개 중 검색 결과에서 확인 가능한 이름은 136개입니다. 미확인 이름과 언어 표기는 추정하지 않았습니다.
- 최종 데이터: 293개 항목, 이미지 메타데이터 0개.
- 남음: Items 전체 1,769개를 항목별 4개 언어로 채우기, Facilities의 나머지 2개 항목과 번역, 사용자가 최신 데이터 export를 제공하지 않아 확인되지 않은 개별 문서들.
- 다음 검수: npm run check, ZIP 재생성 및 내부 항목 수 검증. GitHub Pages 배포는 사용자의 GitHub 저장소에서 실행해야 합니다.

## 첨부 화면의 Item 디렉터리 추가 확인 (2026-12-07)

- Item 디렉터리에서 보이는 항목 링크를 기준으로 개별 위키 문서의 다국어 표를 다시 확인해 Buckflower, Buckflower Seed, Ferrium Ore, Ferrium, Carbon, Carbon Powder, Ferrium Powder, Buckpill [S], Buckpill [L]을 추가했습니다. 기존 Buckflower Plot 시설 행도 4개 언어 표기로 보완했습니다.
- 직접 확인해 반영한 개별 item/facility 문서는 17개입니다. 전체 사전은 302개 항목입니다.
- 이미지에 있는 디렉터리 전체는 수백 개 아이템을 포함하며 현재 위키 Item 개요는 전체 문서 링크를 12개 하위 분류로 제공할 뿐 한 페이지에 4개 언어 번역을 제공하지 않습니다. 모든 페이지를 각각 조회한 것은 아니므로 전체 아이템 사전은 미완료입니다. 시설 목록도 138개 중 136개 이름 확인 범위입니다.
- 품목 이름 대량 수집에 필요한 공식/추출 현지화 테이블이 이 실행 환경에 제공되지 않았습니다. 각 페이지에서 확인한 값만 반영했습니다.

## 현재 실행 최종 검수 (2026-12-07)

- JS 문법 검사 8개 파일: PASS. 데이터 구조·ID·카테고리·출처 검증: PASS (302개 항목, 오류 0).
- 이미지 관련 사전 메타데이터: 0개. 남은 빈 현지화 이름: 380개(기존 미검증·영어 전용 시설 포함).
- HTTP 스모크 테스트: SKIP — 이 실행 샌드박스가 loopback 요청을 차단했습니다. npm 명령도 설치되어 있지 않아 직접 node 검증 명령으로 대체했습니다.
- GitHub Pages ZIP: 재생성 및 내부 검증 PASS (29개 파일, dictionary 302개 항목).

## GitHub Actions 시설 카탈로그 오류 수정 (2026-12-07)

- Actions의 빌드 순서에서 scripts/add-wiki-catalog.mjs가 누락되어 alidate-data.mjs가 시설 항목 8개만 있는 161개 중간 데이터를 검사하던 문제를 확인했습니다.
- .github/workflows/pages.yml에 카탈로그 생성 단계를 추가해 prepare-data → add-industry → add-wiki-catalog → validate 순서로 실행하도록 수정했습니다.
- 동일한 순서로 로컬에서 재현 검증: PASS, 데이터 302개, 시설 출처 확인 항목 136개, validator 오류 0건.

## 전체 용어 통합 및 이미지 자료 재검토

- 데스크톱 카테고리 목록과 모바일 선택 메뉴, 상세 카테고리 표시를 제거하고 저장된 이전 선택값과 관계없이 모든 항목을 검색하도록 수정했습니다. 서비스 워커 캐시 버전을 올렸습니다.
- 이미지 속 자료 중 개별 Talos Wiki 언어 표를 확인한 자수정 광석·섬유, 페리움 부품, 오리지늄 가루, 시트론·씨앗·가루·고운 가루·다크 시트론을 추가했습니다. 총 311개 용어입니다.
- Item 디렉터리의 수많은 항목과 시설의 한국어·일본어·중국어 표기는 여전히 미완료이며, 영어만 있는 시설이 많습니다. 저장소 업데이트 후 재배포해야 웹사이트에 반영됩니다.
- 전체 빌드와 데이터 검증 PASS, 문법 검사 PASS. 현지화 빈 칸 380개입니다.

## 나무위키 문서 대조

- 제공된 세 문서의 검색 가능한 사본에서 공업 폭발물과 원목을 확인하고 Talos Wiki의 다국어 표기로 추가했습니다. 총 313개 항목입니다.
- 세 문서 전체 항목 대조 및 번역은 미완료입니다. 나무위키 원문 접근과 일괄 수집에 제한이 있어 전체 수록 여부를 확인하지 못했습니다. 재개 시 세 문서 전체 목록을 추출하여 기존 항목과 비교하고 개별 다국어 표를 확인해야 합니다.

## 시설 분류 및 다국어 보완

- 실제 시설이 아닌 Facility/ 분류 페이지 10개를 사전에서 제거했습니다. 전동 채굴기, 컨베이어 벨트, 물류 브리지, 전력 공급기의 위키 4개 언어 표기를 보완했습니다.
- 전체 아이템과 시설의 언어 대조는 미완료입니다. 개별 위키 문서의 In Other Languages 표를 확인해 반영해야 하며, 다수 시설은 여전히 영어만 있습니다. 카테고리 검색 UI는 제거된 상태입니다.

## 영어만 확인된 공업 생산품 추가

- Talos Wiki Module:Item/AIC Products 검색 결과에서 46개 이름을 확보해 기존 데이터와 중복 비교한 뒤 신규 38개를 영어 이름으로 등록했습니다. 총 341개입니다. 각 이름은 출처 모듈에 표기된 항목이며 한국어·일본어·중국어 미확인 칸은 비워 두었습니다. 위키 전체 목록 수집 및 모든 품목 등록은 미완료입니다.
- 카테고리 UI는 제거된 코드이나 사용자의 302개 웹 화면은 구 버전 배포 또는 캐시 상태입니다. 저장소에서 전체 수정 파일을 갱신하고 배포 후 브라우저 업데이트를 확인해야 합니다. 서비스 워커 버전을 변경했습니다.

## Endfield.gg 무기 및 레시피 목록 추가

- weapons 페이지 87개 카드 중 Grand Vision 두 카드는 동일한 무기 코드(wpn_sword_0021)로 표시되어 이름 기준 86개 무기를 반영했습니다.
- recipes 페이지 235개 카드에서 중복을 제거한 결과물 이름 178개를 기존 사전과 대조했습니다. 86개 무기와 100개 신규 결과물을 추가해 총 527개 항목입니다. 기존 번역은 보존했고 신규 항목은 영어 이름만 확인했습니다. 레시피의 재료와 제작 순서는 가져오지 않았습니다.
- 재빌드 시 scripts/endfieldgg-catalog.json을 적용합니다. 두 목록의 모든 고유 이름이 데이터에 존재하는지 검증 PASS, 데이터 검증 PASS, HTTP 스모크 테스트는 loopback 차단으로 SKIP. 사용자 저장소에 수정본 업로드 후 배포해야 합니다.

## EndfieldTools 대조 및 번역기 제거

- EndfieldTools 아이템 색인 1,031개와 한국어·일본어·중국어·영어 전환을 확인했습니다. 항목별 링크로 일치가 확인된 설비·공업품 14개의 한국어 명칭을 추가했습니다. 전체 1,031개 4개 언어의 자동 병합은 작업환경 간 데이터 전달 제한으로 완료하지 못했습니다.
- 문장 번역 탭·설정·관련 실행 모듈 및 서비스워커 캐시 항목을 제거하고 기존 사전 검색과 즐겨찾기를 유지했습니다.
- 데이터 527개 검증 PASS, 기존 브라우저 데이터의 검색·즐겨찾기 기록은 유지합니다.


## 2026-12-07: 클라이언트 아이템 원문 병합 (2026.12.07.12)

- 기존 527개 ID 및 즐겨찾기 참조 유지. 신규 1,267개 명칭 추가 → 총 1,794개.
- 제공된 `endfield-tables.zip`의 ItemTable.name.id와 i18n/KR,JP,CN,EN 원문을 직접 연결.
- 2,376개 원본 ID 중 2,348개에서 4개 언어 확보, 1,616개 고유 명칭 조합 전체 반영. 누락 28개는 `scripts/client-items-missing.tsv`에 별도 보관.
- 기존 351개 행 갱신, 빈 언어 칸 754개 채움. 동일 명칭 원본 ID들은 `clientItems`에 모두 보존. 기존 ID가 다른 중복 행은 고정 용어 호환을 위해 유지.
- 기존 표기 6건 변경(대소문자 포함); 이전 이름은 검색 별칭으로 유지. 정확한 변경 목록은 `scripts/client-import-report.json`.
- 원본 type을 보존하고 사전 카테고리로 매핑. 무기는 장비 부위에서 무기 분류로 분리.
- 원본은 2026-06-22 추출본이며 최신 1.7 데이터와 동일하다고 검증되지 않았음. 테스트·내부용 이름도 포함. 원본에 없는 기존 데이터는 그대로 유지하며, 기존 항목 중 일부 언어는 여전히 비어 있음.
- `npm run build:data` 또는 GitHub Pages 워크플로에서 자동 재병합되며 PWA 캐시 버전을 갱신.
- `scripts/client-items.json`에 재빌드에 필요한 명칭 및 ID만 포함. 기계 번역 없음.

## 2026-12-07 thumbnail integration
- Rebuilt 1,794 entries; 1,618 have candidate thumbnail URLs. Added left thumbnail column, modal preview, lazy loading, failure fallback and responsive layout. Preserved source names and IDs.
- npm run build:data and npm run check: PASS. Chromium navigation blocked by sandbox administrator; full browser and remote image coverage verification not completed.

## 2026-12-07 도감 명칭 보완 (build 14)
- 기존 1,794개 ID 및 이미지 후보 1,618개 유지. 1,895개 항목, 1,878개 4언어 완료.
- Endfield Archive v1.7 설비 색인의 131행(동일 영어명 중복 제거 125개) 대조: 신규 6개, 기존 40개 명칭 보완. 무기 15개, 재료 9개 보완. 위협 95개 신규.
- 설비, 무기, 적, 장비 세트의 대조 자료는 scripts/locale-*.tsv. 2026-06-22 게임 클라이언트의 이름 및 ID는 보존. 표기가 다른 경우 검색 별칭으로 추가.
- SKPORT 직접 목록은 동적 로딩으로 추출 불가. 요청된 subTypeId 2/16의 실제 분류명 및 전체 수록 여부도 확인하지 못했음. 이 버전은 SKPORT 전체 수록 완료를 의미하지 않음.
- 남은 17개(설비 1, 재료 16)는 scripts/unresolved-locales.tsv. 임의 번역 없음. 위협 신규 이미지 후보는 확인되지 않아 기존 썸네일 기능만 유지.
- 카테고리 선택 및 4언어 완성 항목 필터, 미확인 명칭 표시, 빈칸 복사 버튼 비활성화, 서비스 워커 캐시 갱신 및 온라인 최신 파일 우선 로딩.
- npm run build:data 및 npm run check 통과. 실제 브라우저 로컬 접속은 실행 환경 관리자 제한으로 실패; 브라우저 UI와 외부 이미지 응답 전체는 미검증.
- 요청 원본 URL: https://wiki.skport.com/endfield/catalog?mainTypeId=1&subTypeId=5&filterIds=&header=0 / https://wiki.skport.com/endfield/catalog?mainTypeId=1&subTypeId=3&filterIds=&header=0 / https://wiki.skport.com/endfield/catalog?mainTypeId=1&subTypeId=2&filterIds=&header=0 / https://wiki.skport.com/endfield/catalog?mainTypeId=1&subTypeId=16&filterIds=&header=0
- 실제 보완 출처: https://wiki.nuts.fan/endfield/languages/ (ko/ja/zh) 및 https://endfield.wiki.gg/wiki/Category:AIC_Products 의 개별 문서.

## 2026-12-07 도감 재검토 (build 15)
- 기존 1,895개 및 원본 2,348개 ID 유지. 기존 장비 235개 중 누락된 15개 이미지의 직접 주소를 확인하고 추가. 24개 장비 세트에 대표 장비 이미지 후보 추가(세트 전체 이미지 아님).
- 최신 설비 대조 목록 112개 모두 기존 항목과 대응. 암관 입구/출구 및 다중형 4개를 최신 매립형 파이프 표기로 변경하고 이전 표기는 검색 별칭으로 유지. 설비 이미지 주소 후보 43개 보완, 기존 설비 217개 중 208개에 이미지 후보 보유.
- 전체 / 오퍼레이터 / 무기 / 위협 / 기타 탭, 기타 하위 분류 선택 추가. 기존 즐겨찾기 ID와 상세 분류 유지.
- 이미지 후보 총 1,696개. 모든 외부 이미지의 실제 응답은 검증되지 않았으며 SKPORT 동적 목록 직접 추출도 불가. 미확인 이미지/언어는 scripts/unresolved-images.tsv 및 scripts/unresolved-locales.tsv 참고.
- npm run build:data 및 npm run check 통과. Chromium 실제 접속은 관리자 제한으로 실패.


## Build 16: pronunciation
Added romanization display, settings switch, accent-insensitive search and detail view. Offline preview generated locally, full generation configured on GitHub Pages via pinned packages. No official voice verification. Original names, IDs, thumbnail mappings and categories unchanged.

## Build 17 — 다국어 미확인 명칭 보완 (2026-12-07)

- 1,895개 항목 유지, 17개 미완성 항목의 51개 언어 필드를 보완.
- 와파린 위키 v1.7의 동일 목록 항목을 한국어/일본어/중국어/영어로 대조. 정수 노드는 동일 임무 sm2l5m3의 목표에서 확인.
- Spice Mix 130 한국어 명칭을 백삼십향으로 수정, 기존 명칭은 검색 별칭 유지.
- `scripts/locale-completion.tsv` 및 `scripts/complete-locales.mjs`를 배포 파이프라인에 포함.
- 데이터 무결성, JS 구문, HTTP 스모크 검사 통과. 기존 이미지 주소는 유지했으며 새로운 이미지 검증은 하지 않음.
- 일본어 로마자 일부는 오프라인 미리보기에서 누락될 수 있고, GitHub Actions가 전용 라이브러리로 재생성함. 자동 발음은 공식 음성 검증을 거치지 않음.
- 자료는 팬 위키 기반이며 SKPORT 공식 API나 최신 클라이언트로 전 항목의 정확성을 직접 검증한 것은 아님.


## Build 18 — 기타 카테고리 재정렬 / 별칭 검색
- 기타: 장비·육성 → 공장·제작 → 아이템·재화 → 임무·콘텐츠, 그룹 전체 또는 개별 분류 선택, 분류 내 현재 UI 언어 기준 이름 정렬.
- 심연을 건너는 자 장비 15종 추가 (4개 언어, 총 1,910개). 절망 및 절망+부위 별칭. 유령수정(탈로사이트), 매립형 파이프(암관) 별칭. 기존 ID/명칭/이미지 보존.
- 실제 앱 검색·필터 함수 테스트 및 데이터 재생성 검사 통과. 브라우저 탐색은 실행 환경 정책에 의해 차단되어 렌더링 검사 미완료. 신규 이미지 15개 중 1개 직접 확인, 나머지 14개는 실제 장비 ID와 CDN 규칙 기반 후보. 발음은 자동 생성 참고용.


### Build 19
- Move each language copy button to the left of its name in search results and pinned entries. Preserve original copy behavior, pronunciation, data and category filters. Update the cache version.

## Build 20
- 232 category changes; 1910 stable entries.
- 56 direct v1.7 catalog name checks; legacy review statuses: {'current-1.7-catalog': 56, 'latest-unverified': 12, 'client-2026-06-22': 51, 'prior-1.7-source': 29}.
- 27 direct image links added; 172 entries have no image URL.
- Full data regeneration, offline pronunciation preview, schema, grouped search and HTTP smoke checks passed. No live browser/deployment or all-image checks.

## Build 21
2026-12-07: Expanded equipment to 291 and covered 121 unique industrial product names; 2,028 total entries. See BUILD21_REVIEW.md. Full offline-preview regeneration and code checks pass; live browser policy prevents rendering validation.

## Build 27 (2026-12-30)
- Verified the existing Sanity Supply content entry against the four official localized version 1.7 announcements; preserved stable ID, previous aliases, client text IDs, and count. Second window: 2026-12-31 04:00 to 2027-01-07 04:00 server time. Updated cache version and added grouped-search regression coverage.
