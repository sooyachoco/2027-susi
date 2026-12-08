import type { RegularAdmission } from "./types";

const KNSU_SOURCE = "https://election.knsu.ac.kr/cms/etcResourceDown.do?key=%24cms%24NIOQygqgTADFDsArArgOwOYGcCWA6ADgCYBmQA&site=%24cms%24JYBwzsQ";
const KNSU_ENGLISH = { 1:100, 2:95, 3:90, 4:85, 5:80, 6:75, 7:70, 8:65, 9:60 } as const;
const KNSU_HISTORY = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 } as const;
const KNSU_VIOLENCE_PENALTY = { 1:5, 2:5, 3:10, 4:20 } as const;
const KNSU_VIOLENCE_DISQUALIFICATION = [5,6,7,8,9] as const;
const KNSU_ROWS = [
  { key:"general-social-physical", department:"사회체육학과", count:55, csat:65, record:10, practical:25, interview:0, field:"sports" },
  { key:"general-sports-youth", department:"스포츠청소년지도학과", count:14, csat:65, record:20, practical:15, interview:0, field:"sports" },
  { key:"general-special-physical-education", department:"특수체육교육과", count:10, csat:65, record:0, practical:25, interview:10, field:"education" },
  { key:"general-sports-industry", department:"스포츠산업학과", count:20, csat:55, record:25, practical:20, interview:0, field:"sports" },
  { key:"general-exercise-health", department:"운동건강관리학과", count:24, csat:70, record:10, practical:20, interview:0, field:"health" },
  { key:"general-senior-sports-welfare", department:"노인체육복지학과", count:19, csat:60, record:20, practical:20, interview:0, field:"health" },
  { key:"general-taekwondo", department:"태권도학과", count:10, csat:50, record:20, practical:30, interview:0, field:"sports" },
  { key:"csat-sports-youth", department:"스포츠청소년지도학과(수능성적우수자)", count:11, csat:100, record:0, practical:0, interview:0, field:"sports" },
  { key:"csat-senior-sports-welfare", department:"노인체육복지학과(수능성적우수자)", count:3, csat:100, record:0, practical:0, interview:0, field:"health" },
] as const;

const KNSU_GENERAL_COUNT = KNSU_ROWS.filter((row) => row.csat !== 100).reduce((sum, row) => sum + row.count, 0);
const KNSU_CSAT_COUNT = KNSU_ROWS.filter((row) => row.csat === 100).reduce((sum, row) => sum + row.count, 0);
if (KNSU_ROWS.length !== 9 || KNSU_GENERAL_COUNT !== 152 || KNSU_CSAT_COUNT !== 14
  || KNSU_ROWS.reduce((sum, row) => sum + row.count, 0) !== 166) {
  throw new Error("한국체육대학교 2027 정시 모집인원 검증 실패");
}

export const knsuAdmissions2027: RegularAdmission[] = KNSU_ROWS.map((row) => ({
  id: `knsu-seoul-${row.key}`,
  universityId: "knsu-seoul",
  universityName: "한국체육대학교",
  region: "서울",
  department: row.department,
  majorGroup: row.field === "education" ? "사범·교육" : row.field === "health" ? "의약·보건" : "예체능·체육",
  group: "가",
  recruitmentCount: row.count,
  scoreMetric: "표준점수",
  subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"표준점수" },
  koreanWeight: 35,
  mathWeight: 35,
  englishWeight: 35,
  inquiryWeight: 30,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  topAreaWeights: { areas:["korean","math","english"], count:2, weight:35 },
  calculationMode: "normalized-standard-sum",
  finalScoreMultiplier: row.csat * 10,
  englishGradeTable: KNSU_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: KNSU_HISTORY,
  studentRecordWeight: row.record,
  practicalEvaluationRequired: row.practical > 0,
  practicalEvaluationNote: row.practical > 0 ? `전형 총점 1,000점 중 실기 ${row.practical}% 반영. 실기점수 입력 전 최종점수 판정 보류.` : undefined,
  interviewEvaluationRequired: row.interview > 0,
  interviewEvaluationNote: row.interview > 0 ? "특수체육교육과 면접 100점(10%) 반영. 면접점수 입력 전 최종점수 판정 보류." : undefined,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: KNSU_VIOLENCE_PENALTY,
  schoolViolenceDisqualificationLevels: [...KNSU_VIOLENCE_DISQUALIFICATION],
  schoolViolenceMultipleActionHandlingRequired: true,
  schoolViolencePenaltyNote: "학교폭력 1~2호 5점, 3호 10점, 4호 20점 감점, 5~9호 부적격. 복수 조치 처리기준 모집요강 미기재로 복수 입력 시 판정 보류.",
  calculationVerified: row.csat === 100,
  benchmarkComparable: false,
  sourceUrl: KNSU_SOURCE,
  verifiedAt: "2026-12-08",
  note: row.csat === 100
    ? "가군 수능성적우수자전형. 수능 100% 반영으로 수능 환산 최대 1,000점. 복수 학교폭력 조치가 입력되면 대학 기준 미확인으로 판정 보류."
    : `가군 일반학생전형. 수능 ${row.csat}% 반영분만 최대 ${row.csat * 10}점으로 계산. 학생부 ${row.record}% + 실기 ${row.practical}% + 면접 ${row.interview}% 점수는 미입력 상태이므로 총점·합격판정 보류.`,
}));

