import type { RegularAdmission } from "./types";

// 동국대학교 2027 정시 최종 모집요강 p.8~9, p.46~55, p.102~105 공식 원문 재대조 (2026-12-07).
// 서울캠퍼스 일반전형 55개 모집단위 1,166명: 가군 439명, 나군 418명, 다군 309명(수시 이월 전).
// 다군 수능 90%+학생부평가 10%, 체육교육과·조소전공 수능 60%+실기 40%.
// 2026-12-14 동국대 입학처가 2027 탐구 변환표 XLSX를 공식 게시(BOARD_IDX=38582). 사용자가 제공한 공식 XLSX의 사탐·과탐 및 직업탐구 수치를 백분위 0~100 전 구간 반영·대조 완료했으며, 앱의 출처 링크는 공지 본문이 아닌 원본 첨부파일로 연결한다. 다군 학생부 정성평가/실기 미입력도 최종 환산을 보류한다.
const DONGGUK_SOURCE = "https://ipsi.dongguk.edu/upload/file/20260916161730JHGHCW.PDF";
const DONGGUK_ENGLISH = { 1:200, 2:199, 3:197, 4:190, 5:180, 6:140, 7:90, 8:20, 9:0 } as const;
const DONGGUK_HISTORY = { 1:0, 2:0, 3:0, 4:0, 5:-2, 6:-4, 7:-6, 8:-8, 9:-10 } as const;
const DONGGUK_INQUIRY_CONVERSION_SOCIAL_SCIENCE: Record<string, number> = Object.fromEntries([[100, 69.24], [99, 68.44], [98, 67.43], [97, 66.78], [96, 66.25], [95, 65.72], [94, 65.27], [93, 64.82], [92, 64.35], [91, 63.9], [90, 63.53], [89, 63.13], [88, 62.76], [87, 62.44], [86, 62.13], [85, 61.82], [84, 61.5], [83, 61.18], [82, 60.85], [81, 60.57], [80, 60.27], [79, 59.97], [78, 59.68], [77, 59.39], [76, 59.12], [75, 58.82], [74, 58.52], [73, 58.18], [72, 57.81], [71, 57.45], [70, 57.1], [69, 56.75], [68, 56.43], [67, 56.08], [66, 55.73], [65, 55.37], [64, 55.01], [63, 54.66], [62, 54.28], [61, 53.9], [60, 53.53], [59, 53.13], [58, 52.74], [57, 52.3], [56, 51.89], [55, 51.48], [54, 51.07], [53, 50.69], [52, 50.32], [51, 49.92], [50, 49.57], [49, 49.16], [48, 48.8], [47, 48.44], [46, 48.09], [45, 47.76], [44, 47.4], [43, 47.04], [42, 46.68], [41, 46.31], [40, 45.94], [39, 45.57], [38, 45.25], [37, 44.94], [36, 44.62], [35, 44.3], [34, 43.98], [33, 43.65], [32, 43.34], [31, 43.05], [30, 42.76], [29, 42.47], [28, 42.19], [27, 41.89], [26, 41.56], [25, 41.25], [24, 40.94], [23, 40.65], [22, 40.37], [21, 40.11], [20, 39.83], [19, 39.56], [18, 39.31], [17, 39.05], [16, 38.8], [15, 38.55], [14, 38.27], [13, 37.98], [12, 37.7], [11, 37.41], [10, 37.09], [9, 36.79], [8, 36.45], [7, 36.1], [6, 35.72], [5, 35.29], [4, 34.84], [3, 34.2], [2, 33.5], [1, 32.47], [0, 30.53]]);
const DONGGUK_INQUIRY_CONVERSION_VOCATIONAL: Record<string, number> = Object.fromEntries([[100, 69.17], [99, 68.33], [98, 67.75], [97, 67.25], [96, 66.75], [95, 66.25], [94, 65.79], [93, 65.35], [92, 64.83], [91, 64.48], [90, 64.14], [89, 63.72], [88, 63.38], [87, 62.97], [86, 62.66], [85, 62.22], [84, 61.7], [83, 61.34], [82, 60.99], [81, 60.66], [80, 60.32], [79, 59.89], [78, 59.55], [77, 59.21], [76, 58.87], [75, 58.53], [74, 58.19], [73, 57.85], [72, 57.51], [71, 57.06], [70, 56.56], [69, 56.18], [68, 55.83], [67, 55.49], [66, 54.95], [65, 54.59], [64, 54.18], [63, 53.78], [62, 53.41], [61, 53.09], [60, 52.77], [59, 52.4], [58, 52.03], [57, 51.5], [56, 51.06], [55, 50.69], [54, 50.38], [53, 50.07], [52, 49.75], [51, 49.45], [50, 49.15], [49, 48.86], [48, 48.53], [47, 48.24], [46, 47.96], [45, 47.7], [44, 47.43], [43, 47.14], [42, 46.86], [41, 46.51], [40, 46.17], [39, 45.8], [38, 45.42], [37, 45.1], [36, 44.8], [35, 44.48], [34, 44.24], [33, 44], [32, 43.75], [31, 43.5], [30, 43.26], [29, 43.03], [28, 42.79], [27, 42.56], [26, 42.21], [25, 41.86], [24, 41.51], [23, 41.16], [22, 40.84], [21, 40.54], [20, 40.23], [19, 39.94], [18, 39.68], [17, 39.4], [16, 39.11], [15, 38.85], [14, 38.59], [13, 38.34], [12, 38.07], [11, 37.76], [10, 37.45], [9, 37], [8, 36.56], [7, 36.06], [6, 35.64], [5, 35.17], [4, 34.56], [3, 34], [2, 33.08], [1, 32], [0, 30.17]]);
const DONGGUK_INQUIRY_CONVERSION_TABLES = { "사탐": DONGGUK_INQUIRY_CONVERSION_SOCIAL_SCIENCE, "과탐": DONGGUK_INQUIRY_CONVERSION_SOCIAL_SCIENCE, "직탐": DONGGUK_INQUIRY_CONVERSION_VOCATIONAL } as const;

