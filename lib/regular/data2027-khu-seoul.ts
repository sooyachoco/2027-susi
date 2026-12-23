import type { RegularAdmission } from "./types";
import { KHU_INQUIRY_CONVERSION_2027, KHU_INQUIRY_CONVERSION_SOURCE_2027 } from "./data2027-khu-inquiry";

// 2027학년도 경희대학교 서울캠퍼스 정시 일반전형 모집단위. 2026-12-18 입학처가 공개한 전체계열 탐구 변환표를 2026-12-19 전 구간 대조해 반영.
// 모집인원은 2027 정시 신입생 모집요강 p.16~17 기준(수시 이월 전).
// 수능위주 일반 890명 + 실기위주 일반 167명 = 1,057명.
// 학교폭력 조치사항과 탐구 변환표 등 미확정 입력이 있어 최종 환산은 보류한다.
const KHU_SEOUL_SOURCE = "https://iphak.khu.ac.kr/detail.do?board_seq=19895";
const KHU_ENGLISH = { 1:0, 2:0, 3:-2, 4:-4, 5:-8, 6:-12, 7:-18, 8:-24, 9:-30 } as const;
const KHU_HISTORY = { 1:0, 2:0, 3:0, 4:0, 5:-2, 6:-4, 7:-8, 8:-14, 9:-20 } as const;
const KHU_SEOUL_ROWS = [
  {
    "key": "ga-autonomous",
    "department": "자율전공학부",
    "group": "가",
    "recruitmentCount": 66,
    "field": "social"
  },
  {
    "key": "ga-korean-language-literature",
    "department": "국어국문학과",
    "group": "가",
    "recruitmentCount": 17,
    "field": "humanities"
  },
  {
    "key": "ga-english-literature",
    "department": "영어영문학과",
    "group": "가",
    "recruitmentCount": 20,
    "field": "humanities"
  },
  {
    "key": "ga-history",
    "department": "사학과",
    "group": "가",
    "recruitmentCount": 12,
    "field": "humanities"
  },
  {
    "key": "ga-philosophy",
    "department": "철학과",
    "group": "가",
    "recruitmentCount": 14,
    "field": "humanities"
  },
  {
    "key": "ga-political-science",
    "department": "정치외교학과",
    "group": "가",
    "recruitmentCount": 16,
    "field": "social"
  },
  {
    "key": "ga-public-administration",
    "department": "행정학과",
    "group": "가",
    "recruitmentCount": 29,
    "field": "social"
  },
  {
    "key": "ga-sociology",
    "department": "사회학과",
    "group": "가",
    "recruitmentCount": 14,
    "field": "social"
  },
  {
    "key": "ga-economics",
    "department": "경제학과",
    "group": "가",
    "recruitmentCount": 44,
    "field": "social"
  },
  {
    "key": "ga-trade",
    "department": "무역학과",
    "group": "가",
    "recruitmentCount": 33,
    "field": "social"
  },
  {
    "key": "ga-media",
    "department": "미디어학과",
    "group": "가",
    "recruitmentCount": 24,
    "field": "social"
  },
  {
    "key": "ga-business-accounting",
    "department": "경영회계계열(경영학과·회계학과)",
    "group": "가",
    "recruitmentCount": 122,
    "field": "social"
  },
  {
    "key": "ga-big-data",
    "department": "빅데이터응용학과",
    "group": "가",
    "recruitmentCount": 12,
    "field": "social"
  },
  {
    "key": "ga-hospitality-management",
    "department": "Hospitality경영학과",
    "group": "가",
    "recruitmentCount": 44,
    "field": "social"
  },
  {
    "key": "ga-culinary-food-design",
    "department": "조리&푸드디자인학과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "social"
  },
  {
    "key": "ga-tourism-entertainment",
    "department": "관광·엔터테인먼트학부(관광학과·문화엔터테인먼트학과)",
    "group": "가",
    "recruitmentCount": 26,
    "field": "social"
  },
  {
    "key": "ga-global-hospitality-tourism",
    "department": "글로벌Hospitality·관광학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "social"
  },
  {
    "key": "ga-child-family",
    "department": "아동가족학과",
    "group": "가",
    "recruitmentCount": 11,
    "field": "humanities"
  },
  {
    "key": "ga-housing",
    "department": "주거환경학과",
    "group": "가",
    "recruitmentCount": 17,
    "field": "humanities"
  },
  {
    "key": "ga-clothing",
    "department": "의상학과",
    "group": "가",
    "recruitmentCount": 16,
    "field": "humanities"
  },
  {
    "key": "ga-geography-humanities",
    "department": "지리학과(인문)",
    "group": "가",
    "recruitmentCount": 13,
    "field": "social"
  },
  {
    "key": "ga-food-nutrition",
    "department": "식품영양학과",
    "group": "가",
    "recruitmentCount": 15,
    "field": "natural"
  },
  {
    "key": "ga-mathematics",
    "department": "수학과",
    "group": "가",
    "recruitmentCount": 19,
    "field": "natural"
  },
  {
    "key": "ga-physics",
    "department": "물리학과",
    "group": "가",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "ga-chemistry",
    "department": "화학과",
    "group": "가",
    "recruitmentCount": 13,
    "field": "natural"
  },
  {
    "key": "ga-biology",
    "department": "생물학과",
    "group": "가",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "ga-geography-natural",
    "department": "지리학과(자연)",
    "group": "가",
    "recruitmentCount": 13,
    "field": "natural"
  },
  {
    "key": "ga-herbal-pharmacy",
    "department": "한약학과",
    "group": "가",
    "recruitmentCount": 21,
    "field": "natural"
  },
  {
    "key": "ga-pharmaceutical-science",
    "department": "약과학과",
    "group": "가",
    "recruitmentCount": 9,
    "field": "natural"
  },
  {
    "key": "ga-nursing",
    "department": "간호학과",
    "group": "가",
    "recruitmentCount": 40,
    "field": "natural"
  },
  {
    "key": "ga-composition",
    "department": "작곡과",
    "group": "가",
    "recruitmentCount": 16,
    "field": "arts-practical"
  },
  {
    "key": "ga-vocal-male",
    "department": "성악과(남자)",
    "group": "가",
    "recruitmentCount": 17,
    "field": "arts-practical"
  },
  {
    "key": "ga-vocal-female",
    "department": "성악과(여자)",
    "group": "가",
    "recruitmentCount": 16,
    "field": "arts-practical"
  },
  {
    "key": "ga-instrumental",
    "department": "기악과",
    "group": "가",
    "recruitmentCount": 73,
    "field": "arts-practical"
  },
  {
    "key": "na-korean-medicine-humanities",
    "department": "한의예과(인문)",
    "group": "나",
    "recruitmentCount": 13,
    "field": "social"
  },
  {
    "key": "na-medicine",
    "department": "의예과",
    "group": "나",
    "recruitmentCount": 55,
    "field": "natural"
  },
  {
    "key": "na-korean-medicine-natural",
    "department": "한의예과(자연)",
    "group": "나",
    "recruitmentCount": 39,
    "field": "natural"
  },
  {
    "key": "na-dentistry",
    "department": "치의예과",
    "group": "나",
    "recruitmentCount": 40,
    "field": "natural"
  },
  {
    "key": "na-pharmacy",
    "department": "약학과",
    "group": "나",
    "recruitmentCount": 20,
    "field": "natural"
  },
  {
    "key": "na-fine-art-korean-painting",
    "department": "미술대학 한국화",
    "group": "나",
    "recruitmentCount": 12,
    "field": "arts-practical"
  },
  {
    "key": "na-fine-art-painting",
    "department": "미술대학 회화",
    "group": "나",
    "recruitmentCount": 22,
    "field": "arts-practical"
  },
  {
    "key": "na-fine-art-sculpture",
    "department": "미술대학 조소",
    "group": "나",
    "recruitmentCount": 11,
    "field": "arts-practical"
  }
] as const;

