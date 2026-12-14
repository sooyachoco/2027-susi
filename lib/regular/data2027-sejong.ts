import type { RegularAdmission } from "./types";

// 세종대학교 2027 정시모집요강 최종본(2026.10.02.) p.4, p.11, p.46-49 공식 원문 재대조 (2026-12-09).
// 수능(일반학생) 38개 모집단위: 가군 294명, 나군 362명, 다군 214명, 합계 870명.
// 창의소프트학부는 예체능계열로 국어·영어 각 50%(수능총점 500점), 한국사 가산점 및 수학·탐구 가산점 제외.
// 2026.12.11. 입학처 공식 공지의 2027 탐구 변환표(백분위 0~100, 사회·과학 공통 / 직업탐구 별도) 반영.
const SEJONG_SOURCE = "https://ipsi.sejong.ac.kr/ipsi/regular/notice.do?articleNo=2779&attachNo=2887&mode=download";
const SEJONG_ENGLISH_HUMANITIES = { 1:200, 2:195, 3:190, 4:185, 5:170, 6:150, 7:120, 8:100, 9:0 } as const;
const SEJONG_ENGLISH_NATURAL = { 1:200, 2:198, 3:196, 4:194, 5:170, 6:150, 7:120, 8:100, 9:0 } as const;
const SEJONG_HISTORY = { 1:10, 2:10, 3:10, 4:9.8, 5:9.6, 6:9.4, 7:9.2, 8:9, 9:8.8 } as const;
const SEJONG_INQUIRY_CONVERSION_SOCIAL_SCIENCE: Record<string, number> = Object.fromEntries([[100, 69.24], [99, 68.44], [98, 67.43], [97, 66.78], [96, 66.25], [95, 65.72], [94, 65.27], [93, 64.82], [92, 64.35], [91, 63.9], [90, 63.53], [89, 63.13], [88, 62.76], [87, 62.44], [86, 62.13], [85, 61.82], [84, 61.5], [83, 61.18], [82, 60.85], [81, 60.57], [80, 60.27], [79, 59.97], [78, 59.68], [77, 59.39], [76, 59.12], [75, 58.82], [74, 58.52], [73, 58.18], [72, 57.81], [71, 57.45], [70, 57.1], [69, 56.75], [68, 56.43], [67, 56.08], [66, 55.73], [65, 55.37], [64, 55.01], [63, 54.66], [62, 54.28], [61, 53.9], [60, 53.53], [59, 53.13], [58, 52.74], [57, 52.3], [56, 51.89], [55, 51.48], [54, 51.07], [53, 50.69], [52, 50.32], [51, 49.92], [50, 49.57], [49, 49.16], [48, 48.8], [47, 48.44], [46, 48.09], [45, 47.76], [44, 47.4], [43, 47.04], [42, 46.68], [41, 46.31], [40, 45.94], [39, 45.57], [38, 45.25], [37, 44.94], [36, 44.62], [35, 44.3], [34, 43.98], [33, 43.65], [32, 43.34], [31, 43.05], [30, 42.76], [29, 42.47], [28, 42.19], [27, 41.89], [26, 41.56], [25, 41.25], [24, 40.94], [23, 40.65], [22, 40.37], [21, 40.11], [20, 39.83], [19, 39.56], [18, 39.31], [17, 39.05], [16, 38.8], [15, 38.55], [14, 38.27], [13, 37.98], [12, 37.7], [11, 37.41], [10, 37.09], [9, 36.79], [8, 36.45], [7, 36.1], [6, 35.72], [5, 35.29], [4, 34.84], [3, 34.2], [2, 33.5], [1, 32.47], [0, 30.53]]);
const SEJONG_INQUIRY_CONVERSION_VOCATIONAL: Record<string, number> = Object.fromEntries([[100, 69.17], [99, 68.33], [98, 67.75], [97, 67.25], [96, 66.75], [95, 66.25], [94, 65.79], [93, 65.35], [92, 64.83], [91, 64.48], [90, 64.14], [89, 63.72], [88, 63.38], [87, 62.97], [86, 62.66], [85, 62.22], [84, 61.7], [83, 61.34], [82, 60.99], [81, 60.66], [80, 60.32], [79, 59.89], [78, 59.55], [77, 59.21], [76, 58.87], [75, 58.53], [74, 58.19], [73, 57.85], [72, 57.51], [71, 57.06], [70, 56.56], [69, 56.18], [68, 55.83], [67, 55.49], [66, 54.95], [65, 54.59], [64, 54.18], [63, 53.78], [62, 53.41], [61, 53.09], [60, 52.77], [59, 52.4], [58, 52.03], [57, 51.5], [56, 51.06], [55, 50.69], [54, 50.38], [53, 50.07], [52, 49.75], [51, 49.45], [50, 49.15], [49, 48.86], [48, 48.53], [47, 48.24], [46, 47.96], [45, 47.7], [44, 47.43], [43, 47.14], [42, 46.86], [41, 46.51], [40, 46.17], [39, 45.8], [38, 45.42], [37, 45.1], [36, 44.8], [35, 44.48], [34, 44.24], [33, 44], [32, 43.75], [31, 43.5], [30, 43.26], [29, 43.03], [28, 42.79], [27, 42.56], [26, 42.21], [25, 41.86], [24, 41.51], [23, 41.16], [22, 40.84], [21, 40.54], [20, 40.23], [19, 39.94], [18, 39.68], [17, 39.4], [16, 39.11], [15, 38.85], [14, 38.59], [13, 38.34], [12, 38.07], [11, 37.76], [10, 37.45], [9, 37], [8, 36.56], [7, 36.06], [6, 35.64], [5, 35.17], [4, 34.56], [3, 34], [2, 33.08], [1, 32], [0, 30.17]]);
const SEJONG_INQUIRY_CONVERSION_TABLES = { "사탐": SEJONG_INQUIRY_CONVERSION_SOCIAL_SCIENCE, "과탐": SEJONG_INQUIRY_CONVERSION_SOCIAL_SCIENCE, "직탐": SEJONG_INQUIRY_CONVERSION_VOCATIONAL } as const;
const SEJONG_ROWS = [
  {
    "key": "ga-hospitality-tourism",
    "department": "경상호텔관광계열",
    "group": "가",
    "recruitmentCount": 69,
    "field": "humanities"
  },
  {
    "key": "ga-mathematics-statistics",
    "department": "수학통계학과",
    "group": "가",
    "recruitmentCount": 4,
    "field": "natural-5"
  },
  {
    "key": "ga-physics-astronomy",
    "department": "물리천문학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural-5"
  },
  {
    "key": "ga-chemistry",
    "department": "화학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural-5"
  },
  {
    "key": "ga-life-systems",
    "department": "생명시스템학부",
    "group": "가",
    "recruitmentCount": 18,
    "field": "natural-5"
  },
  {
    "key": "ga-it",
    "department": "IT계열",
    "group": "가",
    "recruitmentCount": 55,
    "field": "natural-3"
  },
  {
    "key": "ga-ai-electronics",
    "department": "AI융합전자공학과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "natural-3"
  },
  {
    "key": "ga-ai-robotics",
    "department": "AI로봇학과",
    "group": "가",
    "recruitmentCount": 38,
    "field": "natural-3"
  },
  {
    "key": "ga-intelligent-convergence",
    "department": "지능정보융합학과",
    "group": "가",
    "recruitmentCount": 24,
    "field": "natural-3"
  },
  {
    "key": "ga-aerospace-engineering",
    "department": "우주항공시스템공학부(우주항공공학전공)",
    "group": "가",
    "recruitmentCount": 7,
    "field": "natural-3"
  },
  {
    "key": "ga-drone-convergence",
    "department": "우주항공시스템공학부(지능형드론융합전공)",
    "group": "가",
    "recruitmentCount": 27,
    "field": "natural-3"
  },
  {
    "key": "ga-architecture-engineering",
    "department": "건축공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural-3"
  },
  {
    "key": "ga-civil-environment",
    "department": "건설환경공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural-3"
  },
  {
    "key": "ga-environment-convergence",
    "department": "환경융합공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural-3"
  },
  {
    "key": "ga-mechanical-engineering",
    "department": "기계공학과",
    "group": "가",
    "recruitmentCount": 9,
    "field": "natural-3"
  },
  {
    "key": "ga-public-administration",
    "department": "행정학과",
    "group": "가",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "ga-media-communication",
    "department": "미디어커뮤니케이션학과",
    "group": "가",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "ga-law",
    "department": "법학과",
    "group": "가",
    "recruitmentCount": 3,
    "field": "humanities"
  },
  {
    "key": "na-humanities-social",
    "department": "인문사회계열",
    "group": "나",
    "recruitmentCount": 55,
    "field": "humanities"
  },
  {
    "key": "na-international-studies",
    "department": "국제학부",
    "group": "나",
    "recruitmentCount": 14,
    "field": "humanities"
  },
  {
    "key": "na-economics",
    "department": "경제학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "na-hotel-tourism-management",
    "department": "호텔관광외식경영학부",
    "group": "나",
    "recruitmentCount": 21,
    "field": "humanities"
  },
  {
    "key": "na-natural-life",
    "department": "자연생명계열",
    "group": "나",
    "recruitmentCount": 65,
    "field": "natural-5"
  },
  {
    "key": "na-smart-life-industry",
    "department": "스마트생명산업융합학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "natural-5"
  },
  {
    "key": "na-semiconductor-systems",
    "department": "반도체시스템공학과",
    "group": "나",
    "recruitmentCount": 9,
    "field": "natural-3"
  },
  {
    "key": "na-computer-engineering",
    "department": "컴퓨터공학과",
    "group": "나",
    "recruitmentCount": 17,
    "field": "natural-3"
  },
  {
    "key": "na-quantum-intelligence",
    "department": "양자지능정보학과",
    "group": "나",
    "recruitmentCount": 16,
    "field": "natural-3"
  },
  {
    "key": "na-ai-data-science",
    "department": "인공지능데이터사이언스학과",
    "group": "나",
    "recruitmentCount": 26,
    "field": "natural-3"
  },
  {
    "key": "na-engineering",
    "department": "공과계열",
    "group": "나",
    "recruitmentCount": 92,
    "field": "natural-3"
  },
  {
    "key": "na-architecture",
    "department": "건축학과",
    "group": "나",
    "recruitmentCount": 5,
    "field": "natural-3"
  },
  {
    "key": "na-nano-materials",
    "department": "나노신소재공학과",
    "group": "나",
    "recruitmentCount": 11,
    "field": "natural-3"
  },
  {
    "key": "na-sports",
    "department": "체육학과",
    "group": "나",
    "recruitmentCount": 23,
    "field": "sports"
  },
  {
    "key": "da-free-major",
    "department": "자유전공학부",
    "group": "다",
    "recruitmentCount": 40,
    "field": "free"
  },
  {
    "key": "da-advanced-convergence",
    "department": "첨단융합계열",
    "group": "다",
    "recruitmentCount": 135,
    "field": "natural-3"
  },
  {
    "key": "da-business",
    "department": "경영학부",
    "group": "다",
    "recruitmentCount": 20,
    "field": "humanities"
  },
  {
    "key": "da-content-software",
    "department": "콘텐츠소프트웨어학과",
    "group": "다",
    "recruitmentCount": 15,
    "field": "natural-3"
  },
  {
    "key": "da-creative-design",
    "department": "창의소프트학부(디자인이노베이션전공)",
    "group": "다",
    "recruitmentCount": 2,
    "field": "creative"
  },
  {
    "key": "da-creative-animation",
    "department": "창의소프트학부(만화애니메이션텍전공)",
    "group": "다",
    "recruitmentCount": 2,
    "field": "creative"
  }
] as const;

