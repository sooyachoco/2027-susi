import type { RegularAdmission } from "./types";

// 명지대학교 2027 최종 정시 모집요강: 자연캠퍼스(용인) 수능 일반전형.
// 공식 공지의 모집요강을 기준으로 모집단위·군별 인원을 등록하고,
// 탐구 가산 및 학교폭력 입력 미지원으로 개인별 최종 환산 판정은 보류한다.
const MYONGJI_SOURCE = "https://iphak.mju.ac.kr/pages/?b=B_1_1&bn=30405&m=read&p=9";
const MYONGJI_ENGLISH = { 1: 100, 2: 98, 3: 96, 4: 90, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 } as const;
const MYONGJI_HISTORY = { 1: 3, 2: 2.8, 3: 2.6, 4: 2.4, 5: 2.2, 6: 2, 7: 1.8, 8: 1.6, 9: 1.4 } as const;

const MYONGJI_YONGIN_ROWS = [
  { key: "ga-smart-systems", department: "스마트시스템공과대학[광역]", group: "가", recruitmentCount: 104, field: "engineering" },
  { key: "ga-semiconductor-ict", department: "반도체·ICT대학[광역]", group: "가", recruitmentCount: 136, field: "engineering" },
  { key: "na-chemistry-life-sciences", department: "화학·생명과학대학[광역]", group: "나", recruitmentCount: 39, field: "natural" },
  { key: "na-architecture", department: "건축대학[광역]", group: "나", recruitmentCount: 9, field: "natural" },
  { key: "da-free-major-natural", department: "자율전공학부(자연)", group: "다", recruitmentCount: 74, field: "natural" },
] as const;

export const myongjiYonginAdmissions2027: RegularAdmission[] = MYONGJI_YONGIN_ROWS.map((row) => ({
  id: `myongji-yongin-${row.key}`,
  universityId: "myongji-yongin",
  universityName: "명지대학교(자연캠퍼스)",
  region: "경기",
  department: row.department,
  majorGroup: row.field === "engineering" ? "자연·공학" : "자연·생명",
  group: row.group,
  recruitmentCount: row.recruitmentCount,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  koreanWeight: 25,
  mathWeight: 35,
  englishWeight: 20,
  inquiryWeight: 20,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: { "사탐": 0, "과탐": 0.10, "직탐": 0 },
  calculationMode: "normalized-standard-sum",
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  finalScoreMultiplier: 1000,
  gradeAdjustmentsAfterFinalMultiplier: true,
  englishGradeTable: MYONGJI_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: MYONGJI_HISTORY,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyNote: "수능 일반전형: 1~3호 감점 없음, 4~5호 각 150점, 6~7호 각 300점 감점, 8~9호 결격 처리. 조치사항 입력 전 최종 판정 보류.",
  calculationVerified: false,
  sourceUrl: MYONGJI_SOURCE,
  verifiedAt: "2026-12-01",
  note: `2027 정시 수능 일반전형 명지대 자연캠퍼스(용인) ${row.group}군 ${row.recruitmentCount}명. 수능 100%, 국어25·수학35·영어20·탐구 상위1과목20, 과탐 선택 시 탐구 반영점수 10% 가산. 영어·한국사 등급별 점수 반영. 학교폭력 조치사항 입력 및 개인별 환산 검증 전 최종 판정 보류.`,
}));

const totals = myongjiYonginAdmissions2027.reduce((result, row) => {
  result[row.group] += row.recruitmentCount ?? 0;
  result.total += row.recruitmentCount ?? 0;
  return result;
}, { 가: 0, 나: 0, 다: 0, total: 0 });
if (myongjiYonginAdmissions2027.length !== 5 || totals.가 !== 240 || totals.나 !== 48 || totals.다 !== 74 || totals.total !== 362) {
  throw new Error("명지대 자연캠퍼스 2027 정시 일반전형 모집단위·인원 검증 실패");
}
