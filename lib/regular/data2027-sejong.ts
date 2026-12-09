import type { RegularAdmission } from "./types";

// 세종대학교 2027 정시모집요강 최종본(2026.10.02.) p.4, p.11, p.46-49 공식 원문 재대조 (2026-12-09).
// 수능(일반학생) 38개 모집단위: 가군 294명, 나군 362명, 다군 214명, 합계 870명.
// 창의소프트학부는 예체능계열로 국어·영어 각 50%(수능총점 500점), 한국사 가산점 및 수학·탐구 가산점 제외.
// 탐구 변환표준점수표는 수능 성적 발표 후 공개되므로 해당 계열의 계산 확정은 보류.
const SEJONG_SOURCE = "https://ipsi.sejong.ac.kr/ipsi/regular/notice.do?articleNo=2779&attachNo=2887&mode=download";
const SEJONG_ENGLISH_HUMANITIES = { 1:200, 2:195, 3:190, 4:185, 5:170, 6:150, 7:120, 8:100, 9:0 } as const;
const SEJONG_ENGLISH_NATURAL = { 1:200, 2:198, 3:196, 4:194, 5:170, 6:150, 7:120, 8:100, 9:0 } as const;
const SEJONG_HISTORY = { 1:10, 2:10, 3:10, 4:9.8, 5:9.6, 6:9.4, 7:9.2, 8:9, 9:8.8 } as const;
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
    inquiryConversionPending: !sports && !creative,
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
    verifiedAt: "2026-12-09",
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
