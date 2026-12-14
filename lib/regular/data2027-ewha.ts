import type { RegularAdmission } from "./types";

// 2027 이화여자대학교 서울캠퍼스 정시 수능(수능전형) 22개 모집단위.
// 모집단위·모집군·모집인원은 공식 정시모집요강 p.8~9, 반영식·등급표 p.13~15, 학교폭력 기준 p.35 재대조.
// 2026-12-14 공식 입학처 정시 공지 "2027학년도 정시모집 수능 성적 산출 방법 및 탐구영역 변환표준점수표 안내" 게시 확인.
// 첨부 원본의 백분위별 수치 전수 대조·입력과 당해 연도 국어·수학 최고점 확인 전까지 실제 환산은 보류.
const EWHA_SOURCE = "https://admission.ewha.ac.kr/upload/BBS0012/20260901163445DCYX54.PDF";
const EWHA_INQUIRY_SOURCE = "https://admission.ewha.ac.kr/admission/html/regular/notice.asp";
const EWHA_ENGLISH = { 1:100, 2:98, 3:94, 4:88, 5:84, 6:80, 7:76, 8:72, 9:68 } as const;
const EWHA_HISTORY_HUMANITIES = { 1:10, 2:10, 3:10, 4:9.8, 5:9.6, 6:9.4, 7:9.2, 8:9, 9:8.5 } as const;
const EWHA_HISTORY_NATURAL = { 1:10, 2:10, 3:10, 4:10, 5:9.8, 6:9.6, 7:9.4, 8:9.2, 9:8.5 } as const;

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
    ...weights,
    ...(dual ? { alternateWeighting: humanitiesWeights } : {}),
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionPending: true,
    inquiryConversionSourceUrl: EWHA_INQUIRY_SOURCE,
    inquiryTypeBonusRequired: natural || nursingDual,
    inquiryTypeBonusRate: natural ? { "사탐":0, "과탐":0.06, "직탐":0 } : undefined,
    englishGradeTable: EWHA_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: dual ? undefined : natural ? EWHA_HISTORY_NATURAL : EWHA_HISTORY_HUMANITIES,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.10, 2:0.20, 3:0.20, 4:0.40, 5:0.40, 6:0.60, 7:0.60 },
    schoolViolencePenaltyBaseScore: 1000,
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027 이화여대 정시 전체 전형 총점 대비 감점: 1호 10%, 2~3호 각 20%, 4~5호 각 40%, 6~7호 각 60%, 8~9호 부적격. 복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: !dual,
    sourceUrl: EWHA_SOURCE,
    verifiedAt: "2026-12-14",
    note: nursingDual
      ? "간호학부 29명: 인문·자연 두 반영비율로 각각 산출해 높은 점수를 반영. 자연계열 과탐 과목당 변환표준점수 6% 가산의 조건부 분기와 2개 산식의 개별 한국사 점수 적용은 엔진 미지원. 해당 규칙을 임의로 한쪽에 맞추지 않고 한국사표 입력을 보류함. 탐구 변환표·당해 연도 최고점 미확보 및 학교폭력 조치사항 입력 및 복수 조치 적용기준 확인 전 최종 판정 보류."
      : dual
        ? "미래산업약학전공 20명: 인문·자연 두 반영비율로 각각 산출해 높은 점수를 반영. 과탐 가산점은 적용하지 않음(미래산업약학전공은 가산점을 부여하지 않음). 한국사 등급표가 산식별로 달라 현재 엔진에서 동일 점수표로 대체하지 않고 반영을 보류함. 두 산식 모두 당해 연도 최고점과 탐구 변환표준점수표 발표 후 확정 가능하며 학교폭력 입력 미지원으로 최종 판정 보류."
        : natural
          ? "2027 이화여대 자연계열 수능전형: 국어25·수학30·탐구25·영어20. 과학탐구는 과목당 변환표준점수 6% 가산(미래산업약학전공 제외). 공식 탐구 변환표 공지(2026-12-14) 확인. 다만 원본 수치 전수 대조·입력 및 당해 연도 국어·수학·탐구 최고점 확인 전까지 최종 환산 보류. 학교폭력 조치사항 미입력으로 판정 보류."
          : "2027 이화여대 인문계열 수능전형: 국어30·수학30·탐구20·영어20. 탐구 2과목은 백분위 기반 이화 자체 변환표준점수 합산. 공식 탐구 변환표 공지(2026-12-14) 확인. 다만 원본 수치 전수 대조·입력 및 당해 연도 국어·수학 최고점 확인 전까지 최종 환산 보류. 학교폭력 조치사항 미입력으로 판정 보류."
  };
});

if (ewhaAdmissions2027.length !== 22 ||
    ewhaAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 815 ||
    ewhaAdmissions2027.filter(row=>row.group==="가").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 126 ||
    ewhaAdmissions2027.filter(row=>row.group==="나").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 587 ||
    ewhaAdmissions2027.filter(row=>row.group==="다").reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 102) {
  throw new Error("이화여대 2027 정시 수능전형 모집단위·인원 검증 실패");
}
