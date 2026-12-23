import type { RegularAdmission, RegularTrackPolicy } from "./types";

// 고려대학교 서울캠퍼스 2027 정시 모집요강 및 2026-12-22 입학처 공식 점수산출 엑셀 원본 대조 완료. 일반·농어촌·사회배려·특수교육·특성화고 표 중 일반고 정시 일반전형에 해당하는 일반전형 점수식만 적용한다.
const KOREA_SOURCE = "https://oku.korea.ac.kr/attach/202609/1790733929908_0.pdf";
const KOREA_SCORE_SOURCE = "https://oku.korea.ac.kr/oku/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=1829&BOARD_SEQ=5&CONTENTS_NO=&MENU_ID=750&SITE_NO=2";
const KOREA_SCORE_FILE_SOURCE = "https://oku.korea.ac.kr/ajaxfile/FR_SVC/FileDown.do?BBS_SEQ=1829&BOARD_SEQ=5&FILE_SEQ=1&GBN=X01&SITE_NO=2";
const KOREA_INQUIRY_TABLE = {
"100": 69.23, "99": 68.44, "98": 67.43, "97": 66.78, "96": 66.24, "95": 65.72, "94": 65.26, "93": 64.81, "92": 64.35, "91": 63.89, "90": 63.52, "89": 63.13, "88": 62.76, "87": 62.43, "86": 62.13, "85": 61.81, "84": 61.49, "83": 61.18, "82": 60.85, "81": 60.56, "80": 60.27, "79": 59.97, "78": 59.68, "77": 59.39, "76": 59.11, "75": 58.82, "74": 58.51, "73": 58.17, "72": 57.8, "71": 57.45, "70": 57.09, "69": 56.75, "68": 56.42, "67": 56.07, "66": 55.72, "65": 55.37, "64": 55, "63": 54.66, "62": 54.27, "61": 53.89, "60": 53.53, "59": 53.13, "58": 52.74, "57": 52.29, "56": 51.89, "55": 51.48, "54": 51.07, "53": 50.69, "52": 50.31, "51": 49.92, "50": 49.57, "49": 49.15, "48": 48.8, "47": 48.44, "46": 48.09, "45": 47.75, "44": 47.4, "43": 47.04, "42": 46.68, "41": 46.3, "40": 45.94, "39": 45.57, "38": 45.24, "37": 44.93, "36": 44.61, "35": 44.3, "34": 43.97, "33": 43.64, "32": 43.33, "31": 43.04, "30": 42.76, "29": 42.47, "28": 42.19, "27": 41.88, "26": 41.55, "25": 41.24, "24": 40.93, "23": 40.65, "22": 40.36, "21": 40.1, "20": 39.83, "19": 39.56, "18": 39.31, "17": 39.05, "16": 38.8, "15": 38.55, "14": 38.26, "13": 37.98, "12": 37.7, "11": 37.4, "10": 37.09, "9": 36.78, "8": 36.45, "7": 36.1, "6": 35.71, "5": 35.29, "4": 34.84, "3": 34.19, "2": 33.5, "1": 32.47, "0": 31.64
} as const;
const KOREA_ENGLISH = { 1: 0, 2: -3, 3: -6, 4: -9, 5: -12, 6: -15, 7: -18, 8: -21, 9: -24 } as const;
const KOREA_HISTORY = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.2, 6: -0.4, 7: -0.6, 8: -0.8, 9: -2 } as const;
const KOREA_ENGLISH_80 = { 1: 0, 2: -2.4, 3: -4.8, 4: -7.2, 5: -9.6, 6: -12, 7: -14.4, 8: -16.8, 9: -19.2 } as const;
const KOREA_ENGLISH_70 = { 1: 0, 2: -2.1, 3: -4.2, 4: -6.3, 5: -8.4, 6: -10.5, 7: -12.6, 8: -14.7, 9: -16.8 } as const;
const KOREA_HISTORY_80 = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.16, 6: -0.32, 7: -0.48, 8: -0.64, 9: -1.6 } as const;
const KOREA_HISTORY_70 = { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.14, 6: -0.28, 7: -0.42, 8: -0.56, 9: -1.4 } as const;
const KOREA_SCHOOL_VIOLENCE = "2027 정시 전형별 총점에서 학교폭력 조치사항별로 개별 감점: 1~3호 각 1점, 4~5호 각 3점, 6~7호 각 7점, 8~9호 각 20점. 복수 조치사항은 각 조치별 감점을 합산.";
const KOREA_SCHOOL_VIOLENCE_PENALTY = { 1: 1, 2: 1, 3: 1, 4: 3, 5: 3, 6: 7, 7: 7, 8: 20, 9: 20 } as const;

