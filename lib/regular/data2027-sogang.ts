import type { RegularAdmission } from "./types";

// 서강대 공식 정시 자료실에서 2027학년도 정시모집요강 PDF 링크를 확인. PDF 직접 다운로드가 차단되어 페이지별 수치 재대조는 보류.
// 공식 원문 PDF: https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf
// 일반 수능전형만 등록한다. 정원외 농어촌·기초생활·장애인·특성화고 전형은 이 프로젝트 범위에서 제외.
// 모집단위/군/인원은 2027 정시모집요강 및 2026-12-18 모집인원 재대조 기사(입학처 요강 원문 기반)로 검증.
// 2026-12-29 사용자 제공 서강대학교 2027학년도 공식 탐구영역 자체 변환표 PDF의 3개 표(각 백분위 100~0)를 전수 입력.
const SOGANG_SOURCE = "https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf";
const SOGANG_ENGLISH = { 1:100, 2:99.5, 3:98.5, 4:97, 5:95, 6:92.5, 7:89.5, 8:86, 9:82 } as const;
const SOGANG_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:9.5, 6:9, 7:8.5, 8:8, 9:7.5 } as const;

// 서강대 2027 공식 탐구 변환표: 배열 인덱스 0~100은 백분위 100~0에 대응한다.
const SOGANG_HUMANITIES_INQUIRY = Object.fromEntries([70.5,70.36,70.18,69.86,69.84,69.58,69.4,69.38,69.08,68.91,68.84,68.56,68.2,68.11,67.81,67.5,67.48,67.17,67.08,66.7,66.68,66.38,66.28,65.9,65.84,64.86,64.79,63.68,62.48,61.8,61.45,61.08,60.75,60.41,60.05,59.7,59.34,58.99,58.61,58.23,57.86,57.46,57.07,56.63,56.22,55.81,55.4,55.02,54.64,54.25,53.82,53.31,52.87,52.43,52,51.59,51.15,50.71,50.27,49.81,49.35,48.9,48.5,48.12,47.73,47.34,46.94,46.53,46.15,45.8,45.45,45.11,44.75,44.38,43.97,43.59,43.22,42.86,42.51,42.19,41.86,41.52,41.22,40.9,40.59,40.28,39.93,39.57,39.22,38.86,38.47,38.09,37.68,37.27,36.82,36.26,35.7,34.94,34.12,32.78,30.53].map((value, index) => [String(100 - index), value])) as Record<string, number>;
const SOGANG_NATURAL_INQUIRY = Object.fromEntries([71.5,71.46,71.4,71.27,71.26,71.16,71.05,71.03,70.85,70.74,70.7,70.53,70.31,70.25,70.07,69.88,69.87,69.67,69.62,69.45,69.44,69.25,69.21,69.03,68.73,68.4,68.07,67.7,67.3,66.92,66.54,66.12,65.77,65.39,65,64.61,64.21,63.83,63.41,62.99,62.59,62.14,61.72,61.23,60.78,60.18,59.59,59.03,58.48,57.92,57.4,56.8,56.28,55.75,55.25,54.76,54.24,53.72,53.2,52.65,52.11,51.57,51.1,50.65,50.19,49.73,49.26,48.78,48.33,47.91,47.5,47.09,46.67,46.23,45.75,45.29,44.85,44.43,44.02,43.64,43.24,42.84,42.48,42.1,41.74,41.37,40.96,40.54,40.12,39.69,39.23,38.78,38.29,37.81,37.28,36.61,35.95,35.05,34.08,32.5,30.53].map((value, index) => [String(100 - index), value])) as Record<string, number>;
const SOGANG_FREE_MAJOR_INQUIRY = Object.fromEntries([70,69.77,69.48,68.89,68.85,68.38,68.08,68.05,67.55,67.26,67.16,66.69,66.16,66.03,65.59,65.13,65.1,64.64,64.52,64,63.97,63.53,63.39,62.86,62.8,61.72,61.65,60.42,59.11,58.35,58.01,57.64,57.31,56.96,56.61,56.26,55.89,55.55,55.16,54.78,54.42,54.02,53.63,53.18,52.78,52.37,51.96,51.58,51.2,50.81,50.44,50,49.63,49.25,48.89,48.54,48.16,47.79,47.41,47.01,46.63,46.24,45.9,45.58,45.24,44.91,44.57,44.22,43.9,43.6,43.3,43,42.7,42.38,42.04,41.71,41.39,41.09,40.79,40.51,40.23,39.94,39.68,39.41,39.14,38.88,38.59,38.28,37.98,37.67,37.34,37.02,36.66,36.31,35.93,35.45,34.97,34.33,33.63,32.48,30.53].map((value, index) => [String(100 - index), value])) as Record<string, number>;
const SOGANG_NATURAL_KEYS = new Set([
  "mathematics","physics","chemistry","life-science","electronic-engineering",
  "chemical-biomolecular-engineering","mechanical-engineering","semiconductor",
  "computer-science","artificial-intelligence","system-semiconductor",
]);


