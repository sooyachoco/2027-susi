import type { RegularAdmission } from "./types";

const SUWON_SOURCE = "https://ipsi.suwon.ac.kr/upload_data/guide/1794802767_9508.pdf";
const SUWON_ENGLISH = { 1: 100, 2: 97, 3: 94, 4: 91, 5: 88, 6: 81, 7: 71, 8: 56, 9: 41 } as const;
const SUWON_HISTORY = { 1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 2, 7: 2, 8: 2, 9: 2 } as const;
const SUWON_SCHOOL_VIOLENCE_NOTE = "학교폭력 조치사항: 1~3호 감점 없음, 4~5호 10점, 6~7호 20점, 8~9호 100점 감점. 지원자별 조치사항 입력 및 감점 적용은 아직 미지원이므로 최종 합격판정 보류.";

type SuwonRow = readonly [string, string, string, "수능일반전형1" | "수능일반전형2", number, "natural" | "humanities" | "autonomous"];
const SUWON_ROWS: readonly SuwonRow[] = [
  ["general1-food-nutrition","식품영양학과","생활과학","수능일반전형1",7,"natural"],
  ["general1-bio-engineering","바이오공학과","자연·공학","수능일반전형1",10,"natural"],
  ["general1-mechanical-engineering","기계공학부","자연·공학","수능일반전형1",14,"natural"],
  ["general1-ai-data-science","AI데이터과학부","자연·공학","수능일반전형1",15,"natural"],
  ["general1-semiconductor","반도체공학과","자연·공학","수능일반전형1",10,"natural"],
  ["general1-chemical-materials","화학공학·신소재공학부","자연·공학","수능일반전형1",15,"natural"],
  ["general1-nursing","간호학과","보건","수능일반전형1",35,"natural"],
  ["general1-business-engineering","경영공학대학","경영·경제","수능일반전형1",45,"humanities"],
  ["general1-child-family-welfare","아동가족복지학과","인문·사회","수능일반전형1",7,"natural"],
  ["general1-construction-environment-energy","건설환경에너지공학부","자연·공학","수능일반전형1",19,"natural"],
  ["general1-electrical-electronics","전기전자공학부","자연·공학","수능일반전형1",37,"natural"],
  ["general1-computer-engineering","컴퓨터공학부","자연·공학","수능일반전형1",15,"natural"],
  ["general1-clothing","의류학과","생활과학","수능일반전형1",7,"natural"],
  ["general1-digital-contents","디지털콘텐츠","콘텐츠","수능일반전형1",10,"humanities"],
  ["general1-humanities-social","인문사회융합대학","인문·사회","수능일반전형1",40,"humanities"],
  ["general1-intelligent-security","지능형보안학부","자연·공학","수능일반전형1",11,"natural"],
  ["general1-architecture","건축학과","자연·공학","수능일반전형1",9,"natural"],
  ["general1-urban-real-estate","도시부동산학과","자연·공학","수능일반전형1",7,"natural"],
  ["general1-fire-disaster","소방재난공학과","자연·공학","수능일반전형1",5,"natural"],
  ["general1-global-free-major","글로벌자유전공학부","자율전공","수능일반전형1",1,"humanities"],
  ["general2-free-major","자유전공학부","자율전공","수능일반전형2",75,"autonomous"],
  ["general2-humanities-social","인문사회융합대학","인문·사회","수능일반전형2",27,"humanities"],
  ["general2-business-engineering","경영공학대학","경영·경제","수능일반전형2",27,"humanities"],
  ["general2-bio-engineering","바이오공학과","자연·공학","수능일반전형2",5,"natural"],
  ["general2-construction-environment-energy","건설환경에너지공학부","자연·공학","수능일반전형2",12,"natural"],
  ["general2-architecture","건축학과","자연·공학","수능일반전형2",5,"natural"],
  ["general2-urban-real-estate","도시부동산학과","자연·공학","수능일반전형2",3,"natural"],
  ["general2-mechanical-engineering","기계공학부","자연·공학","수능일반전형2",7,"natural"],
  ["general2-semiconductor","반도체공학과","자연·공학","수능일반전형2",5,"natural"],
  ["general2-electrical-electronics","전기전자공학부","자연·공학","수능일반전형2",11,"natural"],
  ["general2-chemical-materials","화학공학·신소재공학부","자연·공학","수능일반전형2",10,"natural"],
  ["general2-fire-disaster","소방재난공학과","자연·공학","수능일반전형2",3,"natural"],
  ["general2-ai-data-science","AI데이터과학부","자연·공학","수능일반전형2",10,"natural"],
  ["general2-computer-engineering","컴퓨터공학부","자연·공학","수능일반전형2",10,"natural"],
  ["general2-intelligent-security","지능형보안학부","자연·공학","수능일반전형2",5,"natural"],
  ["general2-child-family-welfare","아동가족복지학과","인문·사회","수능일반전형2",4,"natural"],
  ["general2-clothing","의류학과","생활과학","수능일반전형2",3,"natural"],
  ["general2-food-nutrition","식품영양학과","생활과학","수능일반전형2",4,"natural"],
  ["general2-digital-contents","디지털콘텐츠","콘텐츠","수능일반전형2",5,"humanities"],
];