export const sejongAdmissions2027: RegularAdmission[] = SEJONG_ROWS.map((row) => {
  const humanities = row.field === "humanities";
  const natural5 = row.field === "natural-5";
  const natural3 = row.field === "natural-3";
  const natural = natural5 || natural3;
  const free = row.field === "free";
  const creative = row.field === "creative";
  const sports = row.field === "sports";
  const weights = sports || creative
    ? { koreanWeight:50, mathWeight:0, englishWeight:50, inquiryWeight:0 }
    : free
      ? { koreanWeight:35, mathWeight:35, englishWeight:20, inquiryWeight:10 }
      : natural
        ? { koreanWeight:20, mathWeight:35, englishWeight:20, inquiryWeight:25 }
        : { koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 };
  const englishTable = natural || free ? SEJONG_ENGLISH_NATURAL : SEJONG_ENGLISH_HUMANITIES;
  const bonusRate = natural5 ? 0.05 : natural3 ? 0.03 : undefined;
  return {
    id: `sejong-seoul-${row.key}`,
    universityId: "sejong-seoul",
    universityName: "세종대학교",
    region: "서울",
    department: row.department,
    majorGroup: sports ? "예체능" : natural ? "자연·공학" : free || creative ? "자율전공·창의융합" : "인문·사회",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    ...weights,
    inquirySubjects: sports ? 1 : 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:200, math:200, inquiry:200 },
    finalScoreMultiplier: sports || creative ? 500 : 1000,
    englishMaximumScore: 200,
    englishGradeTable: englishTable,
    inquiryConversionRequired: !sports && !creative,
    inquiryConversionTablesByType: !sports && !creative ? SEJONG_INQUIRY_CONVERSION_TABLES : undefined,
    inquiryConversionSourceUrl: "https://ipsi.sejong.ac.kr/ipsi/assistant/notice.do?articleNo=2805&attachNo=2898&mode=download",
    inquiryConversionPending: false,
    koreanHistoryRequired: !sports && !creative,
    koreanHistoryGradePoints: !sports && !creative ? SEJONG_HISTORY : undefined,
    additionalEligibilityRequired: creative,
    additionalEligibilityNote: creative ? "창의소프트학부 일반학생전형은 국어·수학·영어·탐구 2과목·한국사 응시가 지원자격. 수능 점수는 국어 50% + 영어 50%(총점 500점)만 반영하며 한국사 가산점과 자연계열 가산점은 적용하지 않음." : undefined,
    mathChoiceBonusRequired: natural,
    mathChoiceBonusRate: bonusRate ? { "미적분":bonusRate, "기하":bonusRate, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: natural,
    inquiryTypeBonusRate: bonusRate ? { "사탐":0, "과탐":bonusRate, "직탐":0 } : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: sports || creative
      ? { 1:10, 2:10, 3:10, 4:20, 5:20 }
      : { 1:10, 2:10, 3:10, 4:20, 5:20, 6:50, 7:50, 8:100, 9:100 },
    schoolViolenceDisqualificationLevels: sports || creative ? [6,7,8,9] : undefined,
    schoolViolencePenaltyNote: sports || creative
      ? "2027 세종대 정시 일반학생 예체능(체육학과·창의소프트학부): 총점 1,000점 기준 1~3호 각 10점, 4~5호 각 20점 감점, 6~9호 부적격. 복수 조치사항은 누적 반영."
      : "2027 세종대 정시 일반학생(자유전공·인문·자연): 총점 1,000점 기준 1~3호 각 10점, 4~5호 각 20점, 6~7호 각 50점, 8~9호 각 100점 감점. 복수 조치사항은 누적 반영.",
    practicalEvaluationRequired: sports,
    practicalEvaluationNote: sports ? "체육학과는 수능 50%(500점)+실기 30%+학생부 교과 20% 반영. 실기 및 학생부 점수 미입력으로 최종 환산 보류." : undefined,
    studentRecordWeight: sports ? 20 : undefined,
    curriculumEvaluationRequired: sports,
    calculationVerified: true,
    sourceUrl: SEJONG_SOURCE,
    verifiedAt: "2026-12-14",
    note: sports
      ? "2027 세종대 정시 수능(일반학생) 나군 체육학과 23명. 국어·영어 각 50%의 수능 반영총점 500점 외 실기 30%·학생부 교과 20% 반영. 실기·학생부·학교폭력 조치사항 미입력으로 최종 판정 보류."
      : creative
        ? "2027 세종대 정시 일반학생 다군 창의소프트학부 4명. 예체능계열로 수능은 국어 50% + 영어 50%(총점 500점), 한국사 가산점·수학 및 과탐 가산점 미적용. 국어·수학·영어·탐구 2과목·한국사 응시자격 확인 필요."
        : natural5
          ? "2027 세종대 정시 일반학생 자연생명계열·자연과학대학·생명과학대학: 국어20·수학35·영어20·탐구25. 미적분·기하 선택 시 수학 반영점수 5%, 과탐 과목당 탐구 반영점수 5% 가산."
        : natural3
          ? "2027 세종대 정시 일반학생 IT·인공지능융합·첨단융합·공과 계열: 국어20·수학35·영어20·탐구25. 미적분·기하 선택 시 수학 반영점수 3%, 과탐 과목당 탐구 반영점수 3% 가산."
          : free
            ? "2027 세종대 정시 일반학생 자유전공학부: 국어35·수학35·영어20·탐구10. 한국사 가산점 적용."
            : "2027 세종대 정시 일반학생 인문계열: 국어30·수학30·영어20·탐구20. 영어 200점 기준 등급 환산, 한국사 등급별 가산점 적용."
  };
});

if (sejongAdmissions2027.length !== 38 ||
    sejongAdmissions2027.filter(row=>row.group==="가").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 294 ||
    sejongAdmissions2027.filter(row=>row.group==="나").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 362 ||
    sejongAdmissions2027.filter(row=>row.group==="다").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 214 ||
    sejongAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 870) {
  throw new Error("세종대 2027 정시 일반학생 모집단위·인원 검증 실패");
}