const SOGANG_ROWS = [
  { id:"sogang-seoul-inmun", key:"inmun", recruitmentCount:37, department:"인문학부", group:"나" },
  { id:"sogang-seoul-english", key:"english", recruitmentCount:27, department:"영문학부", group:"나" },
  { id:"sogang-seoul-european-culture", key:"european-culture", recruitmentCount:18, department:"유럽문화학과", group:"나" },
  { id:"sogang-seoul-chinese-culture", key:"chinese-culture", recruitmentCount:13, department:"중국문화학과", group:"나" },
  { id:"sogang-seoul-social-science", key:"social-science", recruitmentCount:22, department:"사회과학부", group:"나" },
  { id:"sogang-seoul-economics", key:"economics", recruitmentCount:57, department:"경제학과", group:"나" },
  { id:"sogang-seoul-business", key:"business", recruitmentCount:90, department:"경영학부", group:"나" },
  { id:"sogang-seoul-global-korean", key:"global-korean", recruitmentCount:7, department:"글로벌한국학부", group:"나" },
  { id:"sogang-seoul-geppert-international", key:"geppert-international", recruitmentCount:0, department:"게페르트국제학부", group:"나", conditional:true },
  { id:"sogang-seoul-media-convergence", key:"media-convergence", recruitmentCount:28, department:"지식융합미디어학부", group:"나" },
  { id:"sogang-seoul-mathematics", key:"mathematics", recruitmentCount:17, department:"수학과", group:"나" },
  { id:"sogang-seoul-physics", key:"physics", recruitmentCount:16, department:"물리학과", group:"나" },
  { id:"sogang-seoul-chemistry", key:"chemistry", recruitmentCount:17, department:"화학과", group:"나" },
  { id:"sogang-seoul-life-science", key:"life-science", recruitmentCount:16, department:"생명과학과", group:"나" },
  { id:"sogang-seoul-electronic-engineering", key:"electronic-engineering", recruitmentCount:24, department:"전자공학과", group:"나" },
  { id:"sogang-seoul-chemical-biomolecular-engineering", key:"chemical-biomolecular-engineering", recruitmentCount:33, department:"화공생명공학과", group:"나" },
  { id:"sogang-seoul-mechanical-engineering", key:"mechanical-engineering", recruitmentCount:25, department:"기계공학과", group:"나" },
  { id:"sogang-seoul-semiconductor", key:"semiconductor", recruitmentCount:14, department:"반도체공학과", group:"나" },
  { id:"sogang-seoul-computer-science", key:"computer-science", recruitmentCount:32, department:"컴퓨터공학과", group:"나" },
  { id:"sogang-seoul-artificial-intelligence", key:"artificial-intelligence", recruitmentCount:10, department:"인공지능학과", group:"나" },
  { id:"sogang-seoul-system-semiconductor", key:"system-semiconductor", recruitmentCount:10, department:"시스템반도체공학과", group:"나" },
  { id:"sogang-seoul-free-major-humanities", key:"free-major-humanities", recruitmentCount:49, department:"인문학기반자유전공학부", group:"다" },
  { id:"sogang-seoul-free-major-science", key:"free-major-science", recruitmentCount:25, department:"SCIENCE기반자유전공학부", group:"다" },
  { id:"sogang-seoul-free-major-ai", key:"free-major-ai", recruitmentCount:36, department:"AI기반자유전공학부", group:"다" },
] as const;

export const sogangAdmissions2027: RegularAdmission[] = SOGANG_ROWS
  .filter((row) => !("conditional" in row && row.conditional))
  .map((row) => ({
    id: row.id,
    universityId: "sogang-seoul",
    universityName: "서강대학교",
    region: "서울",
    department: row.department,
    recruitmentCount: row.recruitmentCount,
    majorGroup: "인문·사회·자연·공학",
    group: row.group,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    koreanWeight: 110,
    mathWeight: 130,
    englishWeight: 0,
    inquiryWeight: 60,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    languageMathMode: "고득점 우선",
    englishGradeTable: SOGANG_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SOGANG_HISTORY,
    inquiryConversionRequired: true,
    inquiryConversionTable: row.group === "다"
      ? SOGANG_FREE_MAJOR_INQUIRY
      : SOGANG_NATURAL_KEYS.has(row.key)
        ? SOGANG_NATURAL_INQUIRY
        : SOGANG_HUMANITIES_INQUIRY,
    inquiryConversionPending: false,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:100 },
    schoolViolenceDisqualificationLevels: [2,3,4,5,6,7,8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    calculationVerified: false,
    sourceUrl: SOGANG_SOURCE,
    verifiedAt: "2026-12-29",
    note: row.key === "system-semiconductor"
      ? "2027 정시 일반 수능전형 나군. 수능 100%, A/B형 중 높은 점수 반영. 탐구 2과목은 2027학년도 공식 모집단위별 자체 변환표를 적용. 정원외 계약학과 모집단위이며 일반 정시 데이터 범위에 포함."
      : "2027 정시 일반 수능전형. 수능 100%, 국어·수학 표준점수와 탐구 2과목 변환표준점수로 A형(국1.1·수1.3·탐0.6) 및 B형(국1.3·수1.1·탐0.6)을 각각 산출해 높은 점수 반영. 영어·한국사는 등급별 가산점. 2027 공식 탐구 변환표 모집단위별 반영 완료.",
  }));
