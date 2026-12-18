import type { RegularAdmission } from "./types";

// 2027 이화여자대학교 서울캠퍼스 정시 수능(수능전형) 22개 모집단위.
// 모집단위·모집군·모집인원은 공식 정시모집요강 p.8~9, 반영식·등급표 p.13~15, 학교폭력 기준 p.35 재대조.
// 2026-12-14 공식 입학처 정시 공지 "2027학년도 정시모집 수능 성적 산출 방법 및 탐구영역 변환표준점수표 안내" 게시 확인.
// 공식 PDF의 사탐·과탐 변환표 101개 값과 계열별 최고점을 전수 입력. 국어·수학 최고점 139 및 공식 산식 예시까지 회귀검증.
const EWHA_SOURCE = "https://admission.ewha.ac.kr/upload/BBS0012/20260901163445DCYX54.PDF";
const EWHA_INQUIRY_SOURCE = "https://admission.ewha.ac.kr/upload/BBS0004/20261214161257P769KT.PDF";
const EWHA_ENGLISH = { 1:100, 2:98, 3:94, 4:88, 5:84, 6:80, 7:76, 8:72, 9:68 } as const;
const EWHA_HISTORY_HUMANITIES = { 1:10, 2:10, 3:10, 4:9.8, 5:9.6, 6:9.4, 7:9.2, 8:9, 9:8.5 } as const;
const EWHA_HISTORY_NATURAL = { 1:10, 2:10, 3:10, 4:10, 5:9.8, 6:9.6, 7:9.4, 8:9.2, 9:8.5 } as const;

// 2026.12.14 이화여대 공식 변환표 PDF의 백분위 100→0 전수 전사.
const EWHA_SOCIAL_CONVERSION_VALUES = [
68.78,67.94,67.04,66.39,65.86,65.38,64.91,64.51,64.05,63.60,63.25,62.83,62.51,62.20,61.90,61.60,61.29,60.98,60.67,60.41,60.13,59.85,59.57,59.30,59.04,58.77,58.49,58.17,57.83,57.49,57.15,56.83,56.52,56.20,55.88,55.55,55.19,54.85,54.54,54.20,53.89,53.51,53.16,52.81,52.42,51.99,51.54,51.15,50.75,50.42,50.10,49.66,49.31,48.95,48.60,48.26,47.87,47.49,47.09,46.69,46.32,45.94,45.60,45.27,44.91,44.57,44.23,43.87,43.55,43.25,42.96,42.66,42.37,42.05,41.68,41.33,40.96,40.62,40.28,40.00,39.71,39.42,39.16,38.88,38.60,38.32,38.02,37.71,37.40,37.09,36.74,36.41,36.02,35.61,35.19,34.81,34.35,33.78,33.00,31.89,30.33
] as const;
const EWHA_SCIENCE_CONVERSION_VALUES = [
69.75,69.00,67.88,67.22,66.69,66.14,65.71,65.21,64.72,64.23,63.84,63.47,63.05,62.70,62.40,62.06,61.73,61.43,61.11,60.81,60.50,60.14,59.80,59.50,59.21,58.89,58.54,58.19,57.78,57.41,57.03,56.66,56.32,55.94,55.55,55.18,54.80,54.45,53.99,53.56,53.14,52.71,52.28,51.73,51.32,50.95,50.58,50.20,49.82,49.37,48.99,48.61,48.26,47.90,47.54,47.21,46.88,46.54,46.22,45.89,45.51,45.15,44.84,44.57,44.29,44.00,43.70,43.40,43.10,42.82,42.54,42.27,41.99,41.71,41.42,41.15,40.92,40.69,40.47,40.23,39.98,39.72,39.48,39.24,39.03,38.82,38.55,38.28,38.04,37.77,37.49,37.22,36.93,36.65,36.31,35.91,35.44,34.69,34.06,33.13,30.75
] as const;
const EWHA_INQUIRY_CONVERSION_TABLES: Partial<Record<"사탐" | "과탐" | "직탐", Record<string, number>>> = {
  "사탐": Object.fromEntries(EWHA_SOCIAL_CONVERSION_VALUES.map((value, index) => [String(100-index), value])),
  "과탐": Object.fromEntries(EWHA_SCIENCE_CONVERSION_VALUES.map((value, index) => [String(100-index), value])),
};

