import type { RegularAdmission } from "./types";

const EULJI_SOURCE = "https://admission.eulji.ac.kr/";
const EULJI_ENGLISH = { 1: 100, 2: 95, 3: 90, 4: 80, 5: 70, 6: 60, 7: 50, 8: 30, 9: 10 } as const;
const EULJI_HISTORY = { 1: 5, 2: 5, 3: 5, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 0 } as const;
const EULJI_SCHOOL_VIOLENCE_NOTE = "수능위주 총점 1,000점 기준: 1~3호 감점 없음, 4~5호 20점 감점, 6~7호 50점 감점, 8호 100점 감점, 9호 부적격. 지원자별 조치사항 입력·감점 적용은 미지원.";

type EuljiRow = readonly [string, string, string, "가" | "나" | "다", "일반전형Ⅰ" | "일반전형Ⅱ", number, "natural" | "humanities" | "autonomous"];
const EULJI_ROWS: readonly EuljiRow[] = [
  ["g1-nursing-seongnam","간호학과","의약·보건","가","일반전형Ⅰ",17,"natural"],
  ["g1-clinical-pathology-seongnam","임상병리학과","의약·보건","가","일반전형Ⅰ",14,"natural"],
  ["g1-natural-science-seongnam","자연계열학부(식품영양·식품생명공학·안전공학·화장품과학·의료공학)","자연·공학","가","일반전형Ⅰ",20,"natural"],
  ["g1-clinical-pathology-uijeongbu","임상병리학과(의정부)","의약·보건","나","일반전형Ⅰ",7,"natural"],
  ["g1-nursing-uijeongbu","간호학과(의정부)","의약·보건","나","일반전형Ⅰ",19,"natural"],
  ["g1-optometry","안경광학과","의약·보건","나","일반전형Ⅰ",8,"natural"],
  ["g1-emergency-rescue","응급구조학과","의약·보건","나","일반전형Ⅰ",9,"natural"],
  ["g1-radiology","방사선학과","의약·보건","나","일반전형Ⅰ",14,"natural"],
  ["g1-dental-hygiene","치위생학과","의약·보건","나","일반전형Ⅰ",5,"natural"],
  ["g1-physical-therapy","물리치료학과","의약·보건","나","일반전형Ⅰ",14,"natural"],
  ["g1-medical-management","의료경영학과","경영·보건","나","일반전형Ⅰ",5,"humanities"],
  ["g1-advanced-ai","첨단학부(빅데이터인공지능전공)","자연·공학","나","일반전형Ⅰ",5,"natural"],
  ["g1-humanities-social","인문사회계열학부(레저산업·뷰티아트·시각디자인·사회복지·아동청소년상담·중독상담·장례산업)","인문·사회","다","일반전형Ⅰ",10,"humanities"],
  ["g2-nursing-seongnam","간호학과","의약·보건","가","일반전형Ⅱ",17,"natural"],
  ["g2-clinical-pathology-seongnam","임상병리학과","의약·보건","가","일반전형Ⅱ",15,"natural"],
  ["g2-natural-science-seongnam","자연계열학부(식품영양·식품생명공학·안전공학·화장품과학·의료공학)","자연·공학","가","일반전형Ⅱ",20,"natural"],
  ["g2-clinical-pathology-uijeongbu","임상병리학과(의정부)","의약·보건","나","일반전형Ⅱ",7,"natural"],
  ["g2-nursing-uijeongbu","간호학과(의정부)","의약·보건","나","일반전형Ⅱ",19,"natural"],
  ["g2-optometry","안경광학과","의약·보건","나","일반전형Ⅱ",8,"natural"],
  ["g2-emergency-rescue","응급구조학과","의약·보건","나","일반전형Ⅱ",9,"natural"],
  ["g2-radiology","방사선학과","의약·보건","나","일반전형Ⅱ",14,"natural"],
  ["g2-dental-hygiene","치위생학과","의약·보건","나","일반전형Ⅱ",5,"natural"],
  ["g2-physical-therapy","물리치료학과","의약·보건","나","일반전형Ⅱ",14,"natural"],
  ["g2-medical-management","의료경영학과","경영·보건","나","일반전형Ⅱ",5,"humanities"],
  ["g2-free-major-uijeongbu","자유전공학부(의정부)","자율전공","나","일반전형Ⅱ",20,"autonomous"],
  ["g2-advanced-ai","첨단학부(빅데이터인공지능전공)","자연·공학","나","일반전형Ⅱ",5,"natural"],
  ["g2-humanities-social","인문사회계열학부(레저산업·뷰티아트·시각디자인·사회복지·아동청소년상담·중독상담·장례산업)","인문·사회","다","일반전형Ⅱ",15,"humanities"],
];