export const khuSeoulAdmissions2027: RegularAdmission[] = KHU_SEOUL_ROWS.map((row) => {
  const humanities = row.field === "humanities";
  const social = row.field === "social";
  const natural = row.field === "natural";
  const practical = row.field === "arts-practical";
  const arts = row.field.startsWith("arts-");
  const weights = humanities
    ? { koreanWeight:40, mathWeight:25, englishWeight:0, inquiryWeight:35 }
    : social
      ? { koreanWeight:35, mathWeight:35, englishWeight:0, inquiryWeight:30 }
      : natural
        ? { koreanWeight:25, mathWeight:40, englishWeight:0, inquiryWeight:35 }
        : { koreanWeight:60, mathWeight:0, englishWeight:0, inquiryWeight:40 };
  return {
    id: `khu-seoul-${row.key}`,
    universityId: "khu-seoul",
    universityName: "경희대학교(서울)",
    region: "서울",
    department: row.department,
    majorGroup: natural ? "자연·공학" : arts ? "예체능" : social ? "사회·상경" : "인문·어문",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    ...weights,
    inquirySubjects: (arts ? 1 : 2) as 1 | 2,
    inquiryAggregation: arts ? "best" : "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 3,
    finalScoreMultiplier: 1,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionTable: KHU_INQUIRY_CONVERSION_2027,
    inquiryConversionSourceUrl: KHU_INQUIRY_CONVERSION_SOURCE_2027,
    inquiryConversionPending: false,
    inquiryTypeBonusRequired: natural,
    inquiryTypeBonusPerSubject: natural ? { "과탐":4 } : undefined,
    englishGradeTable: KHU_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: KHU_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.01, 3:0.01, 4:0.05, 5:0.05, 6:0.20, 7:0.20, 8:0.40 },
    schoolViolencePenaltyBaseScore: practical ? 1000 : 600,
    schoolViolenceDisqualificationLevels: [9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027 경희대 서울 정시: 수능위주 총점 600점·실기위주 총점 1,000점 기준. 1~3호 각 1%, 4~5호 각 5%, 6~7호 각 20%, 8호 40% 감점, 9호 결격. 복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practical
      ? row.key.startsWith("ga-")
        ? "음악대학 실기위주 일반전형. 모집요강의 실기 배점 및 수능·실기 세부 환산점수 확인 전 최종 판정 보류."
        : "미술대학 실기위주 일반전형. 실기점수 및 세부 환산점수 입력 전 최종 판정 보류."
      : undefined,
    calculationVerified: false,
    sourceUrl: KHU_SEOUL_SOURCE,
    verifiedAt: "2026-12-22",
    note: practical
      ? "2027 경희대 서울캠퍼스 실기위주 일반전형. 2026-12-18 입학처 공개 2027 탐구 변환표를 반영했으나 실기평가 및 학교폭력 조치 반영 미확인으로 최종 판정 보류."
      : natural
        ? "2027 경희대 서울캠퍼스 자연계열: 국어25·수학40·탐구35, 과탐 응시자는 변환표준점수에 과목당 4점 가산. 2026-12-18 공개된 2027 전체계열 탐구 변환표(백분위 100~0, 101개)를 반영. 과탐 과목별 4점 가산 규칙은 별도 적용하며 학교폭력 조치사항 입력 전 최종 판정 보류."
        : humanities
          ? "2027 경희대 서울캠퍼스 인문계열: 국어40·수학25·탐구35. 2026-12-18 공개된 2027 전체계열 탐구 변환표(백분위 100~0, 101개)를 반영. 학교폭력 조치사항 입력 전 최종 판정 보류."
          : "2027 경희대 서울캠퍼스 사회계열: 국어35·수학35·탐구30. 2026-12-18 공개된 2027 전체계열 탐구 변환표(백분위 100~0, 101개)를 반영. 학교폭력 조치사항 입력 전 최종 판정 보류."
  };
});

if (khuSeoulAdmissions2027.length !== 42 ||
    khuSeoulAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 1057 ||
    khuSeoulAdmissions2027.filter(row=>row.group==="가").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 845 ||
    khuSeoulAdmissions2027.filter(row=>row.group==="나").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 212) {
  throw new Error("경희대 서울캠퍼스 2027 정시 모집단위·인원 검증 실패");
}