const SUWON_BASE = {
  universityId: "suwon",
  universityName: "수원대학교",
  region: "경기",
  scoreMetric: "백분위" as const,
  subjectMetrics: { korean: "백분위" as const, math: "백분위" as const, inquiry: "백분위" as const },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 0,
  mathWeight: 0,
  englishWeight: 0,
  inquiryWeight: 0,
  inquirySubjects: 1 as const,
  inquiryAggregation: "best" as const,
  calculationMode: "normalized-standard-sum" as const,
  finalScoreMultiplier: 1000,
  englishGradeTable: SUWON_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: SUWON_HISTORY,
  gradeAdjustmentsAfterFinalMultiplier: true,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyNote: SUWON_SCHOOL_VIOLENCE_NOTE,
  calculationVerified: false,
  sourceUrl: SUWON_SOURCE,
  verifiedAt: "2026-12-01",
};

export const suwonAdmissions2027: RegularAdmission[] = SUWON_ROWS.map(([key, department, majorGroup, admissionType, recruitmentCount, field]) => {
  const general1 = admissionType === "수능일반전형1";
  const humanities = field === "humanities";
  const naturalOrAutonomous = field === "natural" || field === "autonomous";
  const fixedAreaRankedWeights = general1
    ? humanities
      ? { fixedAreas: [{ area: "korean" as const, weight: 30 }], rankedAreas: ["math", "english", "inquiry"] as const, rankedWeights: [30, 25, 15] }
      : { fixedAreas: [{ area: "math" as const, weight: 30 }], rankedAreas: ["korean", "english", "inquiry"] as const, rankedWeights: [30, 25, 15] }
    : undefined;
  return {
    ...SUWON_BASE,
    id: `suwon-${key}`,
    department,
    majorGroup,
    group: "나" as const,
    recruitmentCount,
    fixedAreaRankedWeights,
    rankedAreaWeights: general1 ? undefined : [45, 35, 20],
    mathChoiceBonusRequired: naturalOrAutonomous,
    mathChoiceBonusRate: naturalOrAutonomous ? { 미적분: 0.1, 기하: 0.1, 확률과통계: 0 } : undefined,
    note: general1
      ? humanities
        ? `수능일반전형1 인문계열: 국어 30% 고정, 수학·영어·탐구(상위1) 성적순 30·25·15%. 영어 등급환산 및 한국사 가산점 반영.`
        : `수능일반전형1 자연계열: 수학 30% 고정, 국어·영어·탐구(상위1) 성적순 30·25·15%. 미적분·기하 선택 시 수학 백분위 10% 가산.`
      : `수능일반전형2: 국어·수학·영어·탐구(상위1) 중 상위 3개 영역을 45·35·20% 반영. 자연계열 및 자유전공은 수학 미적분·기하 선택 시 수학영역 반영에 10% 가산. ${SUWON_SCHOOL_VIOLENCE_NOTE}`,
  };
});
