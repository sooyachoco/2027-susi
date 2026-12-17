import type { RegularAdmission } from "./types";

// 한국외국어대학교 2027 정시 최종 모집요강 p.18-19, p.30-31 재대조 (서울캠퍼스, 2026-12-09). 2026-12-15 대학 발표 인용 기사로 서울 모집인원·군별 합계 및 계열별 반영비율 재확인.
// 서울캠퍼스 47개 모집단위 547명: 가군 160명, 나군 312명, 다군 75명.
// 글로벌·송도 캠퍼스는 경기권·인천권 작업 순서에 따라 기존 검증일을 유지한다.
// 2027 탐구 통합변환표는 2026-12-15 입학처 공식 첨부 PDF를 반영했다. 학교폭력 복수 조치 처리 기준 미명시로 복수 조치 입력 시 최종 판정은 보류한다. 국어·수학 최고점은 139점, 탐구 변환표 최고점은 69.24점으로 반영.
const HUFS_SOURCE = "https://adms.hufs.ac.kr/cms/FR_CON/index.do?MENU_ID=180";
const HUFS_ENGLISH_20 = { 1:200, 2:198, 3:194, 4:188, 5:180, 6:170, 7:150, 8:120, 9:0 } as const;
const HUFS_ENGLISH_15 = { 1:150, 2:148.5, 3:145.5, 4:141, 5:135, 6:127.5, 7:112.5, 8:90, 9:0 } as const;
// The normalized-standard-sum branch applies history adjustments after the final multiplier; store official point deductions directly.
const HUFS_HISTORY = { 1:0, 2:0, 3:0, 4:-0.2, 5:-0.4, 6:-0.6, 7:-0.8, 8:-1, 9:-2 } as const;

const HUFS_INQUIRY_CONVERSION_SOURCE = "https://adms.hufs.ac.kr/cms/FrBbsCon/BoardView.do?BBS_SEQ=21234&BOARD_SEQ=4&MENU_ID=380&SITE_NO=2";
// 2026-12-15 한국외대 입학처 공식 첨부 PDF의 인문·자연 공통 사탐·과탐 변환표(백분위 100→0).
const HUFS_INQUIRY_CONVERSION_VALUES = [
  69.24, 69.18, 68.82, 68.18, 68.1, 67.51, 67.4, 67.14, 65.85, 65.75, 65.54, 65.11, 64.78, 64.59, 64.03, 63.55, 63.43, 62.6, 62.35, 61.73, 61.68, 61.12, 61.05, 60.72, 60.6, 59.74, 59.62, 58.42, 58.17, 57.94, 57.55, 57.44, 56.78, 56.36, 56.24, 56.05, 55.15, 54.69, 54.52, 54.37, 54.11, 53.04, 52.95, 52.83, 52.12, 51.85, 51.58, 50.91, 50.52, 50.41, 50.05, 49.87, 49.08, 48.47, 48.41, 48.13, 47.35, 47.24, 46.71, 46.53, 46.07, 45.7, 45.16, 44.66, 44.55, 44.04, 43.75, 43.4, 42.92, 42.61, 41.81, 41.76, 41.28, 40.88, 40.6, 40.06, 39.79, 39.25, 39.23, 38.95, 38.01, 37.79, 37.28, 37.02, 36.65, 36.44, 35.91, 35.48, 35.19, 34.69, 34.28, 34.03, 33.63, 33, 32.51, 32.36, 32.04, 31.64, 31.1, 30.73, 30.39
] as const;
const HUFS_INQUIRY_CONVERSION: Record<string, number> = Object.fromEntries(
  HUFS_INQUIRY_CONVERSION_VALUES.map((value, index) => [String(100 - index), value]),
);
if (HUFS_INQUIRY_CONVERSION_VALUES.length !== 101 || HUFS_INQUIRY_CONVERSION_VALUES.some((value, index, all) =>
  !Number.isFinite(value) || (index > 0 && value > all[index - 1]))) {
  throw new Error("한국외대 2027 탐구 변환표 101개 값 검증 실패");
}

