import type { RegularAdmission } from "./types";

const HANYANG_SOURCE = "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf";
const HANYANG_ENGLISH_NATURAL = { 1: 100, 2: 98, 3: 94, 4: 88, 5: 80, 6: 70, 7: 58, 8: 44, 9: 28 } as const;
const HANYANG_ENGLISH_HUMANITIES = { 1: 100, 2: 96, 3: 90, 4: 82, 5: 72, 6: 60, 7: 46, 8: 30, 9: 12 } as const;
const HANYANG_HISTORY_NATURAL = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.1, 6: -0.2, 7: -0.3, 8: -0.4, 9: -0.5 } as const;
const HANYANG_HISTORY_HUMANITIES = { 1: 0, 2: 0, 3: 0, 4: -0.1, 5: -0.2, 6: -0.3, 7: -0.4, 8: -0.5, 9: -0.6 } as const;
const HANYANG_HISTORY_ARTS = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: -0.1 } as const;

// 2027학년도 정시 탐구 변환표준점수: 2026-12-24 입학처 공지 PDF p.4-5의 백분위 100~0 전체 101개 값을 전사.
const makeHanyangInquiryTable = (values: string) => Object.fromEntries(values.split(",").map((value, index) => [String(100-index), Number(value)]));
const HANYANG_INQUIRY_TABLES = {
  gaNatural: makeHanyangInquiryTable("69.24,69.11,68.96,68.80,68.64,68.48,68.32,68.16,67.87,67.65,67.40,67.13,66.88,66.67,66.46,66.25,66.04,65.83,65.61,65.42,65.22,65.02,64.83,64.64,64.46,64.26,64.06,63.83,63.58,63.34,63.11,62.88,62.67,62.44,62.21,61.97,61.73,61.50,61.25,61.00,60.75,60.48,60.22,59.93,59.66,59.39,59.12,58.87,58.62,58.35,58.12,57.85,57.61,57.37,57.14,56.92,56.68,56.44,56.20,55.95,55.70,55.45,55.24,55.03,54.82,54.61,54.40,54.18,53.97,53.78,53.59,53.40,53.21,53.01,52.79,52.58,52.37,52.18,51.99,51.82,51.63,51.45,51.28,51.11,50.94,50.77,50.58,50.39,50.20,50.01,49.80,49.60,49.37,49.14,48.89,48.60,48.30,47.87,47.40,46.71,45.42"),
  gaOther: makeHanyangInquiryTable("69.24,68.99,68.69,68.37,68.05,67.74,67.41,67.09,66.80,66.58,66.33,66.06,65.81,65.60,65.39,65.18,64.97,64.76,64.54,64.35,64.15,63.95,63.76,63.57,63.39,63.19,62.99,62.76,62.51,62.27,62.04,61.81,61.60,61.37,61.14,60.90,60.66,60.43,60.18,59.93,59.68,59.41,59.15,58.86,58.59,58.32,58.05,57.80,57.55,57.28,57.05,56.78,56.54,56.30,56.07,55.85,55.61,55.37,55.13,54.88,54.63,54.38,54.17,53.96,53.75,53.54,53.33,53.11,52.90,52.71,52.52,52.33,52.14,51.94,51.72,51.51,51.30,51.11,50.92,50.75,50.56,50.38,50.21,50.04,49.87,49.70,49.51,49.32,49.13,48.94,48.73,48.53,48.30,48.07,47.82,47.53,47.23,46.80,46.33,45.64,44.35"),
  naNatural: makeHanyangInquiryTable("70.74,70.13,69.43,68.68,67.95,67.22,66.57,65.92,65.35,64.90,64.53,64.13,63.76,63.44,63.13,62.82,62.50,62.18,61.85,61.57,61.27,60.97,60.68,60.39,60.12,59.82,59.52,59.18,58.81,58.45,58.10,57.75,57.43,57.08,56.73,56.37,56.01,55.66,55.28,54.90,54.53,54.13,53.74,53.30,52.89,52.48,52.07,51.69,51.32,50.92,50.57,50.16,49.80,49.44,49.09,48.76,48.40,48.04,47.68,47.31,46.94,46.57,46.25,45.94,45.62,45.30,44.98,44.65,44.34,44.05,43.76,43.47,43.19,42.89,42.56,42.25,41.94,41.65,41.37,41.11,40.83,40.56,40.31,40.05,39.80,39.55,39.27,38.98,38.70,38.41,38.09,37.79,37.45,37.10,36.72,36.29,35.84,35.20,34.50,33.47,31.53"),
  naOther: makeHanyangInquiryTable("69.24,68.73,68.13,67.48,66.85,66.22,65.57,64.92,64.35,63.90,63.53,63.13,62.76,62.44,62.13,61.82,61.50,61.18,60.85,60.57,60.27,59.97,59.68,59.39,59.12,58.82,58.52,58.18,57.81,57.45,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.74,52.30,51.89,51.48,51.07,50.69,50.32,49.92,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53"),
} as const;
const HANYANG_INQUIRY_SOURCE = "https://go.hanyang.ac.kr/web/notice/notice_view.do?bn=22396&m_type=JEONGSI";

