import type { RegularAdmission } from "./types";

const YONSEI_SOURCE = "https://admission.yonsei.ac.kr/seoul/upload/guide/20260901184445WSGU8N.PDF";
const YONSEI_ENGLISH = { 1: 100, 2: 95, 3: 87.5, 4: 75, 5: 60, 6: 40, 7: 25, 8: 12.5, 9: 5 } as const;
const YONSEI_HISTORY = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.2, 6: -0.4, 7: -0.6, 8: -0.8, 9: -1 } as const;

const YONSEI_INQUIRY_SOURCE = "https://www2.yonsei.ac.kr/entrance/2027/jungsi/docu/2027ksat.pdf";
// 2026-12-16 연세대 입학처 공식 통합변환점수표(사탐·과탐 공통, 백분위 100→0).
const YONSEI_INQUIRY_CONVERSION_VALUES = [
  69.24, 68.19, 67.26, 66.73, 66.25, 65.72, 65.27, 64.82, 64.35, 63.9, 63.53, 63.13, 62.76, 62.44, 62.13, 61.82, 61.5, 61.18, 60.85, 60.57, 60.27, 59.97, 59.68, 59.39, 59.12, 58.82, 58.52, 58.18, 57.81, 57.45, 57.1, 56.75, 56.43, 56.08, 55.73, 55.37, 55.01, 54.66, 54.28, 53.9, 53.53, 53.13, 52.74, 52.3, 51.89, 51.48, 51.07, 50.69, 50.32, 49.92, 49.57, 49.16, 48.8, 48.44, 48.09, 47.76, 47.4, 47.04, 46.68, 46.31, 45.94, 45.57, 45.25, 44.94, 44.62, 44.3, 43.98, 43.65, 43.34, 43.05, 42.76, 42.47, 42.19, 41.89, 41.56, 41.25, 40.94, 40.65, 40.37, 40.11, 39.83, 39.56, 39.31, 39.05, 38.8, 38.55, 38.27, 37.98, 37.7, 37.41, 37.09, 36.79, 36.45, 36.1, 35.72, 35.29, 34.84, 34.2, 33.53, 32.59, 30.53
] as const;
const YONSEI_INQUIRY_CONVERSION: Record<string, number> = Object.fromEntries(
  YONSEI_INQUIRY_CONVERSION_VALUES.map((value, index) => [String(100 - index), value]),
);
if (YONSEI_INQUIRY_CONVERSION_VALUES.length !== 101 || YONSEI_INQUIRY_CONVERSION_VALUES.some((value, index, all) =>
  !Number.isFinite(value) || (index > 0 && value > all[index - 1]))) {
  throw new Error("연세대 2027 탐구 통합변환점수표 101개 값 검증 실패");
}