// 공식 2027 정시모집요강 p.8~9, 30, 38 대조: 모집인원·전형요소·일반/수능우수자·수능산식·학교폭력.
const GANGSEO_SOURCE = "https://entrance.gangseo.ac.kr/template/2027jungsi.pdf";
const GANGSEO_ENGLISH = { 1:9, 2:8, 3:7, 4:6, 5:5, 6:4, 7:3, 8:2, 9:1 } as const;
const GANGSEO_HISTORY = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 } as const;
const GANGSEO_VIOLENCE = { 1:0, 2:0, 3:0, 4:100, 5:100, 6:200, 7:200, 8:300, 9:400 } as const;
const GANGSEO_ROWS = [
  { key:"business", department:"경영학과", group:"다", count:3, field:"humanities" },
  { key:"social-welfare", department:"사회복지학과", group:"다", count:3, field:"humanities" },
  { key:"counseling-psychology", department:"상담심리학과", group:"다", count:4, field:"humanities" },
  { key:"free-major-conditional", department:"자유전공학부(결원 발생 시)", group:"다", count:0, field:"humanities", conditional:true },
  { key:"food-nutrition", department:"식품영양학과", group:"다", count:4, field:"natural" },
  { key:"nursing", department:"간호학과", group:"다", count:6, field:"nursing" },
  { key:"applied-music", department:"실용음악학과", group:"다", count:5, field:"practical" },
] as const;

export const gangseoAdmissions2027: RegularAdmission[] = GANGSEO_ROWS.map((row) => {
  const nursing = row.field === "nursing";
  const practical = row.field === "practical";
  const humanities = row.field === "humanities";
  const conditional = "conditional" in row && row.conditional === true;
  return {
    id: `gangseo-seoul-${row.key}`,
    universityId: "gangseo-seoul",
    universityName: "강서대학교",
    region: "서울",
    department: row.department,
    majorGroup: practical ? "예체능·음악" : nursing ? "의약·보건" : humanities ? "인문·사회" : "자연·공학",
    group: row.group,
    recruitmentCount: row.count,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    koreanWeight: practical ? 0 : nursing ? 30 : 40,
    mathWeight: practical ? 0 : nursing ? 40 : 30,
    englishWeight: 0,
    inquiryWeight: practical ? 0 : 30,
    inquirySubjects: 1,
    inquiryAggregation: "best",
    calculationMode: "normalized-standard-sum",
    finalScoreMultiplier: nursing ? 800 : 1000,
    englishGradeTable: GANGSEO_ENGLISH,
    englishMaximumScore: 9,
    englishBonusRequired: !practical,
    koreanHistoryRequired: !practical,
    koreanHistoryGradePoints: practical ? undefined : GANGSEO_HISTORY,
    studentRecordWeight: practical ? 20 : 0,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practical ? "실용음악학과 다군 실기 80% + 학생부 교과 20%. 실기·학생부 점수 입력 전 최종 판정 보류." : undefined,
    interviewEvaluationRequired: nursing,
    interviewEvaluationNote: nursing ? "간호학과 수능 80%(800점) + 면접 20%(200점). 면접점수 입력 전 최종 판정 보류." : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: GANGSEO_VIOLENCE,
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027학년도 강서대 공식 정시모집요강 p.29의 100점 만점 감점표를 앱의 1,000점 환산총점에 맞춰 10배 적용: 1~3호 감점 없음, 4~5호 100점, 6~7호 200점, 8호 300점, 9호 400점. 복수 조치사항 처리 방식은 자료에 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: !practical,
    benchmarkComparable: false,
    sourceUrl: GANGSEO_SOURCE,
    verifiedAt: "2026-12-03",
    note: practical
      ? "다군 실용음악학과 정시 실기·실적 일반학생 5명. 수능 미반영, 실기 80% + 학생부 20%."
      : nursing
        ? "다군 간호학과 수능 80%(800점) + 면접 20%(200점). 영어 등급 가산점은 수능 반영분에 80% 비율로 적용하며 면접점수 입력 전 최종 판정 보류."
        : conditional
          ? "다군 자유전공학부. 2027 정시 모집요강의 △표에 따라 결원 발생 시에만 모집하며 확정 인원 미공개로 현재 모집인원 0명 처리."
          : `다군 수능위주 일반학생. ${humanities ? "국어40·수학30·탐구30" : "국어30·수학40·탐구30"} + 영어 등급별 가산점(1~9점)을 공식 산식대로 반영. 복수 학교폭력 조치 입력 시 처리 기준 미확인으로 판정 보류.`,
  };
});