const HANYANG_SCHOOL_VIOLENCE = "2027 정시 전체전형: 학교폭력 1호 30점, 2~3호 각 100점, 4~5호 각 200점, 6~7호 각 300점 감점, 8~9호 부적격. 복수 조치사항의 합산·최중대 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.";

// 한양대학교 2027 정시 모집요강 및 2026-12-24 산출식·변환표 공지 PDF 원문 대조. 서울캠퍼스 일반전형 60개 단위 1,297명. 탐구 변환표 4종(가군 자연/자연 외, 나군, 다군) 백분위 100~0 전수 반영. 특별전형은 별도 범위.
const HANYANG_ROWS = [
  { id: "architecture-five", department: "건축학부(5년제)", majorGroup: "자연·공학", recruitmentCount: 18, kind: "natural", group: "가" },
  { id: "architecture-engineering", department: "건축공학부", majorGroup: "자연·공학", recruitmentCount: 17, kind: "natural", group: "가" },
  { id: "civil-environment", department: "건설환경공학과", majorGroup: "자연·공학", recruitmentCount: 22, kind: "natural", group: "가" },
  { id: "urban-engineering", department: "도시공학과", majorGroup: "자연·공학", recruitmentCount: 16, kind: "natural", group: "가" },
  { id: "resource-environment", department: "자원환경공학과", majorGroup: "자연·공학", recruitmentCount: 13, kind: "natural", group: "가" },
  { id: "biomedical-engineering", department: "전기·생체공학부(바이오메디컬공학전공)", majorGroup: "자연·공학", recruitmentCount: 12, kind: "natural", group: "가" },
  { id: "organic-nano", department: "유기나노공학과", majorGroup: "자연·공학", recruitmentCount: 14, kind: "natural", group: "가" },
  { id: "mechanical", department: "기계공학부", majorGroup: "자연·공학", recruitmentCount: 66, kind: "natural", group: "가" },
  { id: "nuclear", department: "원자력공학과", majorGroup: "자연·공학", recruitmentCount: 17, kind: "natural", group: "가" },
  { id: "industrial", department: "산업공학과", majorGroup: "자연·공학", recruitmentCount: 20, kind: "natural", group: "가" },
  { id: "nursing", department: "간호학과", majorGroup: "보건", recruitmentCount: 13, kind: "natural", group: "가" },
  { id: "korean-language", department: "국어국문학과", majorGroup: "인문·어문", recruitmentCount: 13, kind: "humanities", group: "가" },
  { id: "chinese-language", department: "중어중문학과", majorGroup: "인문·어문", recruitmentCount: 19, kind: "humanities", group: "가" },
  { id: "english-language", department: "영어영문학과", majorGroup: "인문·어문", recruitmentCount: 24, kind: "humanities", group: "가" },
  { id: "history", department: "사학과", majorGroup: "인문·어문", recruitmentCount: 9, kind: "humanities", group: "가" },
  { id: "philosophy", department: "철학과", majorGroup: "인문·어문", recruitmentCount: 7, kind: "humanities", group: "가" },
  { id: "political-science", department: "정치외교학과", majorGroup: "인문·사회", recruitmentCount: 14, kind: "humanities", group: "가" },
  { id: "sociology", department: "사회학과", majorGroup: "인문·사회", recruitmentCount: 13, kind: "humanities", group: "가" },
  { id: "physics", department: "물리학과", majorGroup: "자연·공학", recruitmentCount: 15, kind: "natural", group: "가" },
  { id: "chemistry", department: "화학과", majorGroup: "자연·공학", recruitmentCount: 19, kind: "natural", group: "가" },
  { id: "economics-finance", department: "경제금융학부", majorGroup: "경영·경제", recruitmentCount: 52, kind: "business", group: "가" },
  { id: "education", department: "교육학과", majorGroup: "교육", recruitmentCount: 9, kind: "humanities", group: "가" },
  { id: "educational-technology", department: "교육공학과", majorGroup: "교육", recruitmentCount: 9, kind: "humanities", group: "가" },
  { id: "korean-education", department: "국어교육과", majorGroup: "교육", recruitmentCount: 10, kind: "humanities", group: "가" },
  { id: "english-education", department: "영어교육과", majorGroup: "교육", recruitmentCount: 11, kind: "humanities", group: "가" },
  { id: "math-education", department: "수학교육과", majorGroup: "교육", recruitmentCount: 8, kind: "natural", group: "가" },
  { id: "clothing", department: "의류학과", majorGroup: "생활과학", recruitmentCount: 8, kind: "business", group: "가" },
  { id: "food-nutrition", department: "식품영양학과", majorGroup: "생활과학", recruitmentCount: 9, kind: "natural", group: "가" },
  { id: "interior-architecture-design", department: "실내건축디자인학과", majorGroup: "디자인", recruitmentCount: 9, kind: "business", group: "가" },
  { id: "sports-management", department: "스포츠산업과학부(스포츠매니지먼트전공)", majorGroup: "체능", recruitmentCount: 17, kind: "sports-management", group: "가" },
  { id: "film", department: "연극영화학과(영화)", majorGroup: "예술·인문", recruitmentCount: 10, kind: "humanities", group: "가" },
  { id: "drama-directing", department: "연극영화학과(연출및스탭)", majorGroup: "예술·체능", recruitmentCount: 6, kind: "drama", group: "가" },
  { id: "acting", department: "연극영화학과(연기)", majorGroup: "예술·체능", recruitmentCount: 13, kind: "drama", group: "가" },
  { id: "international-studies", department: "국제학부", majorGroup: "국제", recruitmentCount: 9, kind: "humanities", group: "가" },
  { id: "vocal", department: "성악과", majorGroup: "음악", recruitmentCount: 26, kind: "music-vocal", group: "가" },
  { id: "composition", department: "작곡과", majorGroup: "음악", recruitmentCount: 14, kind: "music-composition", group: "가" },
  { id: "piano", department: "피아노과", majorGroup: "음악", recruitmentCount: 19, kind: "music-piano", group: "가" },
  { id: "orchestral", department: "관현악과", majorGroup: "음악", recruitmentCount: 28, kind: "music-orchestra", group: "가" },
  { id: "electronic-engineering", department: "융합전자공학부", majorGroup: "자연·공학", recruitmentCount: 80, kind: "natural", group: "나" },
  { id: "computer-software", department: "컴퓨터소프트웨어학부", majorGroup: "자연·공학", recruitmentCount: 66, kind: "natural", group: "나" },
  { id: "information-systems", department: "정보시스템학과(상경)", majorGroup: "경영·경제", recruitmentCount: 18, kind: "business", group: "나" },
  { id: "electrical-engineering", department: "전기·생체공학부(전기공학전공)", majorGroup: "자연·공학", recruitmentCount: 27, kind: "natural", group: "나" },
  { id: "advanced-materials", department: "신소재공학부", majorGroup: "자연·공학", recruitmentCount: 41, kind: "natural", group: "나" },
  { id: "chemical-engineering", department: "화학공학과", majorGroup: "자연·공학", recruitmentCount: 24, kind: "natural", group: "나" },
  { id: "biotechnology", department: "생명공학과", majorGroup: "자연·공학", recruitmentCount: 11, kind: "natural", group: "나" },
  { id: "energy-engineering", department: "에너지공학과", majorGroup: "자연·공학", recruitmentCount: 14, kind: "natural", group: "나" },
  { id: "future-automotive", department: "미래자동차공학과", majorGroup: "자연·공학", recruitmentCount: 30, kind: "natural", group: "나" },
  { id: "data-science", department: "데이터사이언스학부", majorGroup: "자연·공학", recruitmentCount: 34, kind: "natural", group: "나" },
  { id: "semiconductor", department: "반도체공학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "contract-natural", group: "나" },
  { id: "medicine", department: "의예과", majorGroup: "의약학", recruitmentCount: 44, kind: "natural", group: "나" },
  { id: "media-communication", department: "미디어커뮤니케이션학과", majorGroup: "인문·사회", recruitmentCount: 17, kind: "humanities", group: "나" },
  { id: "tourism", department: "관광학부", majorGroup: "경영·경제", recruitmentCount: 14, kind: "humanities", group: "나" },
  { id: "mathematics", department: "수학과", majorGroup: "자연·공학", recruitmentCount: 15, kind: "natural", group: "나" },
  { id: "life-science", department: "생명과학과", majorGroup: "자연·공학", recruitmentCount: 17, kind: "natural", group: "나" },
  { id: "policy", department: "정책학과", majorGroup: "인문·사회", recruitmentCount: 33, kind: "humanities", group: "나" },
  { id: "public-administration", department: "행정학과", majorGroup: "인문·사회", recruitmentCount: 17, kind: "humanities", group: "나" },
  { id: "business", department: "경영학부", majorGroup: "경영·경제", recruitmentCount: 71, kind: "business", group: "나" },
  { id: "finance-business", department: "파이낸스경영학과", majorGroup: "경영·경제", recruitmentCount: 20, kind: "business", group: "나" },
  { id: "sports-science", department: "스포츠산업과학부(스포츠사이언스전공)", majorGroup: "체능", recruitmentCount: 18, kind: "sports-science", group: "나" },
  { id: "intercollege", department: "한양인터칼리지학부", majorGroup: "자율전공", recruitmentCount: 50, kind: "intercollege", group: "다" },
] as const;

export const hanyangSeoulAdmissions2027: RegularAdmission[] = HANYANG_ROWS.map((row) => {
  const natural = row.kind === "natural" || row.kind === "contract-natural";
  const business = row.kind === "business" || row.kind === "intercollege";
  const music = row.kind.startsWith("music-");
  const drama = row.kind === "drama";
  const sportsManagement = row.kind === "sports-management";
  const sportsScience = row.kind === "sports-science";
  const practical = music || drama || sportsScience;
  const contract = row.kind === "contract-natural";
  const standard = !practical;
  const weights = natural
    ? { koreanWeight: 25, mathWeight: 40, englishWeight: 10, inquiryWeight: 25 }
    : business
      ? { koreanWeight: 35, mathWeight: 35, englishWeight: 10, inquiryWeight: 20 }
      : sportsManagement || sportsScience
        ? { koreanWeight: 40, mathWeight: 30, englishWeight: 10, inquiryWeight: 20 }
        : music
          ? { koreanWeight: 80, mathWeight: 0, englishWeight: 20, inquiryWeight: 0 }
          : drama
            ? { koreanWeight: 50, mathWeight: 0, englishWeight: 30, inquiryWeight: 20 }
            : { koreanWeight: 35, mathWeight: 30, englishWeight: 10, inquiryWeight: 25 };
  const englishTable = natural ? HANYANG_ENGLISH_NATURAL : HANYANG_ENGLISH_HUMANITIES;
  const historyTable = natural ? HANYANG_HISTORY_NATURAL : (practical || sportsManagement) ? HANYANG_HISTORY_ARTS : HANYANG_HISTORY_HUMANITIES;
  const inquirySubjects = sportsManagement || sportsScience || drama ? 1 : music ? 1 : 2;
  const inquiryRequired = weights.inquiryWeight > 0;
  const inquiryTable = row.group === "가" ? (natural ? HANYANG_INQUIRY_TABLES.gaNatural : HANYANG_INQUIRY_TABLES.gaOther) : row.group === "나" ? (natural ? HANYANG_INQUIRY_TABLES.naNatural : HANYANG_INQUIRY_TABLES.naOther) : HANYANG_INQUIRY_TABLES.gaOther;
  const inquiryMaximum = inquiryTable["100"];
  const scienceBonus = natural && row.id !== "nursing" ? (row.group === "가" ? 0.01 : row.group === "나" ? 0.03 : 0) : 0;
  const finalMultiplier = music
    ? (row.kind === "music-composition" || row.kind === "music-piano" ? 300 : 200)
    : drama ? 550 : sportsScience ? 700 : 900;
  const practicalNote = row.kind === "music-vocal"
    ? "성악과: 1단계 실기 100%(3배수), 2단계 실기 80%+수능 20%. 1단계 선발 및 2단계 실기점수 미입력."
    : row.kind === "music-composition"
      ? "작곡과: 실기 70%+수능 30%. 실기점수 미입력."
      : row.kind === "music-piano"
        ? "피아노과: 1단계 실기 100%(2배수), 2단계 실기 70%+수능 30%. 1단계 선발 및 2단계 실기점수 미입력."
        : row.kind === "music-orchestra"
          ? "관현악과: 실기 80%+수능 20%. 실기점수 미입력."
          : drama
            ? "연극영화학과(연출및스탭·연기): 수능 55%+실기 45%. 실기점수 미입력."
            : sportsScience
              ? "스포츠산업과학부(스포츠사이언스전공): 수능 70%+실기 30%. 실기점수 미입력."
              : undefined;
  const scaledHistoryTable = Object.fromEntries(
    Object.entries(historyTable).map(([grade, points]) => [grade, points * finalMultiplier / 1000]),
  ) as Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>;
  return {
    id: `hanyang-seoul-${row.group}-${row.id}`,
    universityId: "hanyang-seoul",
    universityName: "한양대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "표준점수" },
    ...weights,
    inquirySubjects,
    inquiryAggregation: inquirySubjects === 1 ? "best" : "weighted-high-low",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean: 139, math: 139, ...(inquiryRequired ? { inquiry: inquiryMaximum } : {}) },
    finalScoreMultiplier: finalMultiplier,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: inquiryRequired,
    inquiryConversionPending: false,
    ...(inquiryRequired ? { inquiryConversionTable: inquiryTable, inquiryConversionSourceUrl: HANYANG_INQUIRY_SOURCE } : {}),
    ...(scienceBonus > 0 ? { inquiryTypeBonusRate: { 과탐: scienceBonus } } : {}),
    englishGradeTable: englishTable,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: scaledHistoryTable,
    studentRecordWeight: standard ? 10 : 0,
    curriculumEvaluationRequired: standard,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:30, 2:100, 3:100, 4:200, 5:200, 6:300, 7:300 },
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: HANYANG_SCHOOL_VIOLENCE,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practicalNote,
    additionalEligibilityRequired: contract,
    additionalEligibilityNote: contract ? "반도체공학과는 SK하이닉스 채용조건형 계약학과(정원 외 8명). 계약학과 지원자격·장학생 선발 및 취업연계 조건 별도 확인 필요." : undefined,
    // 2026-12-24 공식 산출식 PDF p.1-3: 탐구 변환점수 가산 후 상위 과목 1.2, 하위 과목 0.8 가중. 가군 자연 과탐 1%, 나군 자연 과탐 3%(간호 제외). 공식표를 반영했으나 앱 점수 산출 프로그램과의 직접 대조 전 계산식 검증은 보류.
    calculationVerified: false,
    benchmarkComparable: false,
    note: `2027 한양대 서울캠퍼스 정시 일반전형 ${row.group}군 ${row.recruitmentCount}명. ${natural ? "자연계 국25·수40·영10·탐25." : business ? "상경·의류·실내건축디자인·인터칼리지 국35·수35·영10·탐20." : sportsManagement || sportsScience ? "스포츠산업과학부 국40·수30·영10·탐20, 탐구 1과목." : music ? "음악대학 국어80·영어20, 실기 중심 단계별 선발." : drama ? "연극영화학과 연출·연기 국50·영30·탐20, 탐구 1과목." : "인문계 국35·수30·영10·탐25."} 일반 수능전형은 수능 90%+학생부종합평가 10%, 예체능 해당 모집단위는 모집요강의 실기 반영비율 적용. 영어·한국사 등급 반영, 탐구 변환표준점수 및 군별 과탐 가산점을 2026-12-24 공식 공지 PDF에 따라 반영. 탐구는 가산 후 상위 1.2·하위 0.8 가중. 앱 공식 계산기와의 직접 대조 전 최종 계산 검증은 보류. 학생부·실기·학교폭력 자료 미입력으로 최종 환산 보류.`,
    sourceUrl: HANYANG_SOURCE,
    verifiedAt: "2026-12-28",
  };
});

if (hanyangSeoulAdmissions2027.length !== 60 || hanyangSeoulAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 1297 ||
    hanyangSeoulAdmissions2027.filter((row) => row.group === "가").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 628 ||
    hanyangSeoulAdmissions2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 619 ||
    hanyangSeoulAdmissions2027.filter((row) => row.group === "다").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 50) {
  throw new Error("한양대 서울 2027 정시 일반전형 모집단위·인원 검증 실패");
}