// 연세대학교 서울캠퍼스 2027 정시 최종 모집요강 및 2026-12-16 공개 공식 수능 산출방법·변환점수표 재대조 (2026-12-17). 신학과는 제외하고 예능계열 음악대학은 나군으로 포함한다.
const YONSEI_ROWS: { id: string; department: string; majorGroup: string; kind: string; recruitmentCount: number; group?: "가" | "나" | "다" }[] = [
  { id: "korean-language", department: "국어국문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 18 },
  { id: "chinese-language", department: "중어중문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 13 },
  { id: "english-language", department: "영어영문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 31 },
  { id: "german-language", department: "독어독문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 13 },
  { id: "french-language", department: "불어불문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 12 },
  { id: "russian-language", department: "노어노문학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 13 },
  { id: "history", department: "사학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 19 },
  { id: "philosophy", department: "철학과", majorGroup: "인문·어문", kind: "I", recruitmentCount: 14 },
  { id: "library-information", department: "문헌정보학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 13 },
  { id: "psychology", department: "심리학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 12 },
  { id: "business", department: "경영학과", majorGroup: "경영·경제", kind: "I", recruitmentCount: 113 },
  { id: "political-science", department: "정치외교학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 30 },
  { id: "public-administration", department: "행정학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 29 },
  { id: "social-welfare", department: "사회복지학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 13 },
  { id: "sociology", department: "사회학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 12 },
  { id: "cultural-anthropology", department: "문화인류학과", majorGroup: "인문·사회", kind: "I", recruitmentCount: 5 },
  { id: "media-communication", department: "언론홍보영상학부", majorGroup: "인문·사회", kind: "I", recruitmentCount: 16 },
  { id: "education", department: "교육학부", majorGroup: "교육", kind: "I", recruitmentCount: 25 },
  { id: "free-major-humanities", department: "진리자유학부(인문)", majorGroup: "자율전공", kind: "I", recruitmentCount: 72 },
  { id: "mathematics", department: "수학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 13 },
  { id: "physics", department: "물리학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 11 },
  { id: "chemistry", department: "화학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 14 },
  { id: "earth-system-science", department: "지구시스템과학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 10 },
  { id: "astronomy", department: "천문우주학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 9 },
  { id: "atmospheric-science", department: "대기과학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 8 },
  { id: "chemical-bio-engineering", department: "화공생명공학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 22 },
  { id: "electrical-electronic-engineering", department: "전기전자공학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 57 },
  { id: "architecture-engineering", department: "건축공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 19 },
  { id: "urban-engineering", department: "도시공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 12 },
  { id: "civil-environmental", department: "사회환경시스템공학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 25 },
  { id: "mechanical-engineering", department: "기계공학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 36 },
  { id: "advanced-materials", department: "신소재공학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 29 },
  { id: "industrial-engineering", department: "산업공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 12 },
  { id: "system-semiconductor", department: "시스템반도체공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 25 },
  { id: "display-convergence", department: "디스플레이융합공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 7 },
  { id: "life-science", department: "생명과학부", majorGroup: "자연·공학", kind: "II", recruitmentCount: 14 },
  { id: "systems-biology", department: "시스템생물학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 4 },
  { id: "biochemistry", department: "생화학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 3 },
  { id: "biotechnology", department: "생명공학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 15 },
  { id: "computer-science", department: "컴퓨터과학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 20 },
  { id: "artificial-intelligence", department: "인공지능학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 23 },
  { id: "ai-systems", department: "인공지능시스템학과", majorGroup: "자연·공학", kind: "II", recruitmentCount: 16 },
  { id: "it-convergence", department: "IT융합공학전공", majorGroup: "자연·공학", kind: "II", recruitmentCount: 4 },
  { id: "intelligent-semiconductor", department: "지능형반도체전공", majorGroup: "자연·공학", kind: "II", recruitmentCount: 13 },
  { id: "mobility-systems", department: "모빌리티시스템전공", majorGroup: "자연·공학", kind: "II", recruitmentCount: 10 },
  { id: "medicine", department: "의예과", majorGroup: "의약학", kind: "II_MED", recruitmentCount: 47 },
  { id: "dentistry", department: "치의예과", majorGroup: "의약학", kind: "II", recruitmentCount: 25 },
  { id: "pharmacy", department: "약학과", majorGroup: "의약학", kind: "II", recruitmentCount: 12 },
  { id: "advanced-pharmaceutical-science", department: "첨단약과학과", majorGroup: "의약학", kind: "II", recruitmentCount: 5 },
  { id: "free-major-natural", department: "진리자유학부(자연)", majorGroup: "자율전공", kind: "II", recruitmentCount: 75 },
  { id: "business-free", department: "상경계열", majorGroup: "경영·경제", kind: "III", recruitmentCount: 70 },
  { id: "economics", department: "경제학부", majorGroup: "경영·경제", kind: "III", recruitmentCount: 41 },
  { id: "applied-statistics", department: "응용통계학과", majorGroup: "경영·경제", kind: "III", recruitmentCount: 14 },
  { id: "clothing-environment", department: "의류환경학과", majorGroup: "생활과학", kind: "III", recruitmentCount: 9 },
  { id: "food-nutrition", department: "식품영양학과", majorGroup: "생활과학", kind: "III", recruitmentCount: 9 },
  { id: "interior-architecture", department: "실내건축학과", majorGroup: "생활과학", kind: "III", recruitmentCount: 9 },
  { id: "child-family", department: "아동·가족학과", majorGroup: "생활과학", kind: "III", recruitmentCount: 9 },
  { id: "integrated-design", department: "통합디자인학과", majorGroup: "디자인", kind: "III", recruitmentCount: 9 },
  { id: "nursing", department: "간호학과", majorGroup: "보건", kind: "III", recruitmentCount: 36 },
  { id: "underwood-humanities-social", department: "언더우드학부(인문·사회)", majorGroup: "국제", kind: "III_INT", recruitmentCount: 10 },
  { id: "hass", department: "융합인문사회과학부(HASS)", majorGroup: "국제", kind: "III_INT", recruitmentCount: 18 },
  { id: "ise", department: "융합과학공학부(ISE)", majorGroup: "국제", kind: "III_INT", recruitmentCount: 20 },
  { id: "physical-education", department: "체육교육학과", majorGroup: "체능", kind: "SPORT_PE", recruitmentCount: 27 },
  { id: "sports-industry", department: "스포츠응용산업학과", majorGroup: "체능", kind: "SPORT_APP", recruitmentCount: 24 },
  { id: "church-music", department: "교회음악과", majorGroup: "예체능·음악", kind: "MUSIC", group: "나", recruitmentCount: 17 },
  { id: "vocal", department: "성악과", majorGroup: "예체능·음악", kind: "MUSIC", group: "나", recruitmentCount: 24 },
  { id: "piano", department: "피아노과", majorGroup: "예체능·음악", kind: "MUSIC", group: "나", recruitmentCount: 20 },
  { id: "orchestral", department: "관현악과", majorGroup: "예체능·음악", kind: "MUSIC", group: "나", recruitmentCount: 40 },
  { id: "composition", department: "작곡과", majorGroup: "예체능·음악", kind: "MUSIC", group: "나", recruitmentCount: 19 },
] as const;

export const yonseiAdmissions2027: RegularAdmission[] = YONSEI_ROWS.map((row) => {
  const typeI = row.kind === "I";
  const typeII = row.kind === "II" || row.kind === "II_MED";
  const international = row.kind === "III_INT";
  const medicine = row.kind === "II_MED";
  const physicalEducation = row.kind === "SPORT_PE";
  const sportsIndustry = row.kind === "SPORT_APP";
  const music = row.kind === "MUSIC";
  const sports = physicalEducation || sportsIndustry;
  const multiplier = music ? 1 : typeI ? 950 / 800 : typeII ? (medicine ? 1 : 950 / 900) : international ? 900 / 600 : physicalEducation ? 850 / 600 : sportsIndustry ? 900 / 600 : 950 / 600;
  const weights = typeI
    ? { koreanWeight: 150, mathWeight: 100, inquiryWeight: 100 }
    : typeII
      ? { koreanWeight: 100, mathWeight: 150, inquiryWeight: 150 }
      : music
      ? { koreanWeight: 100, mathWeight: 0, inquiryWeight: 0 }
      : { koreanWeight: 100, mathWeight: 100, inquiryWeight: 50 };
  const inquiryBonus = typeI
    ? { 사탐: 0.03, 과탐: 0, 직탐: 0 }
    : typeII
      ? { 사탐: 0, 과탐: 0.03, 직탐: 0 }
      : undefined;
  const interview = medicine || international || physicalEducation;
  const contract = row.id === "system-semiconductor" || row.id === "display-convergence";
  return {
    id: `yonsei-seoul-${row.group ?? "가"}-${row.id}`,
    universityId: "yonsei-seoul",
    universityName: "연세대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group ?? "가",
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "백분위" },
    ...weights,
    englishWeight: 0,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 1,
    finalScoreMultiplier: multiplier,
    inquiryConversionRequired: !music,
    inquiryConversionTable: music ? undefined : YONSEI_INQUIRY_CONVERSION,
    inquiryConversionSourceUrl: music ? undefined : YONSEI_INQUIRY_SOURCE,
    inquiryConversionPending: false,
    inquiryTypeBonusRequired: Boolean(inquiryBonus),
    inquiryTypeBonusRate: inquiryBonus,
    englishGradeTable: YONSEI_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: YONSEI_HISTORY,
    studentRecordWeight: sports || music ? 0 : 50,
    curriculumEvaluationRequired: !sports && !music,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 },
    schoolViolenceUseMostSevereOnly: true,
    schoolViolencePenaltyNote: "2027 연세대 서울 정시 전 전형(1,000점 만점 기준): 1호 0점, 2~3호 10점, 4~5호 25점, 6~7호 50점, 8~9호 100점 감점. 복수 조치사항은 가장 높은 호수 1건만 적용.",
    practicalEvaluationRequired: sports || music,
    practicalEvaluationNote: physicalEducation ? "체육교육학과: 수능 850점+기본 운동능력 실기 100점+면접 50점. 실기점수 미입력으로 최종 환산 불가." : sportsIndustry ? "스포츠응용산업학과: 수능 900점+선택 실기능력 100점. 선택 종목 실기점수 미입력으로 최종 환산 불가." : music ? row.id === "church-music" ? "교회음악과: 전공별 실기고사 총점 700점으로 모집인원의 상위 150% 선발 후 수능 300점+실기 700점 합산. 실기점수 미입력으로 최종 환산 보류." : row.id === "composition" ? "작곡과: 1단계 수능 400점+피아노 실기 600점으로 300% 선발, 2단계 수능 300점+1단계 피아노 250점+작곡실기·청음 450점. 단계별 실기점수 미입력으로 최종 환산 보류." : "성악과·피아노과·관현악과: 실기 예심으로 본심 대상자를 선발한 뒤 수능 300점+실기 700점 합산. 실기점수 미입력으로 최종 환산 보류." : undefined,
    additionalEligibilityRequired: interview || contract,
    additionalEligibilityNote: medicine ? "의예과: 1단계 2.5배수 선발 후 면접 50점 반영. 면접 미응시 시 불합격." : international ? "국제계열: 1단계 3배수 선발 후 영어 제시문 기반 면접 50점 반영. 면접 미응시 시 불합격." : physicalEducation ? "체육교육학과: 교원의 자질·적성·인성을 확인하는 면접 50점 필수." : contract ? "계약학과(시스템반도체공학과·디스플레이융합공학과): 산학협력 계약 및 별도 지원자격·장학·취업연계 조건 확인 필요." : undefined,
    calculationVerified: !music,
    benchmarkComparable: false,
    note: music ? `2027 서울캠퍼스 정시 일반전형 예능계열 나군 ${row.recruitmentCount}명. 수능 유형 IV: 국어 표준점수+영어 등급 환산점수(총 300점). 실기평가 비중 및 단계별 선발 절차가 필수이며 실기 결과 미입력으로 최종 환산·합격판정 보류.` : `2027 서울캠퍼스 정시 일반전형 ${row.kind} 유형 가군 ${row.recruitmentCount}명. ${typeI ? "유형 I: 국어 표준점수×1.5+수학 표준점수+탐구 변환점수 합, 총점×950/800. 사탐 과목별 변환점수 3% 가산." : typeII ? `유형 II: 국어 표준점수+수학 표준점수×1.5+탐구 변환점수 합×1.5, 총점×${medicine ? "1" : "950/900"}. 과탐 과목별 변환점수 3% 가산.` : "유형 III: 국어 표준점수+수학 표준점수+탐구 변환점수 합×0.5, 총점×950/600(국제계열은 900/600)."} 2026-12-16 공개된 공식 탐구 통합변환점수표(사탐·과탐)를 적용. 영어 등급점수 및 한국사 감점 반영. 학생부 교과·출결, 학교폭력 및 별도 면접·실기 자료가 미입력되어 해당 평가가 필요한 모집단위의 최종 판정은 보류.`,
    sourceUrl: YONSEI_SOURCE,
    verifiedAt: "2026-12-17",
  };
});

if (yonseiAdmissions2027.length !== 69 || yonseiAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 1493 ||
    yonseiAdmissions2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 120 ||
    yonseiAdmissions2027.filter((row) => row.practicalEvaluationRequired).filter((row) => row.group === "나").length !== 5) {
  throw new Error("연세대 2027 정시 일반전형 모집단위·인원 검증 실패");
}
