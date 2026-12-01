import type { RegularAdmission } from "./types";

const SUNGSHIN_SOURCE = "https://ipsi.sungshin.ac.kr/bbs/fileview.php?bbsid=guideline&file_seq=2989";
const SUNGSHIN_ROWS = [
  // 가군 일반학생: 정원내 모집단위별 확정 인원
  ["ga-free-major", "창의융합학부(자유전공)", "자율전공", "가", 184, "free"],
  ["ga-media-acting", "미디어영상연기학과", "예체능·공연", "가", 7, "top3-30"],
  ["ga-modern-music", "현대실용음악학과", "예체능·음악", "가", 9, "top3-55"],
  ["ga-math-fintech", "수리통계데이터사이언스학부(수학/핀테크전공)", "자연·공학", "가", 8, "stem"],
  ["ga-statistics-bigdata", "수리통계데이터사이언스학부(통계학/빅데이터사이언스전공)", "자연·공학", "가", 8, "stem"],
  ["ga-chem-energy", "화학·에너지융합학부(화학/스마트에너지전공)", "자연·공학", "가", 5, "stem"],
  ["ga-biohealth", "바이오헬스융합학부(바이오헬스서비스/식품영양학전공)", "자연·공학", "가", 7, "stem"],
  ["ga-bio-pharma", "바이오신약의과학부(생명공학/바이오신약/글로벌의과학전공)", "자연·공학", "가", 16, "stem"],
  ["ga-ai-convergence", "AI융합학과", "자연·공학", "가", 15, "ai"],
  ["ga-ai-semiconductor", "융합AI반도체공학과", "자연·공학", "가", 8, "ai"],
  ["ga-nursing-humanities", "간호학과(인문)", "의약·보건", "가", 11, "nursing-human"],
  ["ga-nursing-natural", "간호학과(자연)", "의약·보건", "가", 14, "nursing-natural"],
  ["ga-sports-leisure", "스포츠과학부(스포츠레저전공)", "예체능·체육", "가", 25, "top3-60"],
  ["ga-sports-rehab", "스포츠과학부(운동재활전공)", "예체능·체육", "가", 25, "top3-60"],
  ["ga-education", "교육학과", "교육", "가", 6, "education"],
  ["ga-social-education", "사회교육과", "교육", "가", 6, "education"],
  ["ga-ethics-education", "윤리교육과", "교육", "가", 6, "education"],
  ["ga-classical-chinese-education", "한문교육과", "교육", "가", 6, "education"],
  ["ga-early-childhood-education", "유아교육과", "교육", "가", 7, "education"],
  ["ga-oriental-painting", "동양화과", "예체능·미술", "가", 7, "top3-40"],
  ["ga-western-painting", "서양화과", "예체능·미술", "가", 10, "top3-40"],
  ["ga-sculpture", "조소과", "예체능·미술", "가", 7, "top3-40"],
  ["ga-vocal-music", "성악과", "예체능·음악", "가", 8, "top3-30"],
  ["ga-composition", "작곡과", "예체능·음악", "가", 6, "top3-55"],
  // 나군 일반학생
  ["na-advanced-free-major", "창의융합학부(첨단분야전공)", "자율전공", "나", 71, "advanced-free"],
  ["na-korean-language", "국어국문학과", "인문·어문", "나", 5, "humanities"],
  ["na-english-language", "영어영문학과", "인문·어문", "나", 8, "humanities"],
  ["na-german-culture", "독일어문·문화학과", "인문·어문", "나", 4, "humanities"],
  ["na-french-culture", "프랑스어문·문화학과", "인문·어문", "나", 4, "humanities"],
  ["na-japanese-culture", "일본어문·문화학과", "인문·어문", "나", 6, "humanities"],
  ["na-chinese-culture", "중국어문·문화학과", "인문·어문", "나", 6, "humanities"],
  ["na-history", "사학과", "인문·어문", "나", 4, "humanities"],
  ["na-culture-art-management", "문화예술경영학과", "인문·어문", "나", 4, "humanities"],
  ["na-politics", "정치외교학과", "사회·법", "나", 5, "social"],
  ["na-psychology", "심리학과", "사회·법", "나", 6, "social"],
  ["na-geography", "지리학과", "사회·법", "나", 4, "social"],
  ["na-economics", "경제학과", "경영·경제", "나", 8, "social"],
  ["na-media-communication", "미디어커뮤니케이션학과", "사회·법", "나", 6, "social"],
  ["na-business", "경영학과", "경영·경제", "나", 17, "social"],
  ["na-social-welfare", "사회복지학과", "사회·법", "나", 6, "social"],
  ["na-law", "법학부", "사회·법", "나", 15, "social"],
  ["na-clean-materials", "청정신소재공학과", "자연·공학", "나", 8, "engineering"],
  ["na-bio-food", "바이오식품공학과", "자연·공학", "나", 4, "engineering"],
  ["na-computer", "컴퓨터공학과", "자연·공학", "나", 8, "engineering"],
  ["na-convergence-security", "융합보안공학과", "자연·공학", "나", 12, "engineering"],
  ["na-service-design", "서비스디자인공학과", "자연·공학", "나", 8, "engineering"],
  ["na-clothing-industry", "의류산업학과", "사회·법", "나", 7, "social"],
  ["na-consumer-industry", "소비자산업학과", "사회·법", "나", 6, "social"],
  ["na-craft", "공예과", "예체능·미술", "나", 20, "top3-55"],
  ["na-instrumental-music", "기악과", "예체능·음악", "나", 22, "top3-30"],
  // 다군 일반학생
  ["da-design", "디자인과", "예체능·디자인", "다", 36, "top3-55"],
] as const;

