import type { RegularAdmission } from "./types";

const UOS_SOURCE = "https://admission.uos.ac.kr/admissionNew/noticeBoard/list.do?list_id=OB1&menuid=2002004001000000000";
const UOS_INQUIRY_CONVERSION_SOURCE = "https://admission.uos.ac.kr/admissionNew/noticeBoard/view.do?list_id=OB1&menuid=2002004001000000000&seq=1322";
const UOS_SCORE_CALCULATOR_SOURCE = "https://admission.uos.ac.kr/admissionNew/noticeBoard/view.do?list_id=OB1&menuid=2002004001000000000&seq=1324&sort=1";
const UOS_SCORE_CALCULATOR_URL = "https://ipsi1.uwayapply.com/aWk4JkxKXkpwVFRUSm8mZW9MZUo3ZlRm";
const UOS_ENGLISH_I = { 1: 100, 2: 97.33333333333333, 3: 90, 4: 80, 5: 63.33333333333333, 6: 50, 7: 30, 8: 10, 9: 0 } as const;
const UOS_ENGLISH_II = { 1: 100, 2: 97, 3: 92, 4: 80, 5: 65, 6: 50, 7: 30, 8: 10, 9: 0 } as const;
const UOS_ENGLISH_NATURAL = { 1: 100, 2: 97, 3: 90, 4: 80, 5: 65, 6: 50, 7: 30, 8: 10, 9: 0 } as const;
const UOS_ENGLISH_DESIGN = { 1: 100, 2: 97.5, 3: 90, 4: 80, 5: 63.33333333333333, 6: 50, 7: 30, 8: 10, 9: 0 } as const;
const UOS_ENGLISH_SPORTS = { 1: 100, 2: 96.8, 3: 89.6, 4: 80, 5: 63.2, 6: 49.6, 7: 29.6, 8: 9.6, 9: 0 } as const;
// 2027 UOS inquiry conversion values transcribed from the 2026-12-21 admission-office notice attachment (p.3; percentiles 100..0). The university published its score-calculation program on 2026-12-23; direct comparison against that program remains pending.
const UOS_INQUIRY_TABLES = {
  "사탐": Object.fromEntries("68.78,67.40,66.46,65.82,65.29,64.81,64.35,63.95,63.50,63.05,62.70,62.29,61.97,61.66,61.36,61.07,60.76,60.43,60.12,59.86,59.59,59.32,59.05,58.79,58.53,58.26,57.98,57.67,57.33,56.99,56.66,56.34,56.03,55.71,55.40,55.07,54.71,54.38,54.07,53.73,53.42,53.05,52.70,52.35,51.97,51.54,51.09,50.71,50.31,49.98,49.67,49.23,48.88,48.53,48.18,47.84,47.46,47.08,46.68,46.29,45.92,45.54,45.21,44.88,44.52,44.18,43.85,43.49,43.17,42.88,42.59,42.29,42.00,41.69,41.32,40.97,40.61,40.27,39.93,39.65,39.37,39.08,38.82,38.54,38.27,37.99,37.69,37.38,37.08,36.77,36.42,36.10,35.71,35.30,34.89,34.45,34.01,33.47,32.71,31.61,0".split(",").map((n,i)=>[String(100-i),Number(n)])),
  "과탐": Object.fromEntries("69.75,68.48,67.34,66.68,66.16,65.59,65.15,64.65,64.18,63.72,63.33,62.96,62.55,62.20,61.90,61.57,61.24,60.94,60.60,60.29,59.98,59.64,59.32,59.03,58.74,58.42,58.07,57.73,57.32,56.95,56.58,56.21,55.87,55.49,55.11,54.74,54.36,54.02,53.56,53.13,52.72,52.29,51.86,51.32,50.89,50.50,50.14,49.78,49.42,48.97,48.59,48.20,47.86,47.49,47.14,46.82,46.51,46.17,45.85,45.52,45.15,44.79,44.48,44.22,43.94,43.65,43.35,43.05,42.76,42.48,42.20,41.93,41.66,41.38,41.09,40.82,40.59,40.37,40.15,39.91,39.66,39.40,39.17,38.93,38.72,38.51,38.24,37.98,37.74,37.47,37.19,36.92,36.64,36.36,36.02,35.62,35.16,34.41,33.79,32.87,0".split(",").map((n,i)=>[String(100-i),Number(n)])),
  "직탐": Object.fromEntries("69.17,67.98,67.12,66.60,66.06,65.54,65.08,64.65,64.13,63.79,63.45,63.04,62.70,62.29,61.99,61.55,61.04,60.68,60.34,60.01,59.67,59.25,58.91,58.57,58.24,57.90,57.57,57.23,56.89,56.45,55.95,55.58,55.23,54.89,54.36,54.00,53.60,53.20,52.84,52.52,52.20,51.84,51.47,50.95,50.51,50.15,49.84,49.53,49.22,48.92,48.62,48.34,48.01,47.72,47.45,47.19,46.92,46.63,46.36,46.01,45.67,45.31,44.93,44.62,44.32,44.00,43.77,43.53,43.28,43.03,42.80,42.57,42.33,42.10,41.76,41.41,41.06,40.72,40.40,40.11,39.80,39.51,39.25,38.98,38.69,38.43,38.18,37.93,37.66,37.35,37.05,36.60,36.17,35.67,35.26,34.79,34.19,33.64,32.73,31.49,0".split(",").map((n,i)=>[String(100-i),Number(n)])),
} as const;
const UOS_HISTORY = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -4, 7: -6, 8: -8, 9: -10 } as const;
const UOS_SCHOOL_VIOLENCE = "2027 정시 모든 전형: 학교폭력 1~3호 각 1점, 4~5호 각 10점, 6~7호 각 20점, 8~9호 각 30점 감점. 복수 조치사항은 중복 감점하되 최대 30점까지 적용. 사안의 중대성에 따라 입학전형위원회가 정량 감점과 별도로 불합격 또는 합격 취소 등을 결정할 수 있어 위원회 심의 확인 필요.";

