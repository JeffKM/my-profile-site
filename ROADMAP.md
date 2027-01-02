# 프로필 사이트 보강 ROADMAP

## 지금 위치
- 다음 작업: 없음
- 최종 갱신: 2027-01-02T19:58+09:00

## 작업

### T01: 작업 목록에서 빈 사례 문서 3개까지 이어지는 흐름
- 상태: 완료
- 시도: 1
- 수용 기준:
  - [x] 작업 목록의 baton, 기웃, Ember Sentinel 항목에 "사례 자세히 보기" 링크가 있고, 각각 `/projects/baton.html`, `/projects/repo-inspect.html`, `/projects/ember-sentinel.html`을 연다
  - [x] 세 사례 문서는 모의투자 사례와 같은 머리글, "← 작업 목록" 링크, 제목, 기간과 인원 줄, 저장소 링크를 갖고 본문은 임시 문장 한 줄이다
  - [x] `npm test`가 작업 목록의 사례 링크 4개가 모두 존재하는 파일을 가리키는지 검사하고 통과한다
  - [x] Playwright는 `devDependencies`에만 있고, 배포되는 HTML과 CSS에는 스크립트가 추가되지 않는다
- 확인 방법: 화면 `/`, `/projects/mock-invest-league.html`, `/projects/baton.html`, `/projects/repo-inspect.html`, `/projects/ember-sentinel.html` 데스크톱, 모바일. 시험 `npm test`
- 관련 파일: `index.html`, 새로 만듦: `projects/baton.html`, `projects/repo-inspect.html`, `projects/ember-sentinel.html`, `package.json`, `test/links.test.mjs`, `.gitignore`

### T02: baton 사례 문서와 목록 숫자 갱신
- 상태: 완료
- 시도: 1
- 수용 기준:
  - [x] 작업 목록의 baton 단락이 7개 사례, 켰을 때 0.98, 껐을 때 0.37로 나오고 안전 훅과 재시도 전 원인 기록을 언급한다
  - [x] `/projects/baton.html` 본문이 처음 본 것(요청 기록 10,113건 분석), 원인, 한 일, 다시 잰 결과(평가 점수) 순서로 쓰여 있다
  - [x] 문서의 모든 숫자가 baton 저장소 `evals/RESULTS.md`, `README.md`의 값과 같다
  - [x] 가운뎃점, 괄호 안 영어 설명, 굵은 머리표가 없다
- 확인 방법: 화면 `/`, `/projects/baton.html` 데스크톱, 모바일. 시험 `npm test`
- 관련 파일: `index.html`, `projects/baton.html`. 출처: `/Users/jefflee/workspace/baton/evals/RESULTS.md`, `/Users/jefflee/workspace/baton/README.md`

### T03: 기웃 사례 문서
- 상태: 완료
- 시도: 1
- 수용 기준:
  - [x] `/projects/repo-inspect.html` 본문이 처음 본 것, 원인, 한 일, 다시 잰 결과 순서로 쓰여 있다
  - [x] 문서의 모든 숫자(테스트 수, 권한 범주 6개 등)가 repo-inspect 저장소 문서나 코드에서 확인된 값이다. 확인 못 한 숫자는 쓰지 않는다
  - [x] 가운뎃점, 괄호 안 영어 설명, 굵은 머리표가 없다
- 확인 방법: 화면 `/projects/repo-inspect.html` 데스크톱, 모바일. 시험 `npm test`
- 관련 파일: `projects/repo-inspect.html`. 출처: `/Users/jefflee/Projects/repo-inspect/docs/`, `/Users/jefflee/.hermes/profiles/llm-wiki/reports/career/repo-inspect/sdd/`

### T04: Ember Sentinel 사례 문서
- 상태: 완료
- 시도: 1
- 수용 기준:
  - [x] `/projects/ember-sentinel.html` 본문이 처음 본 것, 원인, 한 일, 다시 잰 결과 순서로 쓰여 있고 팀장 역할과 본인이 맡은 부분(모바일 앱 전담, 고도화)을 팀원 몫과 구분한다
  - [x] 문서의 모든 숫자(테스트 143개, 커버리지 78.7% 등)가 ember-sentinel 저장소에서 확인된 값이다. 확인 못 한 숫자는 쓰지 않는다
  - [x] 가운뎃점, 괄호 안 영어 설명, 굵은 머리표가 없다
- 확인 방법: 화면 `/projects/ember-sentinel.html` 데스크톱, 모바일. 시험 `npm test`
- 관련 파일: `projects/ember-sentinel.html`. 출처: `/Users/jefflee/Projects/ember-sentinel`, `/Users/jefflee/Projects/ember-sentinel-server`, `/Users/jefflee/Projects/ember-sentinel-ai`

## 작업 기록
| 날짜 시각(KST) | 작업 | 내용 | 커밋 |
|---|---|---|---|
| 2027-01-02T18:55+09:00 | T01 | 사례 문서 3개 뼈대, 목록 링크, 링크 시험, Playwright 추가 | (커밋 후 채움) |
| 2027-01-02T19:32+09:00 | T02 | baton 사례 문서 작성, 목록 평가 숫자 갱신 | (커밋 후 채움) |
| 2027-01-02T19:43+09:00 | T03 | 기웃 사례 문서 작성 | (커밋 후 채움) |
| 2027-01-02T19:58+09:00 | T04 | Ember Sentinel 사례 문서 작성, 목록 단락을 기록대로 고침 | (커밋 후 채움) |
