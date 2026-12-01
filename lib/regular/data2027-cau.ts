import type { RegularAdmission } from "./types";

// 중앙대학교 2027학년도 정시 수능(일반) 모집단위.
// 공식 정시모집요강 p.19~20, p.56~57 기준. 기회균형·계약정원·실기형 별도전형은 제외.
const CAU_SOURCE = "https://admission.cau.ac.kr/file/pdfDown.pdf?ofn=cau2027.pdf&sfn=20260901055935966_c1b3b13829d64e208b27824d73e5eee2.pdf";
const CAU_ENGLISH = { 1:100, 2:98, 3:95, 4:92, 5:86, 6:75, 7:64, 8:58, 9:50 } as const;
const CAU_HISTORY_HUMANITIES_NATURAL = { 1:10, 2:10, 3:10, 4:10, 5:9.6, 6:9.2, 7:8.8, 8:8.4, 9:8 } as const;
const CAU_HISTORY_ARTS = { 1:10, 2:10, 3:10, 4:10, 5:10, 6:9.6, 7:9.2, 8:8.8, 9:8.4 } as const;
const CAU_ATTENDANCE = [{maxDays:4,score:100},{maxDays:9,score:99.5},{maxDays:99999,score:99}] as const;
const CAU_ROWS = [
  [
    "seoul-korean-literature",
    "서울",
    "가",
    14,
    "humanities",
    "humanities",
    "국어국문학부 - 국어국문학"
  ],
  [
    "seoul-english-literature",
    "서울",
    "가",
    34,
    "humanities",
    "humanities",
    "영어영문학과"
  ],
  [
    "seoul-japanese-literature",
    "서울",
    "나",
    10,
    "humanities",
    "humanities",
    "아시아문화학부 - 일본어문학"
  ],
  [
    "seoul-chinese-literature",
    "서울",
    "나",
    12,
    "humanities",
    "humanities",
    "아시아문화학부 - 중국어문학"
  ],
  [
    "seoul-philosophy",
    "서울",
    "나",
    12,
    "humanities",
    "humanities",
    "철학과"
  ],
  [
    "seoul-history",
    "서울",
    "나",
    12,
    "humanities",
    "humanities",
    "역사학과"
  ],
  [
    "seoul-political-international",
    "서울",
    "가",
    20,
    "humanities",
    "social",
    "정치국제학과"
  ],
  [
    "seoul-psychology",
    "서울",
    "가",
    19,
    "humanities",
    "social",
    "심리학과"
  ],
  [
    "seoul-library-information",
    "서울",
    "나",
    14,
    "humanities",
    "social",
    "문헌정보학과"
  ],
  [
    "seoul-social-welfare",
    "서울",
    "나",
    19,
    "humanities",
    "social",
    "사회복지학부"
  ],
  [
    "seoul-sociology",
    "서울",
    "나",
    21,
    "humanities",
    "social",
    "사회학과"
  ],
  [
    "seoul-urban-realestate",
    "서울",
    "나",
    18,
    "humanities",
    "social",
    "도시계획·부동산학과"
  ],
  [
    "seoul-public-administration",
    "서울",
    "가",
    54,
    "humanities",
    "social",
    "공공인재학부"
  ],
  [
    "seoul-media-communication",
    "서울",
    "가",
    24,
    "humanities",
    "social",
    "미디어커뮤니케이션학부"
  ],
  [
    "seoul-education",
    "서울",
    "나",
    12,
    "humanities",
    "humanities",
    "교육학과"
  ],
  [
    "seoul-early-childhood-education",
    "서울",
    "나",
    10,
    "humanities",
    "humanities",
    "유아교육과"
  ],
  [
    "seoul-english-education",
    "서울",
    "나",
    20,
    "humanities",
    "humanities",
    "영어교육과"
  ],
  [
    "seoul-economics",
    "서울",
    "나",
    54,
    "humanities",
    "social",
    "경제학부"
  ],
  [
    "seoul-applied-statistics",
    "서울",
    "가",
    14,
    "humanities",
    "social",
    "응용통계학과"
  ],
  [
    "seoul-advertising-public-relations",
    "서울",
    "나",
    17,
    "humanities",
    "social",
    "광고홍보학부 - 광고홍보학"
  ],
  [
    "seoul-international-logistics",
    "서울",
    "가",
    15,
    "humanities",
    "social",
    "국제물류학과"
  ],
  [
    "seoul-business",
    "서울",
    "다",
    211,
    "humanities",
    "social",
    "경영학부 - 경영학"
  ],
  [
    "seoul-global-finance",
    "서울",
    "가",
    24,
    "humanities",
    "social",
    "경영학부 - 글로벌금융"
  ],
  [
    "seoul-nursing-humanities",
    "서울",
    "나",
    50,
    "humanities",
    "social",
    "간호학과(인문)"
  ],
  [
    "seoul-physical-education",
    "서울",
    "나",
    15,
    "sports",
    "sports-doc",
    "체육교육과"
  ],
  [
    "seoul-film",
    "서울",
    "나",
    22,
    "arts",
    "arts",
    "공연영상창작학부 - 영화"
  ],
  [
    "seoul-industrial-security",
    "서울",
    "나",
    28,
    "natural",
    "natural",
    "산업보안학과(자연)"
  ],
  [
    "seoul-physics",
    "서울",
    "나",
    16,
    "natural",
    "natural",
    "물리학과"
  ],
  [
    "seoul-chemistry",
    "서울",
    "나",
    16,
    "natural",
    "natural",
    "화학과"
  ],
  [
    "seoul-life-science",
    "서울",
    "가",
    19,
    "natural",
    "natural",
    "생명과학과"
  ],
  [
    "seoul-mathematics",
    "서울",
    "가",
    16,
    "natural",
    "natural",
    "수학과"
  ],
  [
    "seoul-civil-environment",
    "서울",
    "나",
    22,
    "natural",
    "natural",
    "사회기반시스템공학부 - 건설환경플랜트공학"
  ],
  [
    "seoul-urban-systems",
    "서울",
    "나",
    12,
    "natural",
    "natural",
    "사회기반시스템공학부 - 도시시스템공학"
  ],
  [
    "seoul-architecture",
    "서울",
    "나",
    35,
    "natural",
    "natural",
    "건축학부"
  ],
  [
    "seoul-energy-systems",
    "서울",
    "나",
    33,
    "natural",
    "natural",
    "에너지시스템공학부"
  ],
  [
    "seoul-chemical-engineering",
    "서울",
    "가",
    33,
    "natural",
    "natural",
    "화학공학과"
  ],
  [
    "seoul-mechanical-engineering",
    "서울",
    "가",
    70,
    "natural",
    "natural",
    "기계공학부"
  ],
  [
    "seoul-ict-open-major",
    "서울",
    "다",
    150,
    "natural",
    "natural",
    "[전공개방]창의ICT공과대학"
  ],
  [
    "seoul-semiconductor",
    "서울",
    "나",
    12,
    "natural",
    "natural",
    "지능형반도체공학과"
  ],
  [
    "seoul-software",
    "서울",
    "다",
    86,
    "natural",
    "natural",
    "소프트웨어학부"
  ],
  [
    "seoul-ai",
    "서울",
    "가",
    19,
    "natural",
    "natural",
    "AI학과"
  ],
  [
    "seoul-pharmacy",
    "서울",
    "가",
    48,
    "natural",
    "natural",
    "약학부"
  ],
  [
    "seoul-medicine",
    "서울",
    "나",
    42,
    "natural",
    "natural",
    "의학부"
  ],
  [
    "seoul-nursing-natural",
    "서울",
    "나",
    40,
    "natural",
    "natural",
    "간호학과(자연)"
  ],
  [
    "davinci-animal-bio",
    "다빈치",
    "가",
    25,
    "natural",
    "natural",
    "생명자원공학부 - 동물생명공학"
  ],
  [
    "davinci-plant-bio",
    "다빈치",
    "가",
    22,
    "natural",
    "natural",
    "생명자원공학부 - 식물생명공학"
  ],
  [
    "davinci-food-engineering",
    "다빈치",
    "가",
    35,
    "natural",
    "natural",
    "식품공학부 - 식품공학"
  ],
  [
    "davinci-food-nutrition",
    "다빈치",
    "가",
    20,
    "natural",
    "natural",
    "식품공학부 - 식품영양학"
  ],
  [
    "davinci-systems-biology",
    "다빈치",
    "가",
    22,
    "natural",
    "natural",
    "시스템생명공학과"
  ],
  [
    "davinci-advanced-materials",
    "다빈치",
    "나",
    18,
    "natural",
    "natural",
    "첨단소재공학과"
  ],
  [
    "davinci-arts-engineering",
    "다빈치",
    "나",
    55,
    "natural",
    "natural",
    "예술공학부"
  ],
  [
    "davinci-photo",
    "다빈치",
    "나",
    23,
    "arts",
    "arts",
    "공연영상창작학부 - 사진"
  ],
  [
    "davinci-craft",
    "다빈치",
    "가",
    6,
    "arts",
    "arts",
    "디자인학부 - 공예"
  ],
  [
    "davinci-industrial-design",
    "다빈치",
    "가",
    8,
    "arts",
    "arts",
    "디자인학부 - 산업디자인"
  ],
  [
    "davinci-visual-design",
    "다빈치",
    "가",
    7,
    "arts",
    "arts",
    "디자인학부 - 시각디자인"
  ],
  [
    "davinci-interior-design",
    "다빈치",
    "가",
    10,
    "arts",
    "arts",
    "디자인학부 - 실내환경디자인"
  ],
  [
    "davinci-fashion",
    "다빈치",
    "가",
    23,
    "arts",
    "arts",
    "디자인학부 - 패션"
  ]
] as const;

