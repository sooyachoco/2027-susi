# 2027 정시합격 개발 안내

## 프로젝트 목표

2027학년도 **일반고 학생의 정원 내 일반 정시 지원**을 돕는 웹앱이다.

- 현재 우선 범위: 서울 소재 캠퍼스
- 다음 확장 범위: 경기·인천
- 제외: 수시, 특성화고 등 별도 특별전형, 신학 관련 모집단위
- 공식 모집요강과 입학처 공지에서 확인한 값만 검증 데이터로 사용한다.
- 미공개 변환표·가산점·별도 평가 점수는 추정하지 않고 발표 대기 또는 계산 보류로 표시한다.

## 기술 스택과 배포

- Next.js 15 / React 19 / TypeScript
- Node.js 22 / npm 10
- Cloudflare Workers + OpenNext Cloudflare adapter 1.20.17

Cloudflare 배포는 GitHub Actions의 `.github/workflows/deploy.yml`에서 `main` push를 기준으로 실행한다. 검증은 `.github/workflows/verify.yml`에서 수행한다.

## 주요 경로

- `app/page.tsx`: 정시 성적 입력 및 지원 후보 화면
- `app/regular-audit/page.tsx`: 정시 데이터 감사 화면
- `app/api/regular-audit/route.ts`: 데이터 품질·커버리지 감사 API
- `app/susi/page.tsx`: 구형 경로를 홈으로 돌리는 호환 리다이렉트
- `components/RegularProfileForm.tsx`: 정시 성적 입력 UI
- `lib/regular/repository.ts`: 활성 정시 데이터와 지역·전형 필터
- `lib/regular/recommend.ts`: 모집단위별 환산 규칙 검증 및 후보 산출
- `lib/regular/portfolio.ts`: 가·나·다군 지원 조합
- `lib/regular/types.ts`: 정시 데이터 및 학생 프로필 타입
- `lib/regular/data2027-*.ts`: 대학별 2027 정시 원천 데이터
- `scripts/regular-engine-smoke.mjs`: 환산 엔진·데이터 무결성 회귀 테스트
- `docs/SEOUL_2027_DATA_AUDIT.md`: 공식 원문 대조 기록
- `docs/SEOUL_2027_COVERAGE.md`: 서울권 작업 범위와 진행 원칙

## 개발 및 검증 명령

```bash
npm ci
npx tsc --noEmit
npm run test:regular
npm run build
npm run build:worker
```

배포는 검증 성공 후 `main`에 병합해 GitHub Actions가 실행하도록 한다. 직접 배포가 필요할 때만 `npm run deploy`를 사용한다.

## 데이터 검증 원칙

모집인원, 환산식, 탐구 변환표, 영어·한국사 환산, 가산점, 전년도 입결 비교 가능 여부는 서로 다른 검증 항목이다.

- `calculationVerified`: 해당 모집단위의 수능 환산 규칙과 엔진 계산이 검증되었는지 나타낸다.
- `inquiryConversionPending`: 대학의 2027 탐구 변환표가 아직 공개되지 않았는지 나타낸다.
- 별도 실기·면접·학생부·지원자격 등이 필요한 모집단위는 추가 입력 전 최종 판정을 보류한다.
- 전년도 입결은 출처, 모집단위, 환산 방식, 만점이 비교 가능한 경우에만 사용한다.
- 대학 공식 문서가 최우선이다. 비공식 자료는 공식 문서 탐색을 위한 보조 자료로만 사용한다.

데이터 수정 시 모집인원·모집군 집계, 공식 산출 예시, 선택과목별 가산, 학교폭력 규칙, 미공개 항목 보류 상태를 smoke test에 추가하거나 갱신한다.

## 사용자 화면 원칙

- 화면에 표시하는 지역 범위는 실제 Repository 필터와 일치해야 한다.
- 현재 서울 단계에서는 서울권 대학으로 안내한다. 경기·인천 데이터가 활성화되기 전에는 해당 지역을 지원 범위로 표현하지 않는다.
- 수시 관련 안내·전형·데이터를 정시 추천 흐름에 포함하지 않는다.
- 검증 완료와 최종 합격 가능성을 혼동하지 않는다. 환산점수는 참고값이며 합격을 보장하지 않는다.

## 작업 우선순위

1. 서울권 일반 정시 모집단위와 모집인원 누락 보강
2. 공식 출처가 대학 홈페이지 메인 주소로만 등록된 데이터의 직접 링크 교체
3. 미공개 탐구 변환표 공지 모니터링 및 원문 전수 반영
4. 대학별 환산식과 공식 산출 예시 회귀검증
5. 별도 평가·자격 입력 및 최종 판정 보류 조건 검증
6. 서울 단계 품질 확인 후 경기·인천 확장
