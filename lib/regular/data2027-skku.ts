import type { RegularAdmission } from "./types";

// 2027 정시 최종 공식 모집요강 및 2026-12-28 입학처 「수능 성적 반영방법」 공지 PDF. 탐구표·영어표는 12/28 자료 기준.
const SKKU_SOURCE = "https://admission.skku.edu/common/download.php?fname=%5B%EC%84%B1%EA%B7%A0%EA%B4%80%EB%8C%80%ED%95%99%EA%B5%90%5D+2027%ED%95%99%EB%85%84%EB%8F%84+%EC%A0%95%EC%8B%9C+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf&fpath=guide%2F2026121116164282B5CR.pdf";
const SKKU_HISTORY = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -1, 6: -2, 7: -5, 8: -10, 9: -20 } as const;
const SKKU_SCHOOL_VIOLENCE = "학교폭력 조치사항: 1호 100점 감점, 2~9호는 전형 총점 0점 처리. 지원자별 조치사항 입력 전 최종 판정 보류.";

// 2027 성균관대 정시 수능위주 일반전형. 학생부위주 사범계열·정원외 특별전형은 제외.
// 공식 모집요강 p.65~66의 캠퍼스별 학과 안내 기준: 서울·수원·통합 모집을 구분한다.
const SKKU_REGION_BY_ID: Record<string, string> = {
  "free-major": "서울·경기",
  "social-science": "서울", "humanities": "서울", "business": "서울",
  "global-leader": "서울", "global-economics": "서울", "global-business": "서울",
  "clothing": "서울", "video": "서울", "global-convergence": "서울",
  "oriental-painting": "서울", "western-painting": "서울", "design": "서울",
  "natural-science": "경기", "electronic-electrical": "경기", "engineering": "경기",
  "computer-science": "경기", "semiconductor-system": "경기", "intelligent-software": "경기",
  "battery": "경기", "global-biomedical": "경기", "semiconductor-convergence": "경기",
  "energy": "경기", "quantum-information": "경기", "bio-pharma-regulatory": "경기",
  "artificial-intelligence": "경기", "pharmacy": "경기", "medicine": "경기",
  "construction-environment": "경기", "sports-science": "경기",
};
const SKKU_FIXED_VALUES = [67.90,67.70,67.40,66.92,66.61,66.12,65.73,65.42,64.99,64.65,64.35,64.04,63.72,63.43,63.15,62.89,62.64,62.36,62.08,61.87,61.60,61.21,60.83,60.32,59.86,59.24,58.66,58.11,57.61,57.21,56.81,56.52,56.26,55.97,55.67,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.74,52.30,51.89,51.48,51.07,50.69,50.32,49.92,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53];
const SKKU_VARIABLE_VALUES = [70.00,69.17,68.41,67.39,66.99,66.21,65.88,65.70,64.91,64.43,64.32,63.61,63.22,62.99,62.26,61.98,61.88,61.31,61.17,60.66,60.52,60.20,59.88,59.57,59.27,58.95,58.62,58.26,57.86,57.48,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.74,52.30,51.89,51.48,51.07,50.69,50.32,49.92,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53];
const SKKU_DA_VALUES = [69.24,68.44,67.43,66.78,66.25,65.72,65.27,64.82,64.35,63.90,63.53,63.13,62.76,62.44,62.13,61.82,61.50,61.18,60.85,60.57,60.27,59.97,59.68,59.39,59.12,58.82,58.52,58.18,57.81,57.45,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.74,52.30,51.89,51.48,51.07,50.69,50.32,49.92,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53];
const skkuTable = (values: number[]) => Object.fromEntries(values.map((value, index) => [String(100-index), value]));
const SKKU_FIXED_SA = skkuTable(SKKU_FIXED_VALUES);
const SKKU_FIXED_SCI = Object.fromEntries(SKKU_FIXED_VALUES.map((value,index)=>[String(100-index),Math.round(value*1.03*100)/100]));
const SKKU_VARIABLE_SA = skkuTable(SKKU_VARIABLE_VALUES);
const SKKU_VARIABLE_SCI = Object.fromEntries(SKKU_VARIABLE_VALUES.map((value,index)=>[String(100-index),Math.round(value*1.03*100)/100]));
const SKKU_DA_SA = skkuTable(SKKU_DA_VALUES);
const SKKU_DA_SCI = Object.fromEntries(SKKU_DA_VALUES.map((value,index)=>[String(100-index),Math.round(value*1.03*100)/100]));
const SKKU_ENGLISH_STANDARD = {1:128.5,2:127.5,3:126,4:117,5:111,6:95,7:82,8:71,9:66} as const;
const SKKU_ENGLISH_PERCENTILE = {1:100,2:99,3:98,4:92,5:88,6:77,7:69,8:61,9:58} as const;