const DONGGUK_ROWS = [
  { "key": "ga-cultural-heritage", "department": "문화유산학과", "group": "가", "recruitmentCount": 2, "field": "humanities" },
  { "key": "ga-english", "department": "영어영문학부", "group": "가", "recruitmentCount": 37, "field": "humanities" },
  { "key": "ga-chinese", "department": "중어중문학과", "group": "가", "recruitmentCount": 14, "field": "humanities" },
  { "key": "ga-chemistry", "department": "화학과", "group": "가", "recruitmentCount": 12, "field": "natural2" },
  { "key": "ga-physics", "department": "물리학과", "group": "가", "recruitmentCount": 8, "field": "natural1" },
  { "key": "ga-public-admin", "department": "정치행정학부 행정학전공", "group": "가", "recruitmentCount": 15, "field": "humanities" },
  { "key": "ga-north-korea", "department": "정치행정학부 북한학전공", "group": "가", "recruitmentCount": 4, "field": "humanities" },
  { "key": "ga-economics", "department": "경제학과", "group": "가", "recruitmentCount": 39, "field": "humanities" },
  { "key": "ga-trade", "department": "국제통상학과", "group": "가", "recruitmentCount": 26, "field": "humanities" },
  { "key": "ga-media", "department": "사회언론정보학부 미디어커뮤니케이션학전공", "group": "가", "recruitmentCount": 19, "field": "humanities" },
  { "key": "ga-food-industry", "department": "식품산업관리학과", "group": "가", "recruitmentCount": 10, "field": "humanities" },
  { "key": "ga-social-welfare", "department": "사회복지학과", "group": "가", "recruitmentCount": 4, "field": "humanities" },
  { "key": "ga-environment", "department": "융합환경과학과", "group": "가", "recruitmentCount": 16, "field": "natural2" },
  { "key": "ga-life-science", "department": "생명과학과", "group": "가", "recruitmentCount": 9, "field": "natural2" },
  { "key": "ga-electrical-electronics", "department": "전자전기공학부", "group": "가", "recruitmentCount": 67, "field": "natural3" },
  { "key": "ga-mechanical-robot-energy", "department": "기계로봇에너지공학과", "group": "가", "recruitmentCount": 45, "field": "natural3" },
  { "key": "ga-architecture", "department": "건축공학부", "group": "가", "recruitmentCount": 18, "field": "natural3" },
  { "key": "ga-industrial-systems", "department": "산업시스템공학과", "group": "가", "recruitmentCount": 27, "field": "natural1" },
  { "key": "ga-energy-materials", "department": "에너지신소재공학과", "group": "가", "recruitmentCount": 28, "field": "natural3" },
  { "key": "ga-medical-ai", "department": "의료인공지능공학과", "group": "가", "recruitmentCount": 14, "field": "natural3" },
  { "key": "ga-physical-education", "department": "체육교육과", "group": "가", "recruitmentCount": 11, "field": "practical-sport" },
  { "key": "ga-film-video", "department": "영화영상학과", "group": "가", "recruitmentCount": 14, "field": "humanities" },
  { "key": "na-buddhist", "department": "불교학부", "group": "나", "recruitmentCount": 18, "field": "humanities" },
  { "key": "na-korean-writing", "department": "국어국문문예창작학부", "group": "나", "recruitmentCount": 12, "field": "humanities" },
  { "key": "na-japanese", "department": "일본학과", "group": "나", "recruitmentCount": 10, "field": "humanities" },
  { "key": "na-philosophy", "department": "철학과", "group": "나", "recruitmentCount": 4, "field": "humanities" },
  { "key": "na-history", "department": "사학과", "group": "나", "recruitmentCount": 10, "field": "humanities" },
  { "key": "na-math", "department": "수학과", "group": "나", "recruitmentCount": 10, "field": "natural1" },
  { "key": "na-statistics", "department": "통계학과", "group": "나", "recruitmentCount": 14, "field": "natural1" },
  { "key": "na-law", "department": "법학과", "group": "나", "recruitmentCount": 47, "field": "humanities" },
  { "key": "na-political-science", "department": "정치행정학부 정치외교학전공", "group": "나", "recruitmentCount": 13, "field": "humanities" },
  { "key": "na-sociology", "department": "사회언론정보학부 사회학전공", "group": "나", "recruitmentCount": 8, "field": "humanities" },
  { "key": "na-advertising", "department": "광고홍보학과", "group": "나", "recruitmentCount": 18, "field": "humanities" },
  { "key": "na-police", "department": "경찰행정학부", "group": "나", "recruitmentCount": 23, "field": "humanities" },
  { "key": "na-food-bio", "department": "식품바이오융합공학과", "group": "나", "recruitmentCount": 16, "field": "natural3" },
  { "key": "na-biomedical", "department": "의생명공학과", "group": "나", "recruitmentCount": 9, "field": "natural3" },
  { "key": "na-information-communications", "department": "정보통신공학과", "group": "나", "recruitmentCount": 31, "field": "natural3" },
  { "key": "na-civil-environment", "department": "건설환경공학과", "group": "나", "recruitmentCount": 14, "field": "natural3" },
  { "key": "na-chemical-bio", "department": "화공생물공학과", "group": "나", "recruitmentCount": 26, "field": "natural3" },
  { "key": "na-computer-ai", "department": "컴퓨터·AI학부", "group": "나", "recruitmentCount": 73, "field": "natural3" },
  { "key": "na-computer-ai-humanities", "department": "컴퓨터·AI학부(인문)", "group": "나", "recruitmentCount": 7, "field": "computerAiHumanities" },
  { "key": "na-system-semiconductor", "department": "시스템반도체학부", "group": "나", "recruitmentCount": 23, "field": "natural3" },
  { "key": "na-intelligent-network", "department": "지능형네트워크융합학과", "group": "나", "recruitmentCount": 8, "field": "natural3" },
  { "key": "na-sculpture", "department": "조소전공", "group": "나", "recruitmentCount": 15, "field": "practical-sculpture" },
  { "key": "na-pharmacy", "department": "약학과", "group": "나", "recruitmentCount": 9, "field": "natural3" },
  { "key": "da-business", "department": "경영대학(광역화 모집단위)", "group": "다", "recruitmentCount": 99, "field": "humanities" },
  { "key": "da-biosystems", "department": "바이오시스템대학(광역화 모집단위)", "group": "다", "recruitmentCount": 24, "field": "natural3" },
  { "key": "da-education", "department": "교육학과", "group": "다", "recruitmentCount": 11, "field": "humanities" },
  { "key": "da-korean-education", "department": "국어교육과", "group": "다", "recruitmentCount": 12, "field": "humanities" },
  { "key": "da-history-education", "department": "역사교육과", "group": "다", "recruitmentCount": 11, "field": "humanities" },
  { "key": "da-geography-education", "department": "지리교육과", "group": "다", "recruitmentCount": 11, "field": "humanities" },
  { "key": "da-math-education", "department": "수학교육과", "group": "다", "recruitmentCount": 11, "field": "natural3" },
  { "key": "da-home-education", "department": "가정교육과", "group": "다", "recruitmentCount": 11, "field": "humanities" },
  { "key": "da-open-humanities", "department": "열린전공학부(인문)", "group": "다", "recruitmentCount": 61, "field": "humanities" },
  { "key": "da-open-natural", "department": "열린전공학부(자연)", "group": "다", "recruitmentCount": 58, "field": "natural3" }
] as const;

