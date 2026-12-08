import type { RegularAdmission } from "./types";

// 2027학년도 성공회대학교 정시 일반전형: 공식 모집요강 p.9, p.12, p.18~19 (2026-12-08 재검증)
// 모집인원은 최초 공지 기준이며 수시 미충원 이월 인원은 추후 변경될 수 있음.
const SKHU_SOURCE = "https://enter.skhu.ac.kr/viewer/enter/7/fileDown1/fileDownload.do";
const SKHU_ENGLISH = { 1:100, 2:97, 3:93, 4:86, 5:77, 6:66, 7:53, 8:38, 9:21 } as const;
const SKHU_HISTORY = { 1:5, 2:5, 3:5, 4:4.5, 5:4, 6:3.5, 7:3, 8:2.5, 9:2 } as const;

const SKHU_ROWS = [
  { key:"ga-free-major", department:"자유전공학부", group:"가", count:19, mathBonus:false, field:"general" },
  { key:"na-humanities-convergence", department:"인문융합콘텐츠학부", group:"나", count:8, mathBonus:false, field:"humanities" },
  { key:"na-media-content", department:"미디어콘텐츠융합학부", group:"나", count:11, mathBonus:false, field:"humanities" },
  { key:"na-future-convergence", department:"미래융합학부", group:"나", count:6, mathBonus:true, field:"natural" },
  { key:"da-business", department:"경영학부", group:"다", count:6, mathBonus:false, field:"business" },
  { key:"da-social-convergence", department:"사회융합학부", group:"다", count:11, mathBonus:false, field:"social" },
  { key:"da-software-convergence", department:"소프트웨어융합학부", group:"다", count:14, mathBonus:true, field:"natural" },
] as const;

export const skhuAdmissions2027: RegularAdmission[] = SKHU_ROWS.map((row) => ({
  id: `skhu-seoul-${row.key}`,
  universityId: "skhu-seoul",
  universityName: "성공회대학교",
  region: "서울",
  department: row.department,
  majorGroup: row.field === "natural" ? "자연·공학" : row.field === "business" ? "경영·경제" : row.field === "social" ? "인문·사회" : "인문·사회",
  group: row.group,
  recruitmentCount: row.count,
  scoreMetric: "백분위",
  subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
  koreanWeight: 16.7,
  mathWeight: 16.7,
  englishWeight: 33.3,
  inquiryWeight: 33.3,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  calculationMode: "normalized-standard-sum",
  subjectMaximumScores: { korean:100, math:100, inquiry:100 },
  languageMathBestSubjectOnly: true,
  mathScoreBonusRate: row.mathBonus ? 0.10 : undefined,
  finalScoreMultiplier: 500,
  finalScoreCap: 500,
  gradeAdjustmentsAfterFinalMultiplier: true,
  englishGradeTable: SKHU_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: SKHU_HISTORY,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:5, 5:5, 6:7.5, 7:7.5, 8:10, 9:10 },
  schoolViolenceUseMostSevereOnly: true,
  schoolViolenceMultipleActionHandlingRequired: true,
  schoolViolencePenaltyNote: "2027 정시 전 전형: 1~3호 감점 없음, 4~5호 500점 만점의 1%인 5점, 6~7호 1.5%인 7.5점, 8~9호 2%인 10점 감점. 복수 조치 시 최대 호 기준 1건만 반영(공식 모집요강 p.12).",
  calculationVerified: true,
  benchmarkComparable: false,
  sourceUrl: SKHU_SOURCE,
  verifiedAt: "2026-12-08",
  note: row.mathBonus
    ? "2027 정시 일반전형 수능 100%. 영어 33.3% + 국어·수학 중 백분위 고득점 1개 영역 33.4%(수학 선택 시 수학 백분위 10% 가산, 영역 반영 상한 33.4%) + 탐구 1과목 33.3%, 한국사 등급별 가산점. 학교폭력 조치사항은 500점 만점 기준 호수별 감점 및 복수 조치 시 최대 호 1건만 반영. 지원자별 최종 판정에는 학교폭력 해당 여부 입력 필요."
    : "2027 정시 일반전형 수능 100%. 영어 33.3% + 국어·수학 중 백분위 고득점 1개 영역 33.4% + 탐구 1과목 33.3%, 한국사 등급별 가산점. 학교폭력 조치사항은 500점 만점 기준 호수별 감점 및 복수 조치 시 최대 호 1건만 반영. 지원자별 최종 판정에는 학교폭력 해당 여부 입력 필요.",
}));

if (skhuAdmissions2027.length !== 7 ||
    skhuAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 75 ||
    skhuAdmissions2027.filter((row) => row.group === "가").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 19 ||
    skhuAdmissions2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 25 ||
    skhuAdmissions2027.filter((row) => row.group === "다").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 31) {
  throw new Error("성공회대 2027 정시 일반전형 모집단위·인원 검증 실패");
}