const SKKU_ROWS = [
  { id: "free-major", department: "자유전공계열", majorGroup: "자율전공", recruitmentCount: 110, kind: "a45", group: "가" },
  { id: "social-science", department: "사회과학계열", majorGroup: "인문·사회", recruitmentCount: 196, kind: "a45", group: "가" },
  { id: "humanities", department: "인문과학계열", majorGroup: "인문·어문", recruitmentCount: 168, kind: "n35", group: "나" },
  { id: "business", department: "경영학과", majorGroup: "경영·경제", recruitmentCount: 77, kind: "n45", group: "나" },
  { id: "global-leader", department: "글로벌리더학부", majorGroup: "인문·사회", recruitmentCount: 23, kind: "n35", group: "나" },
  { id: "global-economics", department: "글로벌경제학과", majorGroup: "경영·경제", recruitmentCount: 30, kind: "d45", group: "다" },
  { id: "global-business", department: "글로벌경영학과", majorGroup: "경영·경제", recruitmentCount: 44, kind: "d35", group: "다" },
  { id: "clothing", department: "의상학과", majorGroup: "생활과학", recruitmentCount: 15, kind: "a40", group: "가" },
  { id: "video", department: "영상학과", majorGroup: "예술·미디어", recruitmentCount: 15, kind: "n45", group: "나" },
  { id: "natural-science", department: "자연과학계열", majorGroup: "자연·공학", recruitmentCount: 120, kind: "a40", group: "가" },
  { id: "electronic-electrical", department: "전자전기정보공학부", majorGroup: "자연·공학", recruitmentCount: 66, kind: "n35", group: "나" },
  { id: "engineering", department: "공학계열", majorGroup: "자연·공학", recruitmentCount: 272, kind: "n45", group: "나" },
  { id: "computer-science", department: "컴퓨터공학과", majorGroup: "컴퓨터·소프트웨어", recruitmentCount: 21, kind: "n45", group: "나" },
  { id: "semiconductor-system", department: "반도체시스템공학과", majorGroup: "자연·공학", recruitmentCount: 15, kind: "a40", group: "가" },
  { id: "intelligent-software", department: "지능형소프트웨어학과", majorGroup: "컴퓨터·소프트웨어", recruitmentCount: 15, kind: "n35", group: "나" },
  { id: "battery", department: "배터리학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "d35", group: "다" },
  { id: "global-biomedical", department: "글로벌바이오메디컬공학과", majorGroup: "자연·공학", recruitmentCount: 11, kind: "d35", group: "다" },
  { id: "semiconductor-convergence", department: "반도체융합공학과", majorGroup: "자연·공학", recruitmentCount: 30, kind: "d45", group: "다" },
  { id: "energy", department: "에너지학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "d35", group: "다" },
  { id: "quantum-information", department: "양자정보공학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "d35", group: "다" },
  { id: "bio-pharma-regulatory", department: "바이오신약·규제과학과", majorGroup: "자연·공학", recruitmentCount: 16, kind: "n35", group: "나" },
  { id: "artificial-intelligence", department: "인공지능학과", majorGroup: "컴퓨터·소프트웨어", recruitmentCount: 10, kind: "d45", group: "다" },
  { id: "pharmacy", department: "약학과", majorGroup: "의약학", recruitmentCount: 30, kind: "a40", group: "가" },
  { id: "medicine", department: "의예과", majorGroup: "의약학", recruitmentCount: 16, kind: "aMed", group: "가" },
  { id: "construction-environment", department: "건설환경공학부", majorGroup: "자연·공학", recruitmentCount: 20, kind: "d45", group: "다" },
  { id: "global-convergence", department: "글로벌AI융합학부", majorGroup: "융합", recruitmentCount: 10, kind: "a40", group: "가" },
  { id: "oriental-painting", department: "미술학과(동양화)", majorGroup: "예술·미술", recruitmentCount: 18, kind: "art", group: "가" },
  { id: "western-painting", department: "미술학과(서양화)", majorGroup: "예술·미술", recruitmentCount: 19, kind: "art", group: "가" },
  { id: "design", department: "디자인학과", majorGroup: "예술·디자인", recruitmentCount: 38, kind: "art", group: "가" },
  { id: "sports-science", department: "스포츠과학과", majorGroup: "체능", recruitmentCount: 28, kind: "sport", group: "가" },
] as const;

export const skkuAdmissions2027: RegularAdmission[] = SKKU_ROWS.map((row) => {
  const groupA45 = row.kind === "a45";
  const groupA40 = row.kind === "a40";
  const medicine = row.kind === "aMed";
  const groupN45 = row.kind === "n45";
  const groupN35 = row.kind === "n35";
  const groupD45 = row.kind === "d45";
  const groupD35 = row.kind === "d35";
  const art = row.kind === "art";
  const sport = row.kind === "sport";
  const contract = row.id === "semiconductor-system" || row.id === "intelligent-software" || row.id === "battery";
  const scienceBonus = ["free-major","natural-science","semiconductor-system","pharmacy","medicine","electronic-electrical","engineering","computer-science","intelligent-software","bio-pharma-regulatory","global-biomedical","semiconductor-convergence","energy","quantum-information","artificial-intelligence","battery","construction-environment"].includes(row.id);
  const mathBonus = ["social-science","clothing","business","global-economics","global-business"].includes(row.id);
  const percentileGroup = groupN45 || groupN35;
  const inquiryTable = groupA45 || medicine || art || sport ? SKKU_FIXED_SA : groupA40 ? SKKU_VARIABLE_SA : groupD45 || groupD35 ? SKKU_DA_SA : undefined;
  const scienceTable = groupA45 || medicine ? SKKU_FIXED_SCI : groupA40 ? SKKU_VARIABLE_SCI : groupD45 || groupD35 ? SKKU_DA_SCI : undefined;
  const scienceEligible = scienceBonus && !percentileGroup;
  const weights = groupA45
    ? { koreanWeight: 45, mathWeight: 35, englishWeight: 10, inquiryWeight: 10 }
    : groupA40
      ? { koreanWeight: 15, mathWeight: 40, englishWeight: 15, inquiryWeight: 30 }
      : medicine
        ? { koreanWeight: 30, mathWeight: 30, englishWeight: 20, inquiryWeight: 20 }
        : groupN45
          ? { koreanWeight: 45, mathWeight: 30, englishWeight: 10, inquiryWeight: 15 }
          : groupN35
            ? { koreanWeight: 35, mathWeight: 30, englishWeight: 20, inquiryWeight: 15 }
            : groupD45
              ? { koreanWeight: 45, mathWeight: 35, englishWeight: 10, inquiryWeight: 10 }
              : groupD35
                ? { koreanWeight: 35, mathWeight: 30, englishWeight: 10, inquiryWeight: 25 }
                : art
                  ? { koreanWeight: 45, mathWeight: 0, englishWeight: 45, inquiryWeight: 10 }
                  : { koreanWeight: 35, mathWeight: 25, englishWeight: 30, inquiryWeight: 10 };
  const inquirySubjects = groupD45 || groupD35 || sport ? 1 : 2;
  const hasPractical = art || sport;
  const finalMultiplier = art ? 600 : sport ? 700 : percentileGroup ? 1 : 1000;
  const additionalEligibility = medicine || contract;
  const practicalNote = art
    ? "미술학과(동양화·서양화) 및 디자인학과: 수능 60%+실기 40%. 실기점수 미입력으로 최종 환산 보류."
    : sport
      ? "스포츠과학과: 수능 70%+실기 30%. 탐구 상위 1과목 반영, 실기점수 미입력으로 최종 환산 보류."
      : undefined;
  return {
    id: `skku-seoul-${row.group}-${row.id}`,
    universityId: "skku-seoul",
    universityName: "성균관대학교",
    region: SKKU_REGION_BY_ID[row.id],
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: percentileGroup ? "백분위" : "표준점수",
    subjectMetrics: {
      korean: percentileGroup ? "백분위" : "표준점수",
      math: percentileGroup ? "백분위" : "표준점수",
      inquiry: percentileGroup ? "백분위" : "표준점수",
    },
    ...weights,
    inquirySubjects,
    inquiryAggregation: inquirySubjects === 1 ? "best" : percentileGroup ? "weighted-70-30" : "sum",
    calculationMode: percentileGroup ? "weighted-average" : "normalized-standard-sum",
    finalScoreMultiplier: finalMultiplier,
    gradeAdjustmentsAfterFinalMultiplier: true,
    languageMathMode: medicine || art || sport || groupA40 ? undefined : "고득점 우선",
    mathInquiryMode: groupA40 ? "고득점 우선" : undefined,
    inquiryConversionRequired: !percentileGroup,
    inquiryConversionPending: false,
    inquiryConversionTablesByType: inquiryTable ? { 사탐: inquiryTable, 과탐: scienceEligible ? scienceTable : inquiryTable } : undefined,
    inquiryConversionMaximaByType: inquiryTable ? { 사탐: inquiryTable["100"], 과탐: scienceEligible ? scienceTable?.["100"] : inquiryTable["100"] } : undefined,
    inquiryTypeBonusRequired: percentileGroup && scienceBonus,
    inquiryTypeBonusRate: percentileGroup && scienceBonus ? { 사탐: 0, 과탐: 0.03, 직탐: 0 } : undefined,
    mathChoiceBonusRequired: mathBonus,
    mathChoiceBonusRate: mathBonus ? { 미적분: 0.03, 기하: 0, 확률과통계: 0 } : undefined,
    englishConversionPending: false,
    englishGradeTable: percentileGroup ? SKKU_ENGLISH_PERCENTILE : SKKU_ENGLISH_STANDARD,
    englishMaximumScore: percentileGroup ? 100 : 200,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SKKU_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.10, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1, 9:1 },
    schoolViolencePenaltyBaseScore: 1000,
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: SKKU_SCHOOL_VIOLENCE,
    practicalEvaluationRequired: hasPractical,
    practicalEvaluationNote: practicalNote,
    additionalEligibilityRequired: additionalEligibility,
    additionalEligibilityNote: medicine
      ? "의예과: 인·적성 면접 P/F 필수. 면접 결격 또는 결시 시 불합격."
      : contract
        ? "채용조건형 계약학과(반도체시스템공학과·지능형소프트웨어학과·배터리학과): 삼성전자·삼성SDI 협약에 따른 별도 지원자격 및 계약 조건 확인 필요."
        : undefined,
    studentRecordWeight: 0,
    curriculumEvaluationRequired: false,
    calculationVerified: true,
    benchmarkComparable: false,
    note: `${SKKU_REGION_BY_ID[row.id] === "서울·경기" ? "서울·수원 통합 캠퍼스 모집. " : SKKU_REGION_BY_ID[row.id] === "서울" ? "서울 인문사회과학캠퍼스 모집. " : "경기 수원 자연과학캠퍼스 모집. "}2027 성균관대 정시 수능위주 일반전형 ${row.group}군 ${row.recruitmentCount}명. ${groupA45 ? "가군 유형1: 국·수 우수영역 순 45/35, 탐구10, 영어10." : groupA40 ? "가군 유형2: 국어15, 수학·탐구 우수영역 순 40/30, 영어15." : medicine ? "가군 의예과: 국30·수30·탐20·영20, 인·적성 면접 P/F." : groupN45 ? "나군 유형1: 국·수 백분위 우수영역 순 45/30, 탐구15, 영어10." : groupN35 ? "나군 유형2: 국·수 백분위 우수영역 순 35/30, 탐구15, 영어20." : groupD45 ? "다군 유형1: 국·수 우수영역 순 45/35, 탐구 상위1과목10, 영어10." : groupD35 ? "다군 유형2: 국·수 우수영역 순 35/30, 탐구 상위1과목25, 영어10." : art ? "예체능 미술·디자인: 수능60%+실기40%." : "예체능 스포츠과학: 수능70%+실기30%."} 과탐 선택자 지정 모집단위 과목별 3%, 미적분 선택자 지정 모집단위 3% 가산. ${percentileGroup ? "나군 탐구는 과탐 지정 모집단위 과목별 백분위 3% 가산 후 7:3 반영." : "가·다군 공식 탐구 변환표 및 과탐 가산표 반영 완료."} 영어 등급별 공식 환산표 반영 완료, 한국사 감점 및 학교폭력 조치사항·면접·실기 확인 전 최종 판정 보류.`,
    sourceUrl: SKKU_SOURCE,
    verifiedAt: "2026-12-28",
  };
});

if (skkuAdmissions2027.length !== 30 || skkuAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 1463 ||
    skkuAdmissions2027.filter((row) => row.group === "가").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 615 ||
    skkuAdmissions2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 673 ||
    skkuAdmissions2027.filter((row) => row.group === "다").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 175) {
  throw new Error("성균관대 2027 정시 일반전형 모집단위·인원 검증 실패");
}