function donggukWeights(field: string) {
  if (field === "computerAiHumanities") return { koreanWeight:25, mathWeight:35, englishWeight:15, inquiryWeight:25 };
  if (field === "humanities") return { koreanWeight:35, mathWeight:25, englishWeight:15, inquiryWeight:25 };
  if (field === "practical-sport") return { koreanWeight:35, mathWeight:25, englishWeight:15, inquiryWeight:25 };
  if (field === "practical-sculpture") return { koreanWeight:45, mathWeight:0, englishWeight:15, inquiryWeight:40 };
  return { koreanWeight:25, mathWeight:35, englishWeight:15, inquiryWeight:25 };
}

export const donggukAdmissions2027: RegularAdmission[] = DONGGUK_ROWS.map((row) => {
  const practical = row.field.startsWith("practical");
  const natural = row.field.startsWith("natural");
  const mathBonus = row.field === "natural1" || row.field === "natural3";
  const scienceBonus = row.field === "natural2" || row.field === "natural3";
  const socialBonus = row.field === "computerAiHumanities";
  const weights = donggukWeights(row.field);
  const csatShare = practical ? 60 : row.group === "다" ? 90 : 100;
  return {
    id: `dongguk-seoul-${row.key}`,
    universityId: "dongguk-seoul",
    universityName: "동국대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.field === "practical-sport" ? "예체능·체육"
      : row.field === "practical-sculpture" ? "예체능"
      : row.field === "natural1" || row.field === "natural2" || row.field === "natural3" ? "자연·공학"
      : row.department.startsWith("경영대학") ? "경영·경제"
      : "인문·사회",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    ...weights,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:200, math:200, inquiry:200 },
    finalScoreMultiplier: csatShare * 10,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionTablesByType: DONGGUK_INQUIRY_CONVERSION_TABLES,
    inquiryConversionPending: false,
    inquiryConversionSourceUrl: "https://ipsi.dongguk.edu/common/downLoad.asp?strFileName=2027%ED%95%99%EB%85%84%EB%8F%84_%EB%8F%99%EA%B5%AD%EB%8C%80_%ED%83%90%EA%B5%AC%EB%B3%80%ED%99%98%ED%91%9C%EC%A4%80%EC%A0%90%EC%88%98%ED%91%9C%28%EA%B2%8C%EC%8B%9C%EC%9A%A9%29.xlsx&strRealFileName=%2Fupload%2Ffile%2F20261214160352NZJM2M.XLSX",
    mathChoiceBonusRequired: mathBonus,
    mathChoiceBonusRate: mathBonus ? { "미적분":0.03, "기하":0.03, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: scienceBonus || socialBonus,
    inquiryTypeBonusRate: scienceBonus
      ? { "사탐":0, "과탐":0.03, "직탐":0 }
      : socialBonus ? { "사탐":0.03, "과탐":0, "직탐":0 } : undefined,
    englishGradeTable: DONGGUK_ENGLISH,
    englishMaximumScore: 200,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: DONGGUK_HISTORY,
    studentRecordWeight: row.group === "다" ? 10 : undefined,
    curriculumEvaluationRequired: row.group === "다" ? true : undefined,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practical ? "실기평가 점수 미입력(수능 60%, 실기 40%)" : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 },
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceUseMostSevereOnly: true,
    schoolViolencePenaltyNote: "일반전형: 학교폭력 1~3호 0점, 4호 100점, 5호 200점, 6호 300점, 7호 400점 감점, 8~9호 불합격(사정 제외). 복수 조치사항은 상위 조치사항 적용.",
    subjectContributionRoundingDecimals: 3,
    calculationVerified: true,
    sourceUrl: DONGGUK_SOURCE,
    verifiedAt: "2026-12-18",
    ...(row.key === "ga-economics" ? { benchmarkYear: 2026, benchmarkCutline70: 686.51, benchmarkTotalScore: 1000, benchmarkScoreComponent: "totalScore" as const, benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0206928&searchSyr=2026&unvCd=0000100", benchmarkComparable: true, benchmarkDepartment: "경제학과" }
      : row.key === "na-computer-ai" ? { benchmarkYear: 2026, benchmarkCutline70: 693.2, benchmarkTotalScore: 1000, benchmarkScoreComponent: "totalScore" as const, benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?ruCd=0248996&searchSyr=2026&unvCd=0000100", benchmarkComparable: true, benchmarkDepartment: "컴퓨터·AI학부" }
      : row.key === "na-pharmacy" ? { benchmarkYear: 2026, benchmarkCutline70: 725.04, benchmarkTotalScore: 1000, benchmarkScoreComponent: "totalScore" as const, benchmarkSourceUrl: "https://www.adiga.kr/ucp/cls/uni/classUnivAdmssPopup.do?pagination.currentPage=8&ruCd=X&searchSyr=2026&slcnTypeCd=05&unvCd=0000100", benchmarkComparable: true, benchmarkDepartment: "약학과" }
      : {}),
    note: row.group === "다"
      ? `2027 일반전형 다군. 수능 ${csatShare}% + 학생부평가 10%. ${natural ? "자연계열" : "인문계열"} 수능 영역별 반영비율 적용. 탐구 변환표는 2026-12-14 공식 XLSX 원본의 백분위 0~100 전 구간을 반영·대조 완료. 학생부 정성평가 점수 미입력으로 최종 판정 보류.`
      : practical
        ? `2027 일반전형 ${row.group}군. 수능 60% + 실기 40%. 탐구 변환표는 2026-12-14 공식 XLSX 원본의 백분위 0~100 전 구간을 반영·대조 완료. 대학별 실기점수 미입력으로 최종 판정 보류.`
        : natural
          ? `2027 일반전형 ${row.group}군 자연계열. 국어25·수학35·영어15·탐구25. ${row.field === "natural1" ? "수학 미적분·기하 표준점수 3% 가산" : row.field === "natural2" ? "과탐 과목별 변환표준점수 3% 가산" : "수학 미적분·기하 3% 및 과탐 과목별 3% 가산"}. 탐구 변환표는 2026-12-14 공식 XLSX 원본의 백분위 0~100 전 구간을 반영·대조 완료.`
          : row.field === "computerAiHumanities"
            ? "2027 일반전형 컴퓨터·AI학부(인문). 인문 모집단위이나 국어25·수학35·영어15·탐구25 반영, 사탐 과목별 변환표준점수 3% 가산. 공식 산식 예시로 회귀검증."
            : "2027 일반전형 가·나군 인문계열. 국어35·수학25·영어15·탐구25. 탐구 변환표는 2026-12-14 공식 XLSX 원본의 백분위 0~100 전 구간을 반영·대조 완료."
  };
});

if (donggukAdmissions2027.length !== 55 ||
    donggukAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 1166) {
  throw new Error("동국대 2027 일반전형 모집단위·인원 검증 실패");
}