const EWHA_ROWS = [
  {
    "key": "ga-elementary-education",
    "department": "초등교육과",
    "majorGroup": "사범·교육",
    "group": "가",
    "recruitmentCount": 16,
    "field": "humanities"
  },
  {
    "key": "ga-korean-education",
    "department": "국어교육과",
    "majorGroup": "사범·교육",
    "group": "가",
    "recruitmentCount": 12,
    "field": "humanities"
  },
  {
    "key": "ga-math-education",
    "department": "수학교육과",
    "majorGroup": "사범·교육",
    "group": "가",
    "recruitmentCount": 13,
    "field": "natural"
  },
  {
    "key": "ga-pharmacy",
    "department": "약학부 약학전공",
    "majorGroup": "약학",
    "group": "가",
    "recruitmentCount": 65,
    "field": "natural"
  },
  {
    "key": "ga-future-pharmacy",
    "department": "약학부 미래산업약학전공",
    "majorGroup": "약학",
    "group": "가",
    "recruitmentCount": 20,
    "field": "dual"
  },
  {
    "key": "na-integrated-humanities",
    "department": "계열별 통합선발(인문계열)",
    "majorGroup": "인문·사회",
    "group": "나",
    "recruitmentCount": 174,
    "field": "humanities"
  },
  {
    "key": "na-integrated-natural",
    "department": "계열별 통합선발(자연계열)",
    "majorGroup": "자연·공학",
    "group": "나",
    "recruitmentCount": 149,
    "field": "natural"
  },
  {
    "key": "na-intelligent-semiconductor",
    "department": "융합전자반도체공학부 지능형반도체공학전공",
    "majorGroup": "자연·공학",
    "group": "나",
    "recruitmentCount": 37,
    "field": "natural"
  },
  {
    "key": "na-education",
    "department": "교육학과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 12,
    "field": "humanities"
  },
  {
    "key": "na-early-childhood",
    "department": "유아교육과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 16,
    "field": "humanities"
  },
  {
    "key": "na-educational-technology",
    "department": "교육공학과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 14,
    "field": "humanities"
  },
  {
    "key": "na-special-education",
    "department": "특수교육과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 15,
    "field": "humanities"
  },
  {
    "key": "na-english-education",
    "department": "영어교육과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 18,
    "field": "humanities"
  },
  {
    "key": "na-social-studies-education",
    "department": "사회과교육과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 35,
    "field": "humanities"
  },
  {
    "key": "na-science-education",
    "department": "과학교육과",
    "majorGroup": "사범·교육",
    "group": "나",
    "recruitmentCount": 43,
    "field": "natural"
  },
  {
    "key": "na-medicine-humanities",
    "department": "의예과(인문)",
    "majorGroup": "의약학",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "na-medicine-natural",
    "department": "의예과(자연)",
    "majorGroup": "의약학",
    "group": "나",
    "recruitmentCount": 45,
    "field": "natural"
  },
  {
    "key": "na-brain-cognitive-humanities",
    "department": "뇌·인지과학부(인문)",
    "majorGroup": "자연·공학",
    "group": "나",
    "recruitmentCount": 5,
    "field": "humanities"
  },
  {
    "key": "na-brain-cognitive-natural",
    "department": "뇌·인지과학부(자연)",
    "majorGroup": "자연·공학",
    "group": "나",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "na-nursing-dual",
    "department": "간호학부",
    "majorGroup": "보건",
    "group": "다",
    "recruitmentCount": 29,
    "field": "dual-nursing"
  },
  {
    "key": "da-ai-data-humanities",
    "department": "인공지능데이터사이언스학부(인문)",
    "majorGroup": "자연·공학",
    "group": "다",
    "recruitmentCount": 22,
    "field": "humanities"
  },
  {
    "key": "da-ai-data-natural",
    "department": "인공지능데이터사이언스학부(자연)",
    "majorGroup": "자연·공학",
    "group": "다",
    "recruitmentCount": 51,
    "field": "natural"
  }
] as const;