export const cauAdmissions2027: RegularAdmission[] = CAU_ROWS.map(([key,campus,group,recruitmentCount,field,weightType,department]) => {
  const sportsDocument = field === "sports";
  const arts = field === "arts";
  const natural = field === "natural";
  const humanitiesWeights = weightType === "humanities"
    ? { koreanWeight:35, mathWeight:30, inquiryWeight:35 }
    : { koreanWeight:30, mathWeight:40, inquiryWeight:30 };
  const weights = natural
    ? { koreanWeight:30, mathWeight:35, inquiryWeight:35 }
    : arts || sportsDocument
      ? { koreanWeight:35, mathWeight:30, inquiryWeight:35 }
      : humanitiesWeights;
  const inquiryBonus = natural
    ? { "사탐":0, "과탐":0.05, "직탐":0 }
    : weightType === "humanities"
      ? { "사탐":0.05, "과탐":0, "직탐":0 }
      : undefined;
  return {
    id: `cau-${key}`,
    universityId: "cau",
    universityName: "중앙대학교",
    region: campus === "서울" ? "서울" : "경기",
    department,
    majorGroup: natural ? "자연·공학" : arts || sportsDocument ? "예체능" : "인문·사회",
    group,
    recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    ...weights,
    englishWeight: 0,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 5,
    finalScoreMultiplier: sportsDocument ? 0.8 : 0.9,
    englishGradeTable: CAU_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: arts || sportsDocument ? CAU_HISTORY_ARTS : CAU_HISTORY_HUMANITIES_NATURAL,
    inquiryConversionRequired: true,
    inquiryConversionPending: true,
    inquiryTypeBonusRequired: Boolean(inquiryBonus),
    inquiryTypeBonusRate: inquiryBonus,
    studentRecordWeight: sportsDocument ? 20 : 10,
    attendanceScoreByAbsenceDays: sportsDocument ? undefined : CAU_ATTENDANCE.map(row=>({...row})),
    curriculumEvaluationRequired: sportsDocument,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyNote: "중앙대 2027 정시 학교폭력 조치: 2호 10점, 4호 50점, 6호 100점 감점(총점 1,000점 기준), 9호 부적격. 중복 조치는 높은 호수 기준 적용. 지원자별 조치사항 입력·감점 적용은 엔진 미지원으로 최종 판정 보류.",
    calculationVerified: false,
    sourceUrl: CAU_SOURCE,
    verifiedAt: "2026-12-01",
    note: sportsDocument
      ? "2027 중앙대 정시 수능(일반) 체육교육과 나군 15명. 수능 80%+서류평가 20%로 선발하며 서류평가 점수 미입력, 탐구 변환표준점수표 발표 대기, 학교폭력 조치사항 미입력으로 최종 판정 보류."
      : `2027 중앙대 정시 수능(일반) ${campus}캠퍼스 ${arts ? "예체능" : natural ? "자연" : "인문"}계열. 국어·수학 표준점수, 탐구 2과목 변환표준점수 합, 영어·한국사 등급별 가산점 적용 후 수능 90% 반영. ${natural ? "과학탐구 과목별 5% 가산." : weightType === "humanities" ? "인문대학·사범대학은 사회탐구 과목별 5% 가산." : ""} 출결은 미인정 결석 4일 이하 100점, 5~9일 99.5점, 10일 이상 99점. 탐구 변환표준점수표 및 지원자별 학교폭력 감점 확인 전까지 최종 판정 보류."
  };
});

const cauTotals = cauAdmissions2027.reduce((totals,row) => {
  totals[row.group] += row.recruitmentCount ?? 0;
  totals[row.region] += row.recruitmentCount ?? 0;
  totals.total += row.recruitmentCount ?? 0;
  return totals;
},{가:0,나:0,다:0,서울:0,경기:0,total:0});

if (cauAdmissions2027.length !== 57 ||
    cauTotals.가 !== 601 || cauTotals.나 !== 670 || cauTotals.다 !== 447 ||
    cauTotals.서울 !== 1444 || cauTotals.경기 !== 274 || cauTotals.total !== 1718) {
  throw new Error("중앙대 2027 정시 수능 일반 모집단위·인원 검증 실패");
}