type Row = { campus: "seoul" | "global" | "songdo"; group: "가" | "나" | "다"; key: string; department: string; count: number; field: "A" | "B" | "N"; majorGroup?: string };
const HUFS_ROWS: Row[] = [
  { campus:"seoul", group:"가", key:"ellt", department:"ELLT학과", count:14, field:"B" },
  { campus:"seoul", group:"가", key:"malay-indonesia", department:"말레이·인도네시아학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"thai", department:"태국학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"vietnamese", department:"베트남학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"india-southasia", department:"인도·남아시아학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"arabic", department:"아랍어과", count:8, field:"A" },
  { campus:"seoul", group:"가", key:"turkiye-azerbaijan", department:"튀르키예·아제르바이잔학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"persian-iran", department:"페르시아어·이란학과", count:5, field:"A" },
  { campus:"seoul", group:"가", key:"mongolian", department:"몽골학과", count:4, field:"A" },
  { campus:"seoul", group:"가", key:"special-india-asean", department:"특수외국어(인도·아세안지역)계열", count:16, field:"A" },
  { campus:"seoul", group:"가", key:"special-middle-east", department:"특수외국어(중동지역)계열", count:14, field:"A" },
  { campus:"seoul", group:"가", key:"chinese-language-culture", department:"중국언어문화학부", count:10, field:"A" },
  { campus:"seoul", group:"가", key:"japanese-language-culture", department:"일본언어문화학부", count:10, field:"A" },
  { campus:"seoul", group:"가", key:"english-education", department:"영어교육과", count:10, field:"A" },
  { campus:"seoul", group:"가", key:"korean-education", department:"한국어교육과", count:10, field:"A" },
  { campus:"seoul", group:"가", key:"social-science-ai", department:"Social Science & AI융합학부", count:4, field:"B" },
  { campus:"seoul", group:"가", key:"ai-convergence-seoul", department:"AI융합대학(서울)[통합모집]", count:22, field:"N" },
  { campus:"seoul", group:"가", key:"international-studies", department:"국제학부", count:4, field:"B" },
  { campus:"seoul", group:"가", key:"language-trade", department:"Language & Trade학부", count:4, field:"B" },
  { campus:"global", group:"가", key:"semiconductor-major", department:"반도체전자공학부(반도체공학전공)", count:9, field:"N" },
  { campus:"global", group:"가", key:"biomedical-engineering", department:"바이오메디컬공학부", count:8, field:"N" },
  { campus:"global", group:"가", key:"digital-content", department:"디지털콘텐츠학부", count:8, field:"A" },
  { campus:"global", group:"가", key:"ai-data-convergence", department:"AI데이터융합학부", count:5, field:"N" },
  { campus:"global", group:"가", key:"climate-change-convergence", department:"기후변화융합학부", count:7, field:"N" },
  { campus:"seoul", group:"나", key:"english-literature-culture", department:"영미문학·문화학과", count:14, field:"A" },
  { campus:"seoul", group:"나", key:"english-interpretation-translation", department:"영어통번역학과", count:11, field:"A" },
  { campus:"seoul", group:"나", key:"english-college", department:"영어대학[통합모집]", count:25, field:"A" },
  { campus:"seoul", group:"나", key:"french", department:"프랑스어학부", count:14, field:"A" },
  { campus:"seoul", group:"나", key:"german", department:"독일어과", count:15, field:"A" },
  { campus:"seoul", group:"나", key:"russian", department:"노어과", count:8, field:"A" },
  { campus:"seoul", group:"나", key:"spanish", department:"스페인어과", count:15, field:"A" },
  { campus:"seoul", group:"나", key:"italian", department:"이탈리아어과", count:5, field:"A" },
  { campus:"seoul", group:"나", key:"portuguese", department:"포르투갈어과", count:5, field:"A" },
  { campus:"seoul", group:"나", key:"dutch", department:"네덜란드어과", count:5, field:"A" },
  { campus:"seoul", group:"나", key:"scandinavian", department:"스칸디나비아어과", count:5, field:"A" },
  { campus:"seoul", group:"나", key:"core-foreign-languages", department:"핵심외국어계열", count:37, field:"A" },
  { campus:"seoul", group:"나", key:"special-europe", department:"특수외국어(유럽지역)계열", count:16, field:"A" },
  { campus:"seoul", group:"나", key:"chinese-diplomacy-trade", department:"중국외교통상학부", count:9, field:"A" },
  { campus:"seoul", group:"나", key:"china-college", department:"중국학대학[통합모집]", count:13, field:"A" },
  { campus:"seoul", group:"나", key:"japan-convergence", department:"융합일본지역학부", count:6, field:"A" },
  { campus:"seoul", group:"나", key:"japan-college", department:"일본학대학[통합모집]", count:10, field:"A" },
  { campus:"seoul", group:"나", key:"political-science", department:"정치외교학과", count:10, field:"B" },
  { campus:"seoul", group:"나", key:"public-administration", department:"행정학과", count:10, field:"B" },
  { campus:"seoul", group:"나", key:"media-communication", department:"미디어커뮤니케이션학부", count:12, field:"B" },
  { campus:"seoul", group:"나", key:"social-sciences-college", department:"사회과학대학[통합모집]", count:21, field:"B" },
  { campus:"seoul", group:"나", key:"international-trade", department:"국제통상학과", count:9, field:"B" },
  { campus:"seoul", group:"나", key:"economics", department:"경제학부", count:15, field:"B" },
  { campus:"seoul", group:"나", key:"business-college-seoul", department:"상경대학[통합모집]", count:17, field:"B" },
  { campus:"seoul", group:"나", key:"language-diplomacy", department:"Language & Diplomacy학부", count:5, field:"B" },
  { campus:"global", group:"나", key:"philosophy", department:"철학과", count:10, field:"A" },
  { campus:"global", group:"나", key:"history", department:"사학과", count:10, field:"A" },
  { campus:"global", group:"나", key:"language-cognition-science", department:"언어인지과학과", count:10, field:"A" },
  { campus:"global", group:"나", key:"humanities-college", department:"인문대학[통합모집]", count:21, field:"A" },
  { campus:"global", group:"나", key:"polish", department:"폴란드학과", count:13, field:"A" },
  { campus:"global", group:"나", key:"romanian", department:"루마니아학과", count:12, field:"A" },
  { campus:"global", group:"나", key:"czech-slovak", department:"체코·슬로바키아학과", count:12, field:"A" },
  { campus:"global", group:"나", key:"hungarian", department:"헝가리학과", count:12, field:"A" },
  { campus:"global", group:"나", key:"serbian-croatian", department:"세르비아·크로아티아학과", count:12, field:"A" },
  { campus:"global", group:"나", key:"greek-bulgarian", department:"그리스·불가리아학과", count:9, field:"A" },
  { campus:"global", group:"나", key:"central-asian", department:"중앙아시아학과", count:9, field:"A" },
  { campus:"global", group:"나", key:"african-studies", department:"아프리카학부", count:14, field:"A" },
  { campus:"global", group:"나", key:"ukrainian", department:"우크라이나학과", count:6, field:"A" },
  { campus:"global", group:"나", key:"korean-studies", department:"한국학과", count:6, field:"A" },
  { campus:"global", group:"나", key:"national-strategic-languages", department:"국가전략언어계열", count:52, field:"A" },
  { campus:"global", group:"나", key:"computer-science", department:"컴퓨터공학부", count:28, field:"N" },
  { campus:"global", group:"나", key:"ai-robotics", department:"AI로봇공학과", count:15, field:"N" },
  { campus:"global", group:"나", key:"semiconductor-electronics", department:"반도체전자공학부(전자공학전공)", count:9, field:"N" },
  { campus:"global", group:"나", key:"industrial-management-engineering", department:"산업경영공학과", count:9, field:"N" },
  { campus:"global", group:"나", key:"engineering-series", department:"공과계열", count:67, field:"N" },
  { campus:"seoul", group:"다", key:"business", department:"경영학부", count:28, field:"B" },
  { campus:"seoul", group:"다", key:"language-ai-seoul", department:"Language & AI융합학부", count:4, field:"N" },
  { campus:"seoul", group:"다", key:"free-major-seoul", department:"자유전공학부(서울)", count:43, field:"A" },
  { campus:"global", group:"다", key:"global-business-technology", department:"Global Business & Technology학부", count:14, field:"B" },
  { campus:"global", group:"다", key:"international-finance", department:"국제금융학과", count:5, field:"B" },
  { campus:"global", group:"다", key:"business-college", department:"경상대학[통합모집]", count:19, field:"B" },
  { campus:"global", group:"다", key:"mathematics", department:"수학과", count:10, field:"N" },
  { campus:"global", group:"다", key:"statistics", department:"통계학과", count:10, field:"N" },
  { campus:"global", group:"다", key:"electronic-physics", department:"전자물리학과", count:10, field:"N" },
  { campus:"global", group:"다", key:"environmental-science", department:"환경학과", count:9, field:"N" },
  { campus:"global", group:"다", key:"biotechnology", department:"생명공학과", count:9, field:"N" },
  { campus:"global", group:"다", key:"chemistry", department:"화학과", count:9, field:"N" },
  { campus:"global", group:"다", key:"natural-sciences-college", department:"자연과학대학[통합모집]", count:48, field:"N" },
  { campus:"global", group:"다", key:"convergence-talent", department:"융합인재학부", count:16, field:"B" },
  { campus:"global", group:"다", key:"tourism-wellness", department:"투어리즘 & 웰니스학부", count:8, field:"A" },
  { campus:"global", group:"다", key:"global-sports-industry", department:"글로벌스포츠산업학부", count:8, field:"B" },
  { campus:"global", group:"다", key:"culture-technology-college", department:"Culture & Technology융합대학[통합모집]", count:30, field:"A" },
  { campus:"global", group:"다", key:"finance-ai", department:"Finance & AI융합학부", count:5, field:"B" },
  { campus:"global", group:"다", key:"ai-convergence-global", department:"AI융합대학(글로벌)[통합모집]", count:25, field:"N" },
  { campus:"global", group:"다", key:"free-major-global", department:"자유전공학부(글로벌)", count:102, field:"A" },
  { campus:"songdo", group:"다", key:"global-bio-business-songdo", department:"글로벌바이오 & 비즈니스융합학부", count:20, field:"B", majorGroup:"자연·공학" },
];

export const hufsAdmissions2027: RegularAdmission[] = HUFS_ROWS.map((row) => {
  const weights = row.field === "A" ? { koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 } : row.field === "B" ? { koreanWeight:30, mathWeight:35, englishWeight:15, inquiryWeight:20 } : { koreanWeight:20, mathWeight:35, englishWeight:15, inquiryWeight:30 };
  const english20 = row.field === "A";
  return {
    id: `hufs-${row.campus}-${row.group}-${row.key}`,
    universityId: row.campus === "seoul" ? "hufs-seoul" : row.campus === "songdo" ? "hufs-songdo" : "hufs-global",
    universityName: "한국외국어대학교",
    region: row.campus === "seoul" ? "서울" : row.campus === "songdo" ? "인천" : "경기",
    department: row.department,
    majorGroup: row.majorGroup ?? (row.field === "N" ? "자연·공학" : row.field === "B" ? "경영·경제" : "인문·사회"),
    group: row.group,
    recruitmentCount: row.count,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"표준점수" },
    ...weights,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean: 139, math: 139, inquiry: 69.24 },
    finalScoreMultiplier: 1000,
    englishMaximumScore: english20 ? 200 : 150,
    englishGradeTable: english20 ? HUFS_ENGLISH_20 : HUFS_ENGLISH_15,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: HUFS_HISTORY,
    gradeAdjustmentsAfterFinalMultiplier: true,
    inquiryConversionRequired: true,
    inquiryConversionTable: HUFS_INQUIRY_CONVERSION,
    inquiryConversionSourceUrl: HUFS_INQUIRY_CONVERSION_SOURCE,
    inquiryConversionPending: false,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.01, 3:0.01, 4:0.10, 5:0.10, 6:0.20, 7:0.20, 8:1, 9:1 },
    schoolViolencePenaltyBaseScore: 1000,
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027 한국외대 정시 전 전형: 총점 1,000점 기준. 1~3호 각 1%, 4~5호 각 10%, 6~7호 각 20%, 8~9호 각 100% 감점(과락·사정 제외). 복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: row.campus === "seoul",
    benchmarkComparable: false,
    sourceUrl: HUFS_SOURCE,
    verifiedAt: row.campus === "seoul" ? "2026-12-17" : "2026-11-25",
    note: "2027 정시 일반전형 수능 100%(총점 1,000). 국어·수학 표준점수, 탐구 2과목 백분위 활용 자체 변환표준점수 합산. 2026-12-15 공개된 인문·자연 공통 사탐·과탐 공식 변환표를 반영. 한국사 4~9등급 총점 감점 적용. 학교폭력 복수 조치 처리 기준 미명시로 복수 조치 입력 시 최종 판정 보류. 모집인원은 수시 이월 전 기준.",
  };
});

export const HUFS_2027_SOURCE_AUDIT = {
  rows: HUFS_ROWS.length,
  seats: HUFS_ROWS.reduce((sum, row) => sum + row.count, 0),
  campusSeats: HUFS_ROWS.reduce((sum, row) => sum + row.count, 0),
  seoulSeats: HUFS_ROWS.filter((row) => row.campus === "seoul").reduce((sum, row) => sum + row.count, 0),
  globalSeats: HUFS_ROWS.filter((row) => row.campus === "global").reduce((sum, row) => sum + row.count, 0),
};