const TOTALS = SUNGSHIN_ROWS.reduce(
  (result, row) => {
    result[row[3]] += row[4];
    result.total += row[4];
    return result;
  },
  { 가: 0, 나: 0, 다: 0, total: 0 },
);
if (
  SUNGSHIN_ROWS.length !== 51 ||
  TOTALS.가 !== 411 ||
  TOTALS.나 !== 274 ||
  TOTALS.다 !== 36 ||
  TOTALS.total !== 721
) {
  throw new Error("성신여대 2027 정시 일반학생 모집단위·군별 모집인원 검증 실패");
}

const ENGLISH = { 1: 100, 2: 97, 3: 94, 4: 85, 5: 60, 6: 40, 7: 25, 8: 10, 9: 0 } as const;
const HISTORY = { 1: 2, 2: 1.5, 3: 1, 4: 0.5, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 } as const;
const TOP_AREAS = ["korean", "math", "english", "inquiry"] as const;


export const sungshinAdmissions2027: RegularAdmission[] = SUNGSHIN_ROWS.map((row) => {
  const [key, department, majorGroup, group, recruitmentCount, formula] = row;
  const top3 = formula.startsWith("top3-");
  const practicalPercent = top3 ? Number(formula.slice("top3-".length)) : 0;
  const weights = {
    free: [30, 30, 20, 20],
    stem: [20, 30, 20, 30],
    "advanced-free": [20, 30, 20, 30],
    ai: [10, 35, 30, 25],
    "nursing-human": [20, 30, 20, 30],
    "nursing-natural": [20, 30, 20, 30],
    education: [30, 20, 20, 30],
    humanities: [30, 20, 30, 20],
    social: [30, 25, 20, 25],
    engineering: [20, 30, 20, 30],
  } as const;
  const selectedWeights = top3 ? [0, 0, 0, 0] : weights[formula as keyof typeof weights];
  const practicalEvaluationNote = practicalPercent > 0
    ? `수능 ${practicalPercent}% 반영(총점 ${practicalPercent === 60 ? 300 : practicalPercent === 55 ? 275 : practicalPercent === 40 ? 200 : practicalPercent === 30 ? 150 : 0}점) + 실기 ${100 - practicalPercent}% 반영. 실기 점수 입력 전 최종 합격판정 보류.`
    : undefined;
  const nursingNote = formula === "nursing-human"
    ? "간호학과(인문)는 사회탐구 2과목 또는 사회·과학 각 1과목 응시 필수."
    : formula === "nursing-natural"
      ? "간호학과(자연)는 과학탐구 2과목 응시 필수."
      : undefined;
  const scienceBonus = formula === "stem" || formula === "ai" || formula === "engineering";
  const scienceBonusNote = scienceBonus ? "과학탐구 응시 시 과탐 최상위 1과목 백분위의 10%를 수능 환산 후 가산." : "";
  const top3Note = top3
    ? `국어·수학·영어·탐구 중 상위 3개 영역 각 1/3 반영, 수능 ${practicalPercent}% + 실기 ${100 - practicalPercent}%.`
    : `국어 ${selectedWeights[0]}%·수학 ${selectedWeights[1]}%·영어 ${selectedWeights[2]}%·탐구 ${selectedWeights[3]}% 반영.`;
  return {
    id: `sungshin-seoul-${key}`,
    universityId: "sungshin-seoul",
    universityName: "성신여자대학교",
    region: "서울",
    department,
    majorGroup,
    group,
    recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
    koreanWeight: selectedWeights[0],
    mathWeight: selectedWeights[1],
    englishWeight: selectedWeights[2],
    inquiryWeight: selectedWeights[3],
    inquirySubjects: 2,
    inquiryAggregation: "mean",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
    finalScoreMultiplier: top3 ? practicalPercent * 5 : 500,
    ...(top3 ? { topAreaWeights: { areas: [...TOP_AREAS], count: 3, weight: 100 / 3 } } : {}),
    englishGradeTable: ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: HISTORY,
    ...(scienceBonus ? { inquiryTopSubjectBonusRate: 0.1, inquiryTopSubjectBonusType: "과탐" as const } : {}),
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1: 3, 2: 6, 3: 9, 4: 12, 5: 15, 6: 20 },
    schoolViolencePenaltyNote: "일반학생전형 학교폭력 조치사항: 1호 3점, 2호 6점, 3호 9점, 4호 12점, 5호 15점, 6호 20점 감점, 7~9호 불합격. 7~9호는 엔진에서 결격 판정 기능이 별도 구현되지 않아 입력 시 판정 보류.",
    practicalEvaluationRequired: top3,
    practicalEvaluationNote,
    calculationVerified: !top3 && formula !== "nursing-human" && formula !== "nursing-natural",
    sourceUrl: SUNGSHIN_SOURCE,
    verifiedAt: "2026-12-02",
    note: [
      "2027학년도 정시 일반학생전형(정원내).",
      top3Note,
      scienceBonusNote,
      nursingNote ?? "",
      "영어 등급 환산: 100·97·94·85·60·40·25·10·0, 한국사 1~4등급 2·1.5·1·0.5점 가산.",
      top3 ? "실기 점수 미입력으로 최종 판정 보류." : "",
      nursingNote ? "간호학과의 사회·과학 탐구 과목 조합 제한은 자동 검증 미지원으로 판정 보류." : "",
      "학교폭력 7~9호 결격 처리 로직 미구현으로 해당 조치 입력 시 판정 보류.",
    ].filter(Boolean).join(" "),
  };
});