// 서울시립대학교 2027 정시 모집요강 및 입학처 공지 확인 (2026-12-23). 12/21 탐구 변환표 안내문과 12/23 수능·학생부 점수 산출 프로그램 공지 게시를 확인했으나, 프로그램 파일과의 실제 점수 대조는 미완료.
// 수록 45개 모집단위 785명: 가군 219명, 나군 566명. 2027 수능 국어·수학 표준점수 최고점 139점을 반영하고, 인문·자연 탐구 변환표준점수는 p.3의 과목 유형별 공식표 및 유형별 최고점으로 계산.
// 학교폭력 1~3호 각 1점, 4~5호 각 10점, 6~7호 각 20점, 8~9호 각 30점 감점. 복수 조치는 중복 감점하되 최대 30점 상한 적용; 위원회 별도 심의 가능.
// 2026학년도 대입정보포털 최종등록자 70% 환산점수.
// 2026·2027 인문계열Ⅰ의 영역별 반영비율, 영어 환산점수, 사탐 2과목 가산, 한국사 감점 및 총점(1,000점)이 일치하는 모집단위만 등록.
// 12/21 공지의 탐구 변환표 값은 데이터에 반영되어 있으나, 12/23 산출 프로그램과의 교차검증 전까지 계산식 검증 완료로 표시하지 않는다. 별도 실기·면접·학생부 입력이 필요한 모집단위는 해당 입력 전 최종 판정을 보류한다.
const UOS_BENCHMARKS_2026: Record<string, Pick<RegularAdmission,
  "benchmarkYear" | "benchmarkCutline70" | "benchmarkTotalScore" | "benchmarkSourceUrl" | "benchmarkComparable" | "benchmarkDepartment"
>> = {
  economics: {
    benchmarkYear: 2026,
    benchmarkCutline70: 908.33,
    benchmarkTotalScore: 1000,
    benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0018541&searchSyr=2026&unvCd=0000040",
    benchmarkComparable: true,
    benchmarkDepartment: "경제학부",
  },
  business: {
    benchmarkYear: 2026,
    benchmarkCutline70: 906.32,
    benchmarkTotalScore: 1000,
    benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0014775&searchSyr=2026&unvCd=0000040",
    benchmarkComparable: true,
    benchmarkDepartment: "경영학부",
  },
  taxation: {
    benchmarkYear: 2026,
    benchmarkCutline70: 907.93,
    benchmarkTotalScore: 1000,
    benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0224815&searchSyr=2026&unvCd=0000040",
    benchmarkComparable: true,
    benchmarkDepartment: "세무학과",
  },
};