// 2027 고려대 서울캠퍼스 정시 일반전형 가군 모집단위별 인원. 교과우수전형은 별도 전형이므로 제외한다.
const KOREA_ROWS = [
  { id: "business", department: "경영학과", majorGroup: "경영·경제", recruitmentCount: 73, kind: "humanities" },
  { id: "korean-language", department: "국어국문학과", majorGroup: "인문·어문", recruitmentCount: 12, kind: "humanities" },
  { id: "philosophy", department: "철학과", majorGroup: "인문·어문", recruitmentCount: 9, kind: "humanities" },
  { id: "korean-history", department: "한국사학과", majorGroup: "인문·어문", recruitmentCount: 6, kind: "humanities" },
  { id: "history", department: "사학과", majorGroup: "인문·어문", recruitmentCount: 10, kind: "humanities" },
  { id: "sociology", department: "사회학과", majorGroup: "인문·사회", recruitmentCount: 17, kind: "humanities" },
  { id: "classical-chinese", department: "한문학과", majorGroup: "인문·어문", recruitmentCount: 6, kind: "humanities" },
  { id: "english-language", department: "영어영문학과", majorGroup: "인문·어문", recruitmentCount: 24, kind: "humanities" },
  { id: "german-language", department: "독어독문학과", majorGroup: "인문·어문", recruitmentCount: 8, kind: "humanities" },
  { id: "french-language", department: "불어불문학과", majorGroup: "인문·어문", recruitmentCount: 9, kind: "humanities" },
  { id: "chinese-language", department: "중어중문학과", majorGroup: "인문·어문", recruitmentCount: 12, kind: "humanities" },
  { id: "russian-language", department: "노어노문학과", majorGroup: "인문·어문", recruitmentCount: 8, kind: "humanities" },
  { id: "japanese-language", department: "일어일문학과", majorGroup: "인문·어문", recruitmentCount: 10, kind: "humanities" },
  { id: "spanish-language", department: "서어서문학과", majorGroup: "인문·어문", recruitmentCount: 10, kind: "humanities" },
  { id: "linguistics", department: "언어학과", majorGroup: "인문·어문", recruitmentCount: 6, kind: "humanities" },
  { id: "food-resource-economics", department: "식품자원경제학과", majorGroup: "경영·경제", recruitmentCount: 12, kind: "humanities" },
  { id: "political-science", department: "정치외교학과", majorGroup: "인문·사회", recruitmentCount: 17, kind: "humanities" },
  { id: "economics", department: "경제학과", majorGroup: "경영·경제", recruitmentCount: 30, kind: "humanities" },
  { id: "statistics", department: "통계학과", majorGroup: "자연·공학", recruitmentCount: 19, kind: "humanities" },
  { id: "public-administration", department: "행정학과", majorGroup: "인문·사회", recruitmentCount: 18, kind: "humanities" },
  { id: "education", department: "교육학과", majorGroup: "교육", recruitmentCount: 12, kind: "humanities" },
  { id: "korean-education", department: "국어교육과", majorGroup: "교육", recruitmentCount: 10, kind: "humanities" },
  { id: "english-education", department: "영어교육과", majorGroup: "교육", recruitmentCount: 14, kind: "humanities" },
  { id: "geography-education", department: "지리교육과", majorGroup: "교육", recruitmentCount: 8, kind: "humanities" },
  { id: "history-education", department: "역사교육과", majorGroup: "교육", recruitmentCount: 7, kind: "humanities" },
  { id: "home-economics-education", department: "가정교육과", majorGroup: "교육", recruitmentCount: 8, kind: "humanities" },
  { id: "nursing", department: "간호학과", majorGroup: "보건", recruitmentCount: 14, kind: "humanities" },
  { id: "media", department: "미디어학부", majorGroup: "인문·사회", recruitmentCount: 12, kind: "humanities" },
  { id: "health-policy", department: "보건정책관리학부", majorGroup: "보건", recruitmentCount: 17, kind: "humanities" },
  { id: "free-major", department: "자유전공학부", majorGroup: "자율전공", recruitmentCount: 21, kind: "humanities" },
  { id: "psychology", department: "심리학부", majorGroup: "인문·사회", recruitmentCount: 7, kind: "humanities" },
  { id: "life-science", department: "생명과학부", majorGroup: "자연·공학", recruitmentCount: 21, kind: "natural" },
  { id: "biotechnology", department: "생명공학부", majorGroup: "자연·공학", recruitmentCount: 24, kind: "natural" },
  { id: "food-science", department: "식품공학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "natural" },
  { id: "environmental-ecology", department: "환경생태공학부", majorGroup: "자연·공학", recruitmentCount: 15, kind: "natural" },
  { id: "mathematics", department: "수학과", majorGroup: "자연·공학", recruitmentCount: 11, kind: "natural" },
  { id: "physics", department: "물리학과", majorGroup: "자연·공학", recruitmentCount: 11, kind: "natural" },
  { id: "chemistry", department: "화학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "natural" },
  { id: "earth-environment", department: "지구환경과학과", majorGroup: "자연·공학", recruitmentCount: 8, kind: "natural" },
  { id: "chemical-biological-engineering", department: "화공생명공학과", majorGroup: "자연·공학", recruitmentCount: 17, kind: "natural" },
  { id: "advanced-materials", department: "신소재공학부", majorGroup: "자연·공학", recruitmentCount: 22, kind: "natural" },
  { id: "architecture-civil-environment", department: "건축사회환경공학부", majorGroup: "자연·공학", recruitmentCount: 19, kind: "natural" },
  { id: "architecture", department: "건축학과", majorGroup: "자연·공학", recruitmentCount: 9, kind: "natural" },
  { id: "mechanical-engineering", department: "기계공학부", majorGroup: "자연·공학", recruitmentCount: 27, kind: "natural" },
  { id: "industrial-management", department: "산업경영공학부", majorGroup: "자연·공학", recruitmentCount: 10, kind: "natural" },
  { id: "electrical-electronics", department: "전기전자공학부", majorGroup: "자연·공학", recruitmentCount: 41, kind: "natural" },
  { id: "semiconductor", department: "반도체공학과", majorGroup: "자연·공학", recruitmentCount: 12, kind: "contract-natural" },
  { id: "energy-convergence", department: "융합에너지공학과", majorGroup: "자연·공학", recruitmentCount: 7, kind: "natural" },
  { id: "next-generation-communications", department: "차세대통신학과", majorGroup: "자연·공학", recruitmentCount: 10, kind: "contract-natural" },
  { id: "medicine", department: "의학과", majorGroup: "의약학", recruitmentCount: 20, kind: "medical" },
  { id: "math-education", department: "수학교육과", majorGroup: "교육", recruitmentCount: 8, kind: "natural" },
  { id: "physical-education", department: "체육교육과", majorGroup: "체능", recruitmentCount: 40, kind: "physical" },
  { id: "computer-science", department: "컴퓨터학과", majorGroup: "자연·공학", recruitmentCount: 24, kind: "natural" },
  { id: "data-science", department: "데이터과학과", majorGroup: "자연·공학", recruitmentCount: 9, kind: "natural" },
  { id: "artificial-intelligence", department: "인공지능학과", majorGroup: "자연·공학", recruitmentCount: 26, kind: "natural" },
  { id: "design-arts", department: "디자인조형학부", majorGroup: "예체능·디자인", recruitmentCount: 35, kind: "design" },
  { id: "international-studies", department: "국제학부", majorGroup: "국제", recruitmentCount: 5, kind: "humanities" },
  { id: "bio-medical-engineering", department: "바이오의공학부", majorGroup: "자연·공학", recruitmentCount: 19, kind: "natural" },
  { id: "biosystems-medical-science", department: "바이오시스템의과학부", majorGroup: "자연·공학", recruitmentCount: 16, kind: "natural" },
  { id: "health-environment", department: "보건환경융합과학부", majorGroup: "자연·공학", recruitmentCount: 26, kind: "natural" },
  { id: "cyber-defense", department: "사이버국방학과", majorGroup: "자연·공학", recruitmentCount: 20, kind: "cyber" },
  { id: "smart-security", department: "스마트보안학부", majorGroup: "자연·공학", recruitmentCount: 12, kind: "natural" },
  { id: "smart-mobility", department: "스마트모빌리티학부", majorGroup: "자연·공학", recruitmentCount: 20, kind: "contract-natural" },
  { id: "college-metropolitan", department: "학부대학", majorGroup: "자율전공", recruitmentCount: 20, kind: "natural" },
] as const;

export const koreaAdmissions2027: RegularAdmission[] = KOREA_ROWS.map((row) => {
  const natural = row.kind === "natural" || row.kind === "medical" || row.kind === "cyber" || row.kind === "contract-natural";
  const medicine = row.kind === "medical";
  const cyber = row.kind === "cyber";
  const contract = row.kind === "contract-natural";
  const physical = row.kind === "physical";
  const design = row.kind === "design";
  const practical = physical || design;
  const weights = natural || medicine || cyber
    ? { koreanWeight: 100, mathWeight: 120, inquiryWeight: 100 }
    : design
      ? { koreanWeight: 100, mathWeight: 0, inquiryWeight: 80 }
      : { koreanWeight: 100, mathWeight: 100, inquiryWeight: 80 };
  const multiplier = cyber ? 800 / 640 : practical ? 700 / (design ? 360 : 560) : natural || medicine ? 1000 / 640 : 1000 / 560;
  const scienceBonusEligible = natural || medicine || cyber || row.id === "home-economics-education" || row.id === "nursing";
  const scienceBonus = scienceBonusEligible ? { 사탐: 0, 과탐: 0.03, 직탐: 0 } : undefined;
  return {
    id: `korea-seoul-ga-${row.id}`,
    universityId: "korea-seoul",
    universityName: "고려대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: "가",
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "백분위" },
    ...weights,
    englishWeight: 0,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 1,
    finalScoreMultiplier: multiplier,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionPending: false,
    inquiryConversionTablesByType: { 사탐: KOREA_INQUIRY_TABLE, 과탐: KOREA_INQUIRY_TABLE },
    inquiryConversionSourceUrl: KOREA_SCORE_FILE_SOURCE,
    inquiryTypeBonusRequired: Boolean(scienceBonus),
    inquiryTypeBonusRate: scienceBonus,
    englishGradeTable: cyber ? KOREA_ENGLISH_80 : practical ? KOREA_ENGLISH_70 : KOREA_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: cyber ? KOREA_HISTORY_80 : practical ? KOREA_HISTORY_70 : KOREA_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: KOREA_SCHOOL_VIOLENCE_PENALTY,
    schoolViolencePenaltyNote: KOREA_SCHOOL_VIOLENCE,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: physical ? "체육교육과: 수능 70%+실기 30%. 실기평가 점수 미입력으로 최종 환산 보류." : design ? "디자인조형학부: 수능 70%+실기 30%. 실기평가 점수 미입력으로 최종 환산 보류." : undefined,
    additionalEligibilityRequired: medicine || cyber || contract,
    additionalEligibilityNote: medicine ? "의학과: 적성·인성 면접 필수(별도 배점 없음). 면접 미응시 또는 부적격 시 최종 판정 불가." : cyber ? "사이버국방학과: 수능 80%+군면접 등 기타 20%. 연령·임관 결격사유, 수능최저, 신원조회·인성검사·신체검사·체력검정 확인 필요. 기타 20% 점수 산출 엔진 미지원으로 최종 환산 보류." : contract ? "계약학과(반도체공학과·차세대통신학과·스마트모빌리티학부): 산학협력 계약 및 별도 지원자격·장학·취업연계 조건 확인 필요." : undefined,
    calculationVerified: !cyber,
    benchmarkComparable: false,
    note: `2027 고려대 서울캠퍼스 정시 일반전형 가군 ${row.recruitmentCount}명. ${natural || medicine || cyber ? "자연·의학 계열: 국어 표준점수+수학 표준점수×1.2+탐구 변환점수 합, 1,000점 환산. 과탐 응시 과목별 변환점수 3% 가산." : row.id === "home-economics-education" || row.id === "nursing" ? "가정교육·간호 계열: 국어+수학+탐구 변환점수×0.8, 1,000점 환산. 과탐 응시 과목별 변환점수 3% 가산." : design ? "예능계열: 국어 표준점수+탐구 변환점수 합, 1,000점 환산 후 수능 70% 반영." : "인문·체능·가정교육·간호: 국어 표준점수+수학 표준점수+탐구 변환점수 합×0.8, 1,000점 환산."} 영어·한국사 등급별 감점은 환산총점에서 차감. 2026-12-22 공식 엑셀 원본의 101개 백분위 변환표(0~100), 사탐·과탐 공통 변환점수, 과탐 과목별 3% 가산, 영어·한국사 감점 및 모집단위별 산식과 교차검증 완료. 실기·면접·학교폭력 입력 미지원으로 최종 판정은 해당 항목 입력 전 보류.`,
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-23",
  };
});

const KOREA_CURRICULUM_COUNTS: Record<string, number> = {
  business: 46,
  "korean-language": 8,
  philosophy: 6,
  "korean-history": 3,
  history: 6,
  sociology: 11,
  "classical-chinese": 3,
  "english-language": 14,
  "german-language": 5,
  "french-language": 5,
  "chinese-language": 7,
  "russian-language": 5,
  "japanese-language": 6,
  "spanish-language": 7,
  linguistics: 4,
  "food-resource-economics": 8,
  "political-science": 11,
  economics: 18,
  statistics: 11,
  "public-administration": 10,
  education: 7,
  "korean-education": 7,
  "english-education": 8,
  "geography-education": 5,
  "history-education": 4,
  "home-economics-education": 5,
  nursing: 9,
  media: 8,
  "health-policy": 11,
  "free-major": 14,
  psychology: 4,
  "life-science": 14,
  biotechnology: 15,
  "food-science": 6,
  "environmental-ecology": 10,
  mathematics: 7,
  physics: 7,
  chemistry: 6,
  "earth-environment": 5,
  "chemical-biological-engineering": 12,
  "advanced-materials": 20,
  "architecture-civil-environment": 13,
  architecture: 6,
  "mechanical-engineering": 19,
  "industrial-management": 7,
  "electrical-electronics": 33,
  "energy-convergence": 4,
  medicine: 19,
  "math-education": 5,
  "computer-science": 16,
  "data-science": 5,
  "artificial-intelligence": 12,
  "international-studies": 3,
  "bio-medical-engineering": 12,
  "biosystems-medical-science": 9,
  "health-environment": 16,
  "smart-security": 6,
  "engineering-college": 32,
};

export const koreaCurriculumAdmissions2027: RegularAdmission[] = Object.entries(KOREA_CURRICULUM_COUNTS).map(([rowId, recruitmentCount]) => {
  const source = koreaAdmissions2027.find((row) => row.id === `korea-seoul-ga-${rowId}`)
    ?? (rowId === "engineering-college"
      ? koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-chemical-biological-engineering")
      : undefined);
  if (!source) throw new Error(`고려대 교과우수전형 모집단위 원본 누락: ${rowId}`);
  return {
    ...source,
    id: `korea-seoul-ga-curriculum-${rowId}`,
    department: rowId === "engineering-college" ? "공과대학" : source.department,
    recruitmentCount,
    studentRecordWeight: 20,
    studentRecordScoreRequired: true,
    studentRecordScoreMax: 200,
    calculationVerified: true,
    note: `2027 고려대 서울캠퍼스 정시 교과우수전형 가군 ${recruitmentCount}명. 수능 80%(800점)+학생부 교과 20%(200점). 6개 학기 전 교과의 이수단위 가중평균등급 및 소인수 과목 조정등급을 입력해야 학생부 점수를 산출할 수 있음. 탐구 변환점수표 미공개 상태와 학교폭력 조치사항 확인 필요로 최종 판정 보류.`,
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-17",
  };
});

if (koreaCurriculumAdmissions2027.length !== 58 || koreaCurriculumAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 595) {
  throw new Error("고려대 2027 정시 교과우수전형 모집단위·인원 검증 실패");
}

if (koreaAdmissions2027.length !== 64 || koreaAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 1030) {
  throw new Error("고려대 2027 정시 일반전형 모집단위·인원 검증 실패");
}


/**
 * 고려대 2027 정시 특별전형 모집 규칙.
 * 모집요강은 지원가능(◉) 표시 모집단위별 상한과 전형별 총 상한을 함께 제시한다.
 * 따라서 아래 총 상한을 학과별 확정 인원으로 복제하지 않고 별도 정책 데이터로 보관한다.
 */
export const koreaSpecialTrackPolicies2027: RegularTrackPolicy[] = [
  {
    id: "korea-seoul-ga-rural",
    universityId: "korea-seoul",
    universityName: "고려대학교 서울캠퍼스",
    region: "서울",
    group: "가",
    trackName: "농어촌전형",
    totalRecruitmentCap: 120,
    departmentRecruitmentRule: "지원가능(◉) 모집단위별 정원 4% 이내(소수점 첫째 자리 버림, 1명 미만이면 1명), 총 120명 이내",
    departmentRecruitmentRate: 0.04,
    departmentRecruitmentMinimum: 1,
    departmentRecruitmentRounding: "floor",
    byMajorGroupCaps: { 인문: 57, 자연: 56, 의학: 3, 체능: 2, 예능: 2 },
    eligibilityMark: "◉",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: ["국내 고등학교 졸업(예정)자로 농어촌학생 확인서를 발급받을 수 있고, 모집단위별 수능 지정 응시영역을 충족해야 함.","중·고 전 교육과정 이수 유형: 농어촌 소재 중·고교에서 재학하고 해당 전 재학기간 본인과 부모 모두 농어촌 지역에 거주해야 함.","초·중·고 전 교육과정 이수 유형: 농어촌 소재 초·중·고교에서 재학하고 해당 전 재학기간 본인이 농어촌 지역에 거주해야 함.","특수목적고(과학고·외국어고·국제고·예술고·체육고·산업수요맞춤형고) 및 영재학교 출신은 지원 불가. 전학한 모든 학교가 농어촌 소재여야 함."],
    requiredEvidence: ["중·고 이수 유형: 중학교 학생부, 가족관계증명서, 지원자 및 부모 주민등록표초본(주소변동 전체 포함).","초·중·고 이수 유형: 초등학교·중학교 학생부, 지원자 주민등록표초본(주소변동 전체 포함).","졸업예정자는 졸업일까지의 재학·거주 요건을 최종합격 후 추가 증빙."],
    eligibleDepartmentIds: ["korea-seoul-ga-korean-language", "korea-seoul-ga-philosophy", "korea-seoul-ga-korean-history", "korea-seoul-ga-history", "korea-seoul-ga-sociology", "korea-seoul-ga-classical-chinese", "korea-seoul-ga-english-language", "korea-seoul-ga-german-language", "korea-seoul-ga-french-language", "korea-seoul-ga-chinese-language", "korea-seoul-ga-russian-language", "korea-seoul-ga-japanese-language", "korea-seoul-ga-spanish-language", "korea-seoul-ga-linguistics", "korea-seoul-ga-chemical-biological-engineering", "korea-seoul-ga-advanced-materials", "korea-seoul-ga-architecture-civil-environment", "korea-seoul-ga-architecture", "korea-seoul-ga-mechanical-engineering", "korea-seoul-ga-industrial-management", "korea-seoul-ga-electrical-electronics", "korea-seoul-ga-energy-convergence", "korea-seoul-ga-education", "korea-seoul-ga-korean-education", "korea-seoul-ga-english-education", "korea-seoul-ga-geography-education", "korea-seoul-ga-history-education", "korea-seoul-ga-home-economics-education", "korea-seoul-ga-math-education", "korea-seoul-ga-nursing", "korea-seoul-ga-computer-science", "korea-seoul-ga-data-science", "korea-seoul-ga-artificial-intelligence", "korea-seoul-ga-international-studies", "korea-seoul-ga-media", "korea-seoul-ga-bio-medical-engineering", "korea-seoul-ga-biosystems-medical-science", "korea-seoul-ga-health-environment", "korea-seoul-ga-health-policy", "korea-seoul-ga-smart-security"],
    explicitDepartmentCounts: [{ department: "의학과", count: 3 }, { department: "체육교육과", count: 2 }, { department: "디자인조형학부", count: 2 }],
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-17",
    note: "학과별 확정 모집인원은 공고되지 않음. 모집단위별 ◉ 표시와 정원 상한 및 전체 총 상한을 적용하며, 개별 학과 인원으로 임의 배분하지 않음.",
  },
  {
    id: "korea-seoul-ga-social",
    universityId: "korea-seoul",
    universityName: "고려대학교 서울캠퍼스",
    region: "서울",
    group: "가",
    trackName: "사회배려전형",
    totalRecruitmentCap: 69,
    departmentRecruitmentRule: "지원가능(◉) 모집단위별 정원 4% 이내(소수점 첫째 자리 버림, 1명 미만이면 1명), 총 69명 이내",
    departmentRecruitmentRate: 0.04,
    departmentRecruitmentMinimum: 1,
    departmentRecruitmentRounding: "floor",
    byMajorGroupCaps: { 인문: 32, 자연: 33, 의학: 2, 체능: 1, 예능: 1 },
    eligibilityMark: "◉",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: ["원서접수 마감일 기준 지원자격을 충족하고 모집단위별 수능 지정 응시영역을 충족해야 함.","기초생활수급자: 국민기초생활보장법상 수급권자 또는 수급자.","차상위계층: 국민기초생활보장법상 차상위계층 대상자.","한부모가족: 한부모가족지원법 제5조 또는 제5조의2에 따른 지원 대상자."],
    requiredEvidence: ["기초생활수급자: 지원자 기준 수급자증명서.","차상위계층: 자활근로자 확인서, 장애인연금·수당 대상자 확인서, 차상위계층 확인서, 차상위 본인부담경감대상자 증명서 중 해당 서류.","한부모가족: 지원자 기준 한부모가족증명서."],
    eligibleDepartmentIds: ["korea-seoul-ga-korean-language", "korea-seoul-ga-philosophy", "korea-seoul-ga-korean-history", "korea-seoul-ga-history", "korea-seoul-ga-sociology", "korea-seoul-ga-classical-chinese", "korea-seoul-ga-english-language", "korea-seoul-ga-german-language", "korea-seoul-ga-french-language", "korea-seoul-ga-chinese-language", "korea-seoul-ga-russian-language", "korea-seoul-ga-japanese-language", "korea-seoul-ga-spanish-language", "korea-seoul-ga-linguistics", "korea-seoul-ga-chemical-biological-engineering", "korea-seoul-ga-advanced-materials", "korea-seoul-ga-architecture-civil-environment", "korea-seoul-ga-architecture", "korea-seoul-ga-mechanical-engineering", "korea-seoul-ga-industrial-management", "korea-seoul-ga-electrical-electronics", "korea-seoul-ga-energy-convergence", "korea-seoul-ga-education", "korea-seoul-ga-korean-education", "korea-seoul-ga-english-education", "korea-seoul-ga-geography-education", "korea-seoul-ga-history-education", "korea-seoul-ga-home-economics-education", "korea-seoul-ga-math-education", "korea-seoul-ga-nursing", "korea-seoul-ga-computer-science", "korea-seoul-ga-data-science", "korea-seoul-ga-artificial-intelligence", "korea-seoul-ga-international-studies", "korea-seoul-ga-media", "korea-seoul-ga-bio-medical-engineering", "korea-seoul-ga-biosystems-medical-science", "korea-seoul-ga-health-environment", "korea-seoul-ga-health-policy", "korea-seoul-ga-smart-security"],
    explicitDepartmentCounts: [{ department: "의학과", count: 2 }, { department: "체육교육과", count: 1 }, { department: "디자인조형학부", count: 1 }],
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-17",
    note: "학과별 확정 모집인원은 공고되지 않음. 모집단위별 ◉ 표시와 정원 상한 및 전체 총 상한을 적용하며, 개별 학과 인원으로 임의 배분하지 않음.",
  },
  {
    id: "korea-seoul-ga-special-education",
    universityId: "korea-seoul",
    universityName: "고려대학교 서울캠퍼스",
    region: "서울",
    group: "가",
    trackName: "특수교육전형",
    totalRecruitmentCap: 36,
    departmentRecruitmentRule: "지원가능(◉) 모집단위별 1명 이내, 총 36명 이내",
    departmentRecruitmentCap: 1,
    byMajorGroupCaps: { 인문: 19, 자연: 17 },
    eligibilityMark: "◉",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: ["원서접수 마감일 기준 고등교육법 시행령 제29조제2항제4호 해당자이며, 모집단위별 수능 지정 응시영역을 충족해야 함.","장애인복지법 제32조에 따라 장애인 등록이 된 사람 또는 국가보훈 관계 법령에 따라 상이등급·장애등급 판정을 받은 사람."],
    requiredEvidence: ["장애인 등록자: 장애인증명서.","상이등급자: 국가보훈 관계 법령상 상이등급 또는 장애등급 판정을 확인할 수 있는 서류(예: 국가유공자확인서)."],
    eligibleDepartmentIds: ["korea-seoul-ga-education", "korea-seoul-ga-korean-education", "korea-seoul-ga-english-education", "korea-seoul-ga-geography-education", "korea-seoul-ga-history-education", "korea-seoul-ga-home-economics-education", "korea-seoul-ga-math-education", "korea-seoul-ga-data-science", "korea-seoul-ga-international-studies", "korea-seoul-ga-media", "korea-seoul-ga-bio-medical-engineering", "korea-seoul-ga-biosystems-medical-science", "korea-seoul-ga-health-environment", "korea-seoul-ga-health-policy", "korea-seoul-ga-smart-security"],
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-17",
    note: "학과별 확정 모집인원은 공고되지 않음. 모집단위별 ◉ 표시와 1명 상한 및 전체 총 상한을 적용하며, 개별 학과 인원으로 임의 배분하지 않음.",
  },
  {
    id: "korea-seoul-ga-specialized-high-school",
    universityId: "korea-seoul",
    universityName: "고려대학교 서울캠퍼스",
    region: "서울",
    group: "가",
    trackName: "특성화고전형",
    totalRecruitmentCap: 25,
    departmentRecruitmentRule: "지원가능(◉) 모집단위별 2명 이내, 총 25명 이내",
    departmentRecruitmentCap: 2,
    byMajorGroupCaps: { 인문: 10, 자연: 15 },
    eligibilityMark: "◉",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: ["국내 특성화고등학교 졸업(예정)자(일반계고 중 구 종합고 전문계학과 출신 포함)로 모집단위별 수능 지정 응시영역을 충족해야 함.","지원 모집단위와 동일계열 기준학과의 교과과정을 이수했거나, 지원 모집단위 관련 전문교과를 30단위(학점) 이상 이수해야 함.","동일계열 기준학과 및 관련 전문교과는 2015·2009 교육과정 기준표를 적용하며, 판단이 어려운 경우 대학 입학사정운영위원회가 결정함."],
    requiredEvidence: ["지원 모집단위 관련 동일계열 기준학과 또는 전문교과 이수 여부를 학교생활기록부 등으로 확인. 세부 증빙은 모집요강의 지원자격 관련 증명서 안내를 따름."],
    eligibleDepartmentIds: ["korea-seoul-ga-computer-science", "korea-seoul-ga-international-studies", "korea-seoul-ga-media", "korea-seoul-ga-bio-medical-engineering", "korea-seoul-ga-biosystems-medical-science", "korea-seoul-ga-health-environment", "korea-seoul-ga-health-policy", "korea-seoul-ga-smart-security"],
    sourceUrl: KOREA_SOURCE,
    verifiedAt: "2026-12-17",
    note: "학과별 확정 모집인원은 공고되지 않음. 모집단위별 ◉ 표시와 2명 상한 및 전체 총 상한을 적용하며, 개별 학과 인원으로 임의 배분하지 않음.",
  },
];

if (koreaSpecialTrackPolicies2027.length !== 4 ||
    koreaSpecialTrackPolicies2027.reduce((sum, policy) => sum + policy.totalRecruitmentCap, 0) !== 250) {
  throw new Error("고려대 2027 정시 특별전형 총 모집인원 검증 실패");
}