export const ewhaAdmissions2027: RegularAdmission[] = EWHA_ROWS.map((row) => {
  const natural = row.field === "natural";
  const dual = row.field === "dual" || row.field === "dual-nursing";
  const nursingDual = row.field === "dual-nursing";
  const humanitiesWeights = { koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 };
  const naturalWeights = { koreanWeight:25, mathWeight:30, englishWeight:20, inquiryWeight:25 };
  const weights = natural || row.field === "dual" || nursingDual ? naturalWeights : humanitiesWeights;
  return {
    id: `ewha-seoul-${row.key}`,
    universityId: "ewha-seoul",
    universityName: "이화여자대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"표준점수" },
    // 공식 산출 예시의 국어·수학 최고 표준점수 139점을 모집단위 설정에 고정한다.
    subjectMaximumScores: { korean:139, math:139 },
    ...weights,
    ...(dual ? { alternateWeighting: humanitiesWeights, alternateKoreanHistoryGradePoints: EWHA_HISTORY_HUMANITIES } : {}),
    ...(nursingDual ? { alternateInquiryTypeBonusRate: { "사탐":0, "과탐":0, "직탐":0 } } : {}),
    ...(row.key === "na-education" ? { benchmarkYear: 2026, benchmarkCutline70: 920.82, benchmarkTotalScore: 1000, benchmarkScoreComponent: "baseScore" as const, benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0016111&searchSyr=2026&unvCd=0000163", benchmarkComparable: true, benchmarkDepartment: "교육학과" } : {}),
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionPending: false,
    inquiryConversionTablesByType: EWHA_INQUIRY_CONVERSION_TABLES,
    inquiryConversionMaximaByType: { "사탐":68.78, "과탐":69.75 },
    inquiryConversionSourceUrl: EWHA_INQUIRY_SOURCE,
    inquiryTypeBonusRequired: natural || nursingDual,
    inquiryTypeBonusRate: natural || nursingDual ? { "사탐":0, "과탐":0.06, "직탐":0 } : undefined,
    englishGradeTable: EWHA_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: dual ? EWHA_HISTORY_NATURAL : natural ? EWHA_HISTORY_NATURAL : EWHA_HISTORY_HUMANITIES,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.10, 2:0.20, 3:0.20, 4:0.40, 5:0.40, 6:0.60, 7:0.60 },
    schoolViolencePenaltyBaseScore: 1000,
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027 이화여대 정시 전체 전형 총점 대비 감점: 1호 10%, 2~3호 각 20%, 4~5호 각 40%, 6~7호 각 60%, 8~9호 부적격. 복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: true,
    sourceUrl: EWHA_SOURCE,
    verifiedAt: "2026-12-18",
    note: nursingDual
      ? "간호학부 29명: 인문·자연 반영비율로 각각 계산하고, 자연 산식에만 과탐 과목당 변환표준점수 6% 가산을 적용한다. 대체 산식별 한국사 점수까지 포함한 공식 예시 933.88721점을 재현했다. 복수 학교폭력 조치 적용 방식은 별도 명시가 없어 복수 입력 시 최종 판정 보류."
      : dual
        ? "미래산업약학전공 20명: 인문·자연 반영비율과 계열별 한국사 점수를 각각 적용한 뒤 최종 점수가 높은 산식을 선택한다. 이 전공에는 과탐 6% 가산점을 적용하지 않으며, 공식 예시 926.92807점을 재현했다. 복수 학교폭력 조치 적용 방식은 별도 명시가 없어 복수 입력 시 최종 판정 보류."
        : natural
          ? "2027 이화여대 자연계열 수능전형: 국어25·수학30·탐구25·영어20. 과학탐구는 과목당 변환표준점수 6% 가산(미래산업약학전공 제외). 공식 탐구 변환표 101개 값과 사탐 68.78·과탐 69.75 최고점 전수 입력. 국어·수학 최고점 139 및 공식 산식 예시 대조 완료. 학교폭력 조치사항 입력 및 복수 조치 적용기준 확인 전 개인별 판정 보류."
          : "2027 이화여대 인문계열 수능전형: 국어30·수학30·탐구20·영어20. 탐구 2과목은 백분위 기반 이화 자체 변환표준점수 합산. 공식 변환표 101개 값과 사탐 68.78·과탐 69.75 최고점 전수 입력. 국어·수학 최고점 139 및 공식 산식 예시 924.03742 재현 완료. 학교폭력 조치사항 입력 및 복수 조치 적용기준 확인 전 개인별 판정 보류."
  };
});

if (ewhaAdmissions2027.length !== 22 ||
    ewhaAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 815 ||
    ewhaAdmissions2027.filter(row=>row.group==="가").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 126 ||
    ewhaAdmissions2027.filter(row=>row.group==="나").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 587 ||
    ewhaAdmissions2027.filter(row=>row.group==="다").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 102) {
  throw new Error("이화여대 2027 정시 수능전형 모집단위·인원 검증 실패");
}
