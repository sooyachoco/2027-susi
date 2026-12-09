import type { RegularAdmission } from "./types";

const SNU_SOURCE = "https://admission.snu.ac.kr/webdata/admission/files/2027jungsi.pdf";
const SNU_ENGLISH = { 1: 0, 2: -0.5, 3: -2, 4: -4, 5: -6, 6: -8, 7: -10, 8: -12, 9: -14 } as const;
const SNU_HISTORY = { 1: 0, 2: 0, 3: 0, 4: -0.4, 5: -0.8, 6: -1.2, 7: -1.6, 8: -2, 9: -2.4 } as const;

// 서울대학교 2027 정시 최종 모집요강 p.12~13, p.20~22, p.26~31, p.75~76 공식 원문 재대조 (2026-12-09).
// 일반전형 68개 모집단위 1,221명. 과학탐구 조정점수는 수능 응시영역기준 유형 Ⅱ-1·Ⅱ-2 모집단위에만 적용: I+II 3점, II+II 5점.
// 일반 학과의 수능 산식·영어/한국사 감점·과탐 조정점수는 검증 완료. 모집단위별 최고·최저점 환산, 교과평가, 면접 결과가 필요하므로 최종 계산·판정은 보류하며, 단계별 실기 산식이 엔진에 미구현된 예체능·체육은 별도 미검증으로 둔다.
type SnuRow = {
  id: string;
  department: string;
  majorGroup: string;
  recruitmentCount: number;
  additionalEligibilityRequired: boolean;
  additionalEligibilityNote?: string | undefined;
  practicalEvaluationRequired?: boolean;
  interviewEvaluationRequired?: boolean;
  scienceCombinationAdjustmentRequired?: boolean;
};
const SNU_ROWS: SnuRow[] = [
  { id: "college-metropolitan", department: "학부대학 광역", majorGroup: "자율전공", recruitmentCount: 36, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "free-major", department: "자유전공학부", majorGroup: "자율전공", recruitmentCount: 49, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "humanities", department: "인문계열", majorGroup: "인문·어문", recruitmentCount: 68, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "history", department: "역사학부", majorGroup: "인문·어문", recruitmentCount: 10, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "political-science", department: "정치외교학부", majorGroup: "인문·사회", recruitmentCount: 16, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "economics", department: "경제학부", majorGroup: "경영·경제", recruitmentCount: 54, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "sociology", department: "사회학과", majorGroup: "인문·사회", recruitmentCount: 10, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "psychology", department: "심리학과", majorGroup: "인문·사회", recruitmentCount: 9, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "geography", department: "지리학과", majorGroup: "인문·사회", recruitmentCount: 8, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "media-information", department: "언론정보학과", majorGroup: "인문·사회", recruitmentCount: 7, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "mathematics", department: "수리과학부", majorGroup: "자연·공학", recruitmentCount: 9, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "statistics", department: "통계학과", majorGroup: "자연·공학", recruitmentCount: 7, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "physics", department: "물리학전공", majorGroup: "자연·공학", recruitmentCount: 12, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "astronomy", department: "천문학전공", majorGroup: "자연·공학", recruitmentCount: 5, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "chemistry", department: "화학부", majorGroup: "자연·공학", recruitmentCount: 13, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "life-science", department: "생명과학부", majorGroup: "자연·공학", recruitmentCount: 20, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "earth-environment", department: "지구환경과학부", majorGroup: "자연·공학", recruitmentCount: 9, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "nursing", department: "간호대학", majorGroup: "보건", recruitmentCount: 24, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "business", department: "경영대학", majorGroup: "경영·경제", recruitmentCount: 54, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "civil-environment-urban", department: "건설환경도시공학부", majorGroup: "자연·공학", recruitmentCount: 18, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "mechanical", department: "기계공학부", majorGroup: "자연·공학", recruitmentCount: 32, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "materials", department: "재료공학부", majorGroup: "자연·공학", recruitmentCount: 36, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "electrical-information", department: "전기·정보공학부", majorGroup: "자연·공학", recruitmentCount: 52, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "computer", department: "컴퓨터공학부", majorGroup: "자연·공학", recruitmentCount: 36, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "chemical-bio", department: "화학생물공학부", majorGroup: "자연·공학", recruitmentCount: 31, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "architecture", department: "건축학과", majorGroup: "자연·공학", recruitmentCount: 15, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "industrial", department: "산업공학과", majorGroup: "자연·공학", recruitmentCount: 16, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "energy-resources", department: "에너지자원공학과", majorGroup: "자연·공학", recruitmentCount: 4, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "nuclear", department: "원자핵공학과", majorGroup: "자연·공학", recruitmentCount: 6, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "naval", department: "조선해양공학과", majorGroup: "자연·공학", recruitmentCount: 16, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "aerospace", department: "항공우주공학과", majorGroup: "자연·공학", recruitmentCount: 12, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "agri-economics", department: "농경제사회학부", majorGroup: "경영·경제", recruitmentCount: 13, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "plant-production", department: "식물생산과학부", majorGroup: "자연·공학", recruitmentCount: 26, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "forest", department: "산림과학부", majorGroup: "자연·공학", recruitmentCount: 16, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "food-animal-bio", department: "식품·동물생명공학부", majorGroup: "자연·공학", recruitmentCount: 17, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "applied-bio-chemistry", department: "응용생물화학부", majorGroup: "자연·공학", recruitmentCount: 12, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "landscape-regional", department: "조경·지역시스템공학부", majorGroup: "자연·공학", recruitmentCount: 17, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "bio-systems-materials", department: "바이오시스템·소재학부", majorGroup: "자연·공학", recruitmentCount: 18, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "smart-systems", department: "스마트시스템과학과", majorGroup: "자연·공학", recruitmentCount: 10, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "korean-education", department: "국어교육과", majorGroup: "교육", recruitmentCount: 10, additionalEligibilityRequired: true, additionalEligibilityNote: "국어교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "english-education", department: "영어교육과", majorGroup: "교육", recruitmentCount: 8, additionalEligibilityRequired: true, additionalEligibilityNote: "영어교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "social-education", department: "사회교육과", majorGroup: "교육", recruitmentCount: 6, additionalEligibilityRequired: true, additionalEligibilityNote: "사회교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "history-education", department: "역사교육과", majorGroup: "교육", recruitmentCount: 6, additionalEligibilityRequired: true, additionalEligibilityNote: "역사교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "geography-education", department: "지리교육과", majorGroup: "교육", recruitmentCount: 6, additionalEligibilityRequired: true, additionalEligibilityNote: "지리교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "ethics-education", department: "윤리교육과", majorGroup: "교육", recruitmentCount: 5, additionalEligibilityRequired: true, additionalEligibilityNote: "윤리교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "math-education", department: "수학교육과", majorGroup: "교육", recruitmentCount: 10, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "수학교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "physics-education", department: "물리교육과", majorGroup: "교육", recruitmentCount: 10, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "물리교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "chemistry-education", department: "화학교육과", majorGroup: "교육", recruitmentCount: 7, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "화학교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "biology-education", department: "생물교육과", majorGroup: "교육", recruitmentCount: 8, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "생물교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "earth-science-education", department: "지구과학교육과", majorGroup: "교육", recruitmentCount: 8, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "지구과학교육과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "consumer-studies", department: "소비자학전공", majorGroup: "생활과학", recruitmentCount: 8, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "family-studies", department: "아동가족학전공", majorGroup: "생활과학", recruitmentCount: 7, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "food-nutrition", department: "식품영양학과", majorGroup: "생활과학", recruitmentCount: 12, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "clothing", department: "의류학과", majorGroup: "생활과학", recruitmentCount: 8, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "veterinary", department: "수의예과", majorGroup: "의약학", recruitmentCount: 15, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "수의예과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "pharmacy", department: "약학계열", majorGroup: "의약학", recruitmentCount: 10, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "medicine", department: "의학과", majorGroup: "의약학", recruitmentCount: 29, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "의학과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "advanced-convergence", department: "첨단융합학부", majorGroup: "자연·공학", recruitmentCount: 50, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: false, additionalEligibilityNote: undefined },
  { id: "dentistry", department: "치의학과", majorGroup: "의약학", recruitmentCount: 10, scienceCombinationAdjustmentRequired: true, additionalEligibilityRequired: true, additionalEligibilityNote: "치의학과는 1단계 합격자 대상 면접이 별도 실시되며, 미응시 시 선발되지 않음." },
  { id: "oriental-painting", department: "동양화과", majorGroup: "예체능·미술", recruitmentCount: 15, additionalEligibilityRequired: true, additionalEligibilityNote: "미술대학은 1단계 수능 100%로 5배수 선발. 2단계 1단계 성적 40점+실기평가 30점+면접 30점. 동양화과·서양화과는 포트폴리오 제출 안내 별도 확인.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "western-painting", department: "서양화과", majorGroup: "예체능·미술", recruitmentCount: 20, additionalEligibilityRequired: true, additionalEligibilityNote: "미술대학은 2단계 실기평가와 면접이 필수이며, 포트폴리오 제출 대상 여부를 공식 안내에서 확인해야 함.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "sculpture", department: "조소과", majorGroup: "예체능·미술", recruitmentCount: 19, additionalEligibilityRequired: true, additionalEligibilityNote: "미술대학은 2단계 실기평가와 면접이 필수이며, 포트폴리오 제출 대상 여부를 공식 안내에서 확인해야 함.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "craft", department: "공예과", majorGroup: "예체능·미술", recruitmentCount: 15, additionalEligibilityRequired: true, additionalEligibilityNote: "미술대학은 2단계 실기평가와 면접이 필수이며, 포트폴리오 제출 대상 여부를 공식 안내에서 확인해야 함.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "design", department: "디자인과", majorGroup: "예체능·미술", recruitmentCount: 21, additionalEligibilityRequired: true, additionalEligibilityNote: "미술대학은 2단계 실기평가와 면접이 필수이며, 포트폴리오 제출 대상 여부를 공식 안내에서 확인해야 함.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "physical-education", department: "체육교육과", majorGroup: "예체능·체육", recruitmentCount: 32, additionalEligibilityRequired: true, additionalEligibilityNote: "체육교육과는 1단계 수능 100%로 3배수 선발. 2단계 1단계 성적 80점+실기평가 20점. 교직적성·인성면접은 가산점 및 결격 여부 판단에 활용.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "vocal-music", department: "성악과", majorGroup: "예체능·음악", recruitmentCount: 25, additionalEligibilityRequired: true, additionalEligibilityNote: "성악과는 1단계 모집인원의 3배수 선발 후 2단계 실기평가 및 면접 실시.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "composition-music", department: "작곡과", majorGroup: "예체능·음악", recruitmentCount: 10, additionalEligibilityRequired: true, additionalEligibilityNote: "작곡과는 1단계 모집인원의 2배수 선발 후 2단계 실기평가 및 면접 실시. 작곡 전공은 2단계 면접에서 실기평가 내용과 포트폴리오를 참고.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
  { id: "musicology", department: "음악학과", majorGroup: "예체능·음악", recruitmentCount: 8, additionalEligibilityRequired: true, additionalEligibilityNote: "음악학과는 수능·실기평가·면접을 일괄합산하는 전형으로, 실기와 면접 점수 확인 전 최종 판정 보류.", practicalEvaluationRequired: true, interviewEvaluationRequired: true },
];

export const snuAdmissions2027: RegularAdmission[] = SNU_ROWS.map((row) => ({
  id: `snu-seoul-na-${row.id}`,
  universityId: "snu-seoul",
  universityName: "서울대학교",
  region: "서울",
  department: row.department,
  majorGroup: row.majorGroup,
  group: "나",
  recruitmentCount: row.recruitmentCount,
  scoreMetric: "표준점수",
  subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "표준점수" },
  koreanWeight: 100,
  mathWeight: ["oriental-painting", "western-painting", "sculpture", "craft", "design", "vocal-music", "composition-music", "musicology"].includes(row.id) ? 0 : 120,
  englishWeight: 0,
  inquiryWeight: ["oriental-painting", "western-painting", "sculpture", "craft", "design", "vocal-music", "composition-music", "musicology"].includes(row.id) ? 100 : 80,
  inquirySubjects: 2,
  inquiryAggregation: "sum",
  calculationMode: "weighted-sum-with-additive-bonuses",
  subjectScoreMultiplier: 1,
  finalScoreMultiplier: 1,
  studentRecordWeight: row.practicalEvaluationRequired ? 0 : 20,
  curriculumEvaluationRequired: !row.practicalEvaluationRequired,
  cohortNormalizationRequired: true,
  scienceCombinationAdjustmentRequired: row.scienceCombinationAdjustmentRequired ?? false,
  scienceCombinationBonusPoints: row.scienceCombinationAdjustmentRequired ? { "I+I": 0, "I+II": 3, "II+II": 5 } : undefined,
  englishGradeTable: SNU_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: SNU_HISTORY,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyNote: "2027 정시: 학교폭력 관련 기재사항은 정성평가하여 최종점수에 반영하고 합격자 선정 시 감점요소로 활용할 수 있음. 공식 모집요강에 호수별 정량 감점표는 없어 자동 점수화하지 않으며, 지원자별 기재 내역 확인 후 최종 판정.",
  practicalEvaluationRequired: row.practicalEvaluationRequired ?? false,
  practicalEvaluationNote: row.id === "vocal-music"
    ? "성악과: 1단계 수능 51% + 1단계 실기 49%(모집인원 3배수 선발), 2단계 1단계 성적 40% + 2단계 실기 40% + 면접 20%. 단계별 실기 점수 미입력으로 최종 환산·판정 보류."
    : row.id === "composition-music"
      ? "작곡과: 1단계 수능 55% + 1단계 실기 45%(모집인원 2배수 선발), 2단계 1단계 성적 40% + 2단계 실기 40% + 면접 20%. 작곡 전공 면접은 2단계 실기 내용·포트폴리오 참고. 단계별 평가점수 미입력으로 최종 환산·판정 보류."
      : row.id === "musicology"
        ? "음악학과: 수능 50% + 실기평가 40% + 면접 10% 일괄합산. 실기·면접 점수 미입력으로 최종 환산·판정 보류."
        : row.id === "oriental-painting" || row.id === "western-painting" || row.id === "sculpture" || row.id === "craft" || row.id === "design" ? "미술대학: 1단계 수능 100%(모집인원 5배수), 2단계 1단계 성적 40%+실기평가 30%+면접 30%. 실기 및 면접 점수 입력 전 최종 판정 보류." : row.id === "physical-education" ? "체육교육과: 1단계 수능 100%(모집인원 3배수), 2단계 1단계 성적 80%+실기평가 20%. 실기 6종목은 제자리멀리뛰기 15점, 남 턱걸이·여 오래 매달리기 15점, 핸드볼 공 던지기 15점, 100m 달리기 15점, 농구 레이업 슛 20점, 축구 장애물 드리블 20점. 실기 점수 입력 전 최종 판정 보류." : row.practicalEvaluationRequired ? "실기평가 점수 및 세부 배점이 반영되지 않은 수능 참고 산출만 가능. 실기평가 결과 확인 전 최종 환산·합격판정 보류." : undefined,
  interviewEvaluationRequired: row.interviewEvaluationRequired ?? false,
  interviewEvaluationNote: row.interviewEvaluationRequired
    ? row.id === "vocal-music" || row.id === "composition-music" || row.id === "musicology"
      ? "음악대학 전형요소에 면접이 포함됨. 면접 평가점수 입력 전 최종 합격판정 보류."
      : row.id === "physical-education" ? "교직적성·인성면접은 가산점 부여 및 결격 여부 판단에 활용. 면접 결과 미확인 상태에서는 최종 판정 보류." : row.id === "oriental-painting" || row.id === "western-painting" ? "2단계 면접 30점 반영. 실기평가 내용과 포트폴리오를 참고자료로 활용하며, 면접 점수 입력 전 최종 판정 보류." : row.majorGroup === "예체능·미술" ? "2단계 면접 30점 반영. 면접 점수 입력 전 최종 판정 보류." : "면접 평가 및 결격 여부 확인 전 최종 합격판정 보류."
    : undefined,
  additionalEligibilityRequired: row.additionalEligibilityRequired,
  additionalEligibilityNote: row.additionalEligibilityNote,
  calculationVerified: !row.practicalEvaluationRequired,
  benchmarkComparable: false,
  note: row.id === "vocal-music"
    ? "2027 정시 일반전형 나군 성악과 25명. 수능은 국어·탐구 표준점수 반영, 수학·영어·한국사 등급 감점. 1단계 수능 51%+실기 49%, 3배수 선발 후 2단계 1단계 성적 40%+실기 40%+면접 20%. 단계별 점수 및 등급 감점표 적용 및 단계별 평가점수 입력 전 최종 판정 보류."
    : row.id === "composition-music"
      ? "2027 정시 일반전형 나군 작곡과 10명. 수능은 국어·탐구 표준점수 반영, 수학·영어·한국사 등급 감점. 1단계 수능 55%+실기 45%, 2배수 선발 후 2단계 1단계 성적 40%+실기 40%+면접 20%. 단계별 점수 및 등급 감점표의 엔진 적용 검증 전 판정 보류."
      : row.id === "musicology"
        ? "2027 정시 일반전형 나군 음악학과 8명. 수능 50%+실기 40%+면접 10% 일괄합산. 국어·탐구 표준점수와 수학·영어·한국사 등급 감점 반영. 실기·면접 점수 및 등급 감점표의 엔진 적용 검증 전 판정 보류."
        : row.id === "oriental-painting" || row.id === "western-painting" || row.id === "sculpture" || row.id === "craft" || row.id === "design"
          ? `2027 정시 일반전형 나군 ${row.recruitmentCount}명. 1단계 수능 100%(5배수), 2단계 1단계 성적 40점+실기평가 30점+면접 30점. 수능 국어·탐구 표준점수 반영, 수학·영어·한국사 등급 감점. 실기·면접 점수 미입력으로 최종 판정 보류.`
          : row.id === "physical-education"
            ? "2027 정시 일반전형 나군 체육교육과 32명. 1단계 수능 100%(3배수), 2단계 1단계 성적 80점+실기평가 20점. 교직적성·인성면접은 가산점 및 결격 여부 판단에 활용. 실기·면접 결과 미입력으로 최종 판정 보류."
            : row.practicalEvaluationRequired
              ? `2027 정시 일반전형 나군 ${row.recruitmentCount}명. 실기·면접 등 모집단위별 별도 평가가 포함되어 수능 참고점수만으로 최종 환산 불가. 실기·면접 세부 배점과 평가결과 미입력으로 최종 판정 보류.`
          : `2027 정시 일반전형 나군 ${row.recruitmentCount}명. 1단계 수능 100%(2배수), 2단계 1단계 성적 80점+교과평가 20점. 국어 표준점수 + 수학 표준점수×1.2 + 탐구 2과목 표준점수 합×0.8, 영어·한국사 감점. 과탐 조합별 조정점수(I+I 0점, I+II 3점, II+II 5점). 모집단위별 1단계 최고·최저점 기반 환산 및 학생부 교과평가가 남아 있어 최종 환산·합격판정 보류.`,
  sourceUrl: SNU_SOURCE,
  verifiedAt: "2026-12-09",
}));

if (snuAdmissions2027.length !== 68 || snuAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 1221) {
  throw new Error("서울대 2027 정시 일반전형 모집단위·인원 검증 실패");
}