const EULJI_BASE = {
  universityId: "eulji",
  universityName: "을지대학교",
  region: "경기",
  scoreMetric: "백분위" as const,
  subjectMetrics: { korean: "백분위" as const, math: "백분위" as const, inquiry: "백분위" as const },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 0,
  mathWeight: 0,
  englishWeight: 0,
  inquiryWeight: 0,
  inquirySubjects: 2 as const,
  inquiryAggregation: "mean" as const,
  calculationMode: "normalized-standard-sum" as const,
  englishGradeTable: EULJI_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: EULJI_HISTORY,
  gradeAdjustmentsAfterFinalMultiplier: true,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyNote: EULJI_SCHOOL_VIOLENCE_NOTE,
  calculationVerified: false,
  sourceUrl: EULJI_SOURCE,
  verifiedAt: "2026-12-01",
};

export const euljiAdmissions2027: RegularAdmission[] = EULJI_ROWS.map(([key, department, majorGroup, group, admissionType, recruitmentCount, field]) => {
  const general1 = admissionType === "일반전형Ⅰ";
  const humanities = field === "humanities";
  const fixedAreaRankedWeights = general1
    ? humanities
      ? {
          fixedAreas: [{ area: "english" as const, weight: 40 }, { area: "korean" as const, weight: 30 }],
          rankedAreas: ["math", "inquiry"] as const,
          rankedWeights: [30],
        }
      : {
          fixedAreas: [{ area: "math" as const, weight: 40 }, { area: "english" as const, weight: 30 }],
          rankedAreas: ["korean", "inquiry"] as const,
          rankedWeights: [30],
        }
    : undefined;
  return {
    ...EULJI_BASE,
    id: `eulji-${key}`,
    department,
    majorGroup,
    group,
    recruitmentCount,
    fixedAreaRankedWeights,
    rankedAreaWeights: general1 ? undefined : [50, 50],
    finalScoreMultiplier: general1 ? 8.1 : 1000,
    fixedBaseScore: general1 ? 90 : 0,
    studentRecordWeight: general1 ? 10 : 0,
    curriculumEvaluationRequired: general1,
    inquiryTypeBonusRequired: general1 && !humanities,
    scienceInquiryBonusRatesByCount: general1 && !humanities ? { oneScience: 0.03, twoScience: 0.05 } : undefined,
    note: general1
      ? humanities
        ? "일반전형Ⅰ 인문사회계열: 영어 40%·국어 30% 고정, 수학·탐구(2과목 평균) 중 상위 1개 30% 반영. 수능 900점+학생부 교과 100점 구조."
        : "일반전형Ⅰ 자연·보건계열: 수학 40%·영어 30% 고정, 국어·탐구(2과목 평균) 중 상위 1개 30% 반영. 과탐 1과목 3%·2과목 5% 가산은 응시 과탐 과목 수에 따라 과탐 과목별로 적용."
      : "일반전형Ⅱ: 국어·수학·영어·탐구 중 상위 2개 영역을 각 50% 반영. 학교폭력 조치별 감점 미적용으로 최종 판정 보류.",
  };
});
