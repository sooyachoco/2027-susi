import type { RegularAdmission } from "./types";

// 2027학년도 서강대학교 정시 수능(일반) 모집단위.
// 모집인원은 2027 정시모집요강 p.8 기준: 나군 513명, 다군 110명, 합계 623명.
// 영어·한국사는 등급별 가산점이며, 탐구 변환표는 수능 성적 발표 후 공지 예정.
// 학교폭력 1호 감점 및 2~9호 선발제외는 현재 엔진에서 지원자별 적용이 불가능하므로 최종 환산을 보류한다.
const SOGANG_SOURCE = "https://admission.sogang.ac.kr/";
const SOGANG_ENGLISH = { 1:100, 2:99.5, 3:98.5, 4:97, 5:95, 6:92.5, 7:89.5, 8:86, 9:82 } as const;
const SOGANG_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:9.5, 6:9, 7:8.5, 8:8, 9:7.5 } as const;
const SOGANG_ROWS = [
  {
    "key": "ga-humanities",
    "department": "인문학부",
    "group": "나",
    "recruitmentCount": 37,
    "field": "humanities"
  },
  {
    "key": "ga-english",
    "department": "영문학부*",
    "group": "나",
    "recruitmentCount": 27,
    "field": "humanities"
  },
  {
    "key": "ga-european-culture",
    "department": "유럽문화학과",
    "group": "나",
    "recruitmentCount": 18,
    "field": "humanities"
  },
  {
    "key": "ga-chinese-culture",
    "department": "중국문화학과*",
    "group": "나",
    "recruitmentCount": 13,
    "field": "humanities"
  },
  {
    "key": "ga-social-sciences",
    "department": "사회과학부",
    "group": "나",
    "recruitmentCount": 22,
    "field": "social"
  },
  {
    "key": "ga-economics",
    "department": "경제학과",
    "group": "나",
    "recruitmentCount": 57,
    "field": "social"
  },
  {
    "key": "ga-business",
    "department": "경영학부",
    "group": "나",
    "recruitmentCount": 90,
    "field": "social"
  },
  {
    "key": "ga-knowledge-convergence-media",
    "department": "지식융합미디어학부",
    "group": "나",
    "recruitmentCount": 28,
    "field": "social"
  },
  {
    "key": "ga-global-korean-studies",
    "department": "글로벌한국학부",
    "group": "나",
    "recruitmentCount": 7,
    "field": "humanities"
  },
  {
    "key": "ga-geppert-international",
    "department": "게페르트국제학부",
    "group": "나",
    "recruitmentCount": 0,
    "field": "humanities"
  },
  {
    "key": "ga-mathematics",
    "department": "수학과*",
    "group": "나",
    "recruitmentCount": 17,
    "field": "natural"
  },
  {
    "key": "ga-physics",
    "department": "물리학과*",
    "group": "나",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "ga-chemistry",
    "department": "화학과*",
    "group": "나",
    "recruitmentCount": 17,
    "field": "natural"
  },
  {
    "key": "ga-life-sciences",
    "department": "생명과학과*",
    "group": "나",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "ga-electronic-engineering",
    "department": "전자공학과",
    "group": "나",
    "recruitmentCount": 24,
    "field": "natural"
  },
  {
    "key": "ga-chemical-biomolecular-engineering",
    "department": "화공생명공학과",
    "group": "나",
    "recruitmentCount": 33,
    "field": "natural"
  },
  {
    "key": "ga-mechanical-engineering",
    "department": "기계공학과",
    "group": "나",
    "recruitmentCount": 25,
    "field": "natural"
  },
  {
    "key": "ga-semiconductor-engineering",
    "department": "반도체공학과",
    "group": "나",
    "recruitmentCount": 14,
    "field": "natural"
  },
  {
    "key": "ga-computer-science",
    "department": "컴퓨터공학과*",
    "group": "나",
    "recruitmentCount": 32,
    "field": "natural"
  },
  {
    "key": "ga-artificial-intelligence",
    "department": "인공지능학과",
    "group": "나",
    "recruitmentCount": 10,
    "field": "natural"
  },
  {
    "key": "ga-system-semiconductor",
    "department": "시스템반도체공학과",
    "group": "나",
    "recruitmentCount": 10,
    "field": "natural"
  },
  {
    "key": "da-humanities-free-major",
    "department": "인문학기반자유전공학부",
    "group": "다",
    "recruitmentCount": 49,
    "field": "humanities"
  },
  {
    "key": "da-science-free-major",
    "department": "SCIENCE기반자유전공학부",
    "group": "다",
    "recruitmentCount": 25,
    "field": "natural"
  },
  {
    "key": "da-ai-free-major",
    "department": "AI기반자유전공학부",
    "group": "다",
    "recruitmentCount": 36,
    "field": "natural"
  }
] as const;

export const sogangAdmissions2027: RegularAdmission[] = SOGANG_ROWS.map((row) => {
  const humanities = row.field === "humanities";
  const social = row.field === "social";
  const natural = row.field === "natural";
  return {
    id: `sogang-seoul-${row.key}`,
    universityId: "sogang-seoul",
    universityName: "서강대학교",
    region: "서울",
    department: row.department,
    majorGroup: natural ? "자연·공학" : social ? "사회·상경" : "인문·어문",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    // p.34: A형(국어 1.1·수학 1.3)과 B형(국어 1.3·수학 1.1)을 각각 산출해 높은 점수 선택.
    koreanWeight: 110,
    mathWeight: 130,
    englishWeight: 100,
    inquiryWeight: 60,
    languageMathMode: "고득점 우선",
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 1,
    finalScoreMultiplier: 1,
    inquiryConversionRequired: true,
    inquiryConversionPending: true,
    englishGradeTable: SOGANG_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SOGANG_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyNote: "2027 정시 전 전형 공통: 학교폭력 1호 100점 감점, 2~9호 과락(선발제외). 조치사항별 지원자 입력·감점·결격 처리가 엔진에 구현되지 않아 최종 판정 보류.",
    calculationVerified: false,
    sourceUrl: SOGANG_SOURCE,
    verifiedAt: "2026-12-01",
    note: "2027 서강대 정시 수능(일반). 전 모집단위 수능 100%. 국어·수학 표준점수와 탐구 2과목 백분위 기반 변환표준점수 합을 반영하고, A형(국어1.1·수학1.3)과 B형(국어1.3·수학1.1) 중 높은 점수를 적용. 영어·한국사는 등급별 가산점. 탐구 변환표준점수표 미공개 및 학교폭력 조치 입력 미지원으로 최종 환산 보류."
  };
});

if (sogangAdmissions2027.length !== 24 ||
    sogangAdmissions2027.filter(row=>row.group==="나").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 513 ||
    sogangAdmissions2027.filter(row=>row.group==="다").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 110 ||
    sogangAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 623) {
  throw new Error("서강대 2027 정시 모집단위·인원 검증 실패");
}
