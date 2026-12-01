import type { RegularAdmission } from "./types";

// 가톨릭대학교 성의교정 2027 정시: 대학 공식 모집단위별 안내
// 탐구 변환표준점수와 한국사 감점표의 상세 규칙은 공식 확정표 확인 전까지 계산 검증을 보류한다.
const CATHOLIC_NURSING_SOURCE = "https://songeui.catholic.ac.kr/nursing/admission/regular.do";
const CATHOLIC_MEDICINE_SOURCE = "https://songeui.catholic.ac.kr/medicine/admission/regular.do";

// 엔진은 등급표 값을 10배하여 최종 가감점으로 반영한다.
// 아래 영어 점수는 공식 등급별 감점(-1, -3, -5, -7, -9, -12, -15, -20)을 그대로 표현한다.
const CATHOLIC_ENGLISH_DEDUCTIONS = {
  1: 0, 2: -0.1, 3: -0.3, 4: -0.5, 5: -0.7,
  6: -0.9, 7: -1.2, 8: -1.5, 9: -2,
} as const;

const common = {
  universityId: "catholic-seongui",
  universityName: "가톨릭대학교(성의교정)",
  region: "서울",
  scoreMetric: "표준점수" as const,
  subjectMetrics: { korean: "표준점수" as const, math: "표준점수" as const, inquiry: "표준점수" as const },
  koreanWeight: 30,
  mathWeight: 40,
  englishWeight: 0,
  inquiryWeight: 30,
  inquirySubjects: 2 as const,
  inquiryAggregation: "sum" as const,
  calculationMode: "normalized-standard-sum" as const,
  finalScoreMultiplier: 5,
  gradeAdjustmentsAfterFinalMultiplier: true,
  englishGradeTable: CATHOLIC_ENGLISH_DEDUCTIONS,
  inquiryConversionRequired: true,
  inquiryConversionPending: true,
  koreanHistoryRequired: true,
  calculationVerified: false,
  benchmarkComparable: false,
  verifiedAt: "2026-12-01",
};

export const catholicSeonguiAdmissions2027: RegularAdmission[] = [
  {
    ...common,
    id: "catholic-seongui-nursing-na",
    department: "간호학과",
    majorGroup: "의약·보건",
    group: "나",
    recruitmentCount: 32,
    sourceUrl: CATHOLIC_NURSING_SOURCE,
    note: "2027 정시 수능(일반전형Ⅰ) 나군 32명. 수능 100%. 국어 표준점수 30%, 수학 표준점수 40%, 탐구 2과목 자체 변환표준점수 합계 30%, 영어·한국사 등급별 감점. 탐구 변환표준점수 및 한국사 상세 감점표 확인 전 계산 판정 보류.",
  },
  {
    ...common,
    id: "catholic-seongui-medicine-ga",
    department: "의예과",
    majorGroup: "의약·보건",
    group: "가",
    recruitmentCount: 37,
    sourceUrl: CATHOLIC_MEDICINE_SOURCE,
    finalScoreMultiplier: 4.75,
    inquiryTypeBonusRequired: true,
    inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
    interviewEvaluationRequired: true,
    interviewEvaluationNote: "의예과 전형총점 중 인·적성 면접 5% 반영. 면접평가 점수 입력 전 최종점수 및 합격판정 보류.",
    note: "2027 정시 수능(일반전형 의예과) 가군 37명. 수능 95% + 인·적성 면접 5%. 국어 표준점수 30%, 수학 표준점수 40%, 탐구 2과목 자체 변환표준점수 합계 30%, 과탐 선택자는 과목당 3% 가산. 영어·한국사 등급별 감점. 탐구 변환표준점수 및 한국사 상세 감점표 확인 전 계산 판정 보류.",
  },
];