const UOS_ROWS = [
  { id: "city-administration", department: "도시행정학과", majorGroup: "경영·경제", recruitmentCount: 14, kind: "humanities1", group: "가" },
  { id: "free-major-humanities", department: "자유전공학부(인문)", majorGroup: "자율전공", recruitmentCount: 53, kind: "humanities1", group: "가" },
  { id: "free-major-natural", department: "자유전공학부(자연)", majorGroup: "자율전공", recruitmentCount: 53, kind: "natural", group: "가" },
  { id: "artificial-intelligence", department: "인공지능학과", majorGroup: "자연·공학", recruitmentCount: 22, kind: "natural", group: "가" },
  { id: "bio-health", department: "첨단융합학부(융합바이오헬스전공)", majorGroup: "자연·공학", recruitmentCount: 2, kind: "natural", group: "가" },
  { id: "intelligent-semiconductor", department: "첨단융합학부(지능형반도체전공)", majorGroup: "자연·공학", recruitmentCount: 10, kind: "natural", group: "가" },
  { id: "economics", department: "경제학부", majorGroup: "경영·경제", recruitmentCount: 32, kind: "humanities1", group: "나" },
  { id: "social-welfare", department: "사회복지학과", majorGroup: "인문·사회", recruitmentCount: 13, kind: "humanities1", group: "나" },
  { id: "taxation", department: "세무학과", majorGroup: "경영·경제", recruitmentCount: 38, kind: "humanities1", group: "나" },
  { id: "business", department: "경영학부", majorGroup: "경영·경제", recruitmentCount: 67, kind: "humanities1", group: "나" },
  { id: "administration", department: "행정학과", majorGroup: "인문·사회", recruitmentCount: 28, kind: "humanities2", group: "나" },
  { id: "international-relations", department: "국제관계학과", majorGroup: "인문·사회", recruitmentCount: 13, kind: "humanities2", group: "나" },
  { id: "english-language", department: "영어영문학과", majorGroup: "인문·어문", recruitmentCount: 8, kind: "humanities2", group: "나" },
  { id: "korean-language", department: "국어국문학과", majorGroup: "인문·어문", recruitmentCount: 8, kind: "humanities2", group: "나" },
  { id: "korean-history", department: "국사학과", majorGroup: "인문·어문", recruitmentCount: 8, kind: "humanities2", group: "나" },
  { id: "philosophy", department: "철학과", majorGroup: "인문·어문", recruitmentCount: 9, kind: "humanities2", group: "나" },
  { id: "chinese-culture", department: "중국어문화학과", majorGroup: "인문·어문", recruitmentCount: 7, kind: "humanities2", group: "나" },
  { id: "urban-sociology", department: "도시사회학과", majorGroup: "인문·사회", recruitmentCount: 14, kind: "humanities2", group: "나" },
  { id: "electronic-electrical-computer", department: "전자전기컴퓨터공학부", majorGroup: "자연·공학", recruitmentCount: 54, kind: "natural", group: "나" },
  { id: "chemical-engineering", department: "화학공학과", majorGroup: "자연·공학", recruitmentCount: 15, kind: "natural", group: "나" },
  { id: "mechanical-information", department: "기계정보공학과", majorGroup: "자연·공학", recruitmentCount: 12, kind: "natural", group: "나" },
  { id: "advanced-materials", department: "신소재공학과", majorGroup: "자연·공학", recruitmentCount: 22, kind: "natural", group: "나" },
  { id: "civil-engineering", department: "토목공학과", majorGroup: "자연·공학", recruitmentCount: 12, kind: "natural", group: "나" },
  { id: "mathematics", department: "수학과", majorGroup: "자연·공학", recruitmentCount: 11, kind: "natural", group: "나" },
  { id: "statistics", department: "통계학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "physics", department: "물리학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "life-science", department: "생명과학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "natural", group: "나" },
  { id: "environment-horticulture", department: "환경원예학과", majorGroup: "자연·공학", recruitmentCount: 9, kind: "natural", group: "나" },
  { id: "convergence-applied-chemistry", department: "융합응용화학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "architecture-engineering", department: "건축학부(건축공학전공)", majorGroup: "자연·공학", recruitmentCount: 12, kind: "natural", group: "나" },
  { id: "architecture", department: "건축학부(건축학전공)", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "urban-engineering", department: "도시공학과", majorGroup: "자연·공학", recruitmentCount: 9, kind: "natural", group: "나" },
  { id: "transportation-engineering", department: "교통공학과", majorGroup: "자연·공학", recruitmentCount: 5, kind: "natural", group: "나" },
  { id: "landscape-architecture", department: "조경학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "environmental-engineering", department: "환경공학부", majorGroup: "자연·공학", recruitmentCount: 27, kind: "natural", group: "나" },
  { id: "geospatial-information", department: "공간정보공학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural", group: "나" },
  { id: "computer-science", department: "컴퓨터과학부", majorGroup: "컴퓨터·소프트웨어", recruitmentCount: 20, kind: "natural", group: "나" },
  { id: "advanced-ai", department: "첨단융합학부(첨단인공지능전공)", majorGroup: "자연·공학", recruitmentCount: 3, kind: "natural", group: "나" },
  { id: "sports-science", department: "스포츠과학과", majorGroup: "체능", recruitmentCount: 30, kind: "sports", group: "나" },
  { id: "visual-design", department: "디자인학과(시각디자인전공)", majorGroup: "예체능·디자인", recruitmentCount: 15, kind: "design", group: "가" },
  { id: "industrial-design", department: "디자인학과(산업디자인전공)", majorGroup: "예체능·디자인", recruitmentCount: 14, kind: "design", group: "가" },
  { id: "sculpture", department: "조각학과", majorGroup: "예체능·조각", recruitmentCount: 36, kind: "sculpture", group: "가" },
  { id: "music-composition", department: "음악학과(작곡전공)", majorGroup: "음악", recruitmentCount: 4, kind: "music", group: "나" },
  { id: "music-piano", department: "음악학과(피아노전공)", majorGroup: "음악", recruitmentCount: 8, kind: "music", group: "나" },
  { id: "music-orchestral", department: "음악학과(관현악전공)", majorGroup: "음악", recruitmentCount: 10, kind: "music", group: "나" },
] as const;

export const uosAdmissions2027: RegularAdmission[] = UOS_ROWS.map((row) => {
  const typeI = row.kind === "humanities1";
  const typeII = row.kind === "humanities2";
  const natural = row.kind === "natural";
  const sports = row.kind === "sports";
  const design = row.kind === "design";
  const sculpture = row.kind === "sculpture";
  const music = row.kind === "music";
  const practical = sports || design || sculpture || music;
  const inquiryRequired = typeI || typeII || natural || design || sculpture;
  const weights = typeI
    ? { koreanWeight: 35, mathWeight: 35, englishWeight: 15, inquiryWeight: 15 }
    : typeII
      ? { koreanWeight: 35, mathWeight: 25, englishWeight: 20, inquiryWeight: 20 }
      : natural
        ? { koreanWeight: 30, mathWeight: 40, englishWeight: 10, inquiryWeight: 20 }
        : sports
          ? { koreanWeight: 40, mathWeight: 35, englishWeight: 25, inquiryWeight: 0 }
          : design
            ? { koreanWeight: 50, mathWeight: 0, englishWeight: 30, inquiryWeight: 20 }
            : sculpture
              ? { koreanWeight: 40, mathWeight: 0, englishWeight: 40, inquiryWeight: 20 }
              : { koreanWeight: 50, mathWeight: 0, englishWeight: 50, inquiryWeight: 0 };
  const englishTable = typeI || music ? UOS_ENGLISH_I : typeII ? UOS_ENGLISH_II : natural ? UOS_ENGLISH_NATURAL : sports ? UOS_ENGLISH_SPORTS : UOS_ENGLISH_DESIGN;
  const inquiryBonus = typeI
    ? { 사탐: 0.03, 과탐: 0, 직탐: 0 }
    : natural
      ? { 사탐: 0, 과탐: 0.03, 직탐: 0 }
      : undefined;
  const multiplier = sports ? 500 : design ? 400 : sculpture || music ? 300 : 1000;
  const interview = design || sculpture;
  const studentRecordWeight = sports ? 20 : music ? 10 : 0;
  const practicalNote = sports
    ? "스포츠과학과: 1단계 수능 100%(4배수), 2단계 수능 50%+학생부 20%+실기 30%. 실기·학생부 점수 미입력."
    : design
      ? "디자인학과: 1단계 수능 100%(6배수), 2단계 수능 40%+실기 50%+면접 10%. 실기·면접 점수 미입력."
      : sculpture
        ? "조각학과: 1단계 수능 100%(4배수), 2단계 수능 30%+실기 50%+면접 20%. 실기·면접 점수 미입력."
        : music
          ? "음악학과: 수능 30%+실기 60%+학생부 10%. 세부전공 실기 및 학생부 점수 미입력."
          : undefined;
  return {
    id: `uos-seoul-${row.group}-${row.id}`,
    universityId: "uos-seoul",
    universityName: "서울시립대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: design || sculpture ? "백분위" : "표준점수" },
    ...weights,
    inquirySubjects: inquiryRequired ? 2 : 1,
    inquiryAggregation: design || sculpture ? "mean" : "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { ...(weights.koreanWeight > 0 ? { korean: 139 } : {}), ...(weights.mathWeight > 0 ? { math: 139 } : {}) },
    finalScoreMultiplier: multiplier,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: inquiryRequired && !design && !sculpture,
    inquiryConversionPending: false,
    ...(inquiryRequired && !design && !sculpture ? { inquiryConversionTablesByType: UOS_INQUIRY_TABLES, inquiryConversionMaximaByType: { 사탐: 68.78, 과탐: 69.75, 직탐: 69.17 }, inquiryConversionSourceUrl: UOS_INQUIRY_CONVERSION_SOURCE } : {}),
    inquiryTypeBonusRequired: Boolean(inquiryBonus),
    inquiryTypeBonusRate: inquiryBonus,
    inquiryBonusRequiresSameType: typeI ? "사탐" : natural ? "과탐" : undefined,
    englishGradeTable: englishTable,
    // All official English tables below are already normalized to a 100-point scale.
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: UOS_HISTORY,
    studentRecordWeight,
    curriculumEvaluationRequired: studentRecordWeight > 0,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:1, 2:1, 3:1, 4:10, 5:10, 6:20, 7:20, 8:30, 9:30 },
    schoolViolencePenaltyCap: 30,
    schoolViolenceMultipleActionHandlingRequired: false,
    schoolViolenceCommitteeReviewRequired: true,
    schoolViolencePenaltyNote: UOS_SCHOOL_VIOLENCE,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practicalNote,
    additionalEligibilityRequired: interview,
    additionalEligibilityNote: design ? "디자인학과 2단계 면접 10점 필수. 면접 미응시 시 불합격." : sculpture ? "조각학과 2단계 면접 20점 필수. 면접 미응시 시 불합격." : undefined,
    calculationVerified: false,
    ...(UOS_BENCHMARKS_2026[row.id] ?? {}),
    benchmarkComparable: UOS_BENCHMARKS_2026[row.id]?.benchmarkComparable ?? false,
    note: `2027 서울시립대 정시 일반전형 ${row.group}군 ${row.recruitmentCount}명. ${typeI ? "인문계열Ⅰ 국35·수35·영15·탐15, 사탐 2과목 모두 선택 시 탐구 산출점수 3% 가산." : typeII ? "인문계열Ⅱ 국35·수25·영20·탐20." : natural ? "자연계열 국30·수40·영10·탐20, 과탐 2과목 모두 선택 시 탐구 산출점수 3% 가산." : sports ? "스포츠과학과 수능 50%+학생부20%+실기30%." : design ? "디자인학과 수능40%+실기50%+면접10%." : sculpture ? "조각학과 수능30%+실기50%+면접20%." : "음악학과 수능30%+실기60%+학생부10%."} 국어·수학 표준점수는 2027 수능 확정 최고점 139점 대비 비율, 인문·자연 탐구 변환표준점수는 2027 공식표를 과목 유형별로 적용. 영어 등급 및 한국사 감점 반영. 학교폭력 조치사항 입력 및 위원회 심의 여부 확인, 학생부·실기·면접 자료 미입력으로 최종 판정 보류.`,
    sourceUrl: UOS_SOURCE,
    scoreCalculatorSourceUrl: UOS_SCORE_CALCULATOR_URL,
    verifiedAt: "2026-12-23",
  };
});

if (uosAdmissions2027.length !== 45 || uosAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 785 ||
    uosAdmissions2027.filter((row) => row.group === "가").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 219 ||
    uosAdmissions2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 566) {
  throw new Error("서울시립대 2027 정시 일반전형 모집단위·인원 검증 실패");
}
