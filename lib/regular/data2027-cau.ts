import type { RegularAdmission } from "./types";

// 중앙대학교 2027 정시 수능(일반) 최종 모집요강 p.15~20, p.56~57 공식 원문 재대조 (서울캠퍼스, 2026-12-18).
// 서울캠퍼스 44개 모집단위 1,444명: 수능 90%+출결 10%, 체육교육과는 수능 80%+서류 20%.
// 다빈치캠퍼스 13개 모집단위는 경기권 작업 순서에 따라 기존 데이터·검증일을 유지한다.
// 기회균형·계약정원·실기형 별도전형은 제외. 2026-12-18 공식 정시 공지 목록 재확인: 12/15 입학상담 안내, 12/09 학생부 제출 안내가 최신이며 2027 탐구 변환표 공지는 없어 변환표 입력·최종 계산은 계속 보류.
const CAU_SOURCE = "https://admission.cau.ac.kr/file/pdfDown.pdf?ofn=cau2027.pdf&sfn=20260901055935966_c1b3b13829d64e208b27824d73e5eee2.pdf";
const CAU_ENGLISH = { 1:100, 2:98, 3:95, 4:92, 5:86, 6:75, 7:64, 8:58, 9:50 } as const;
const CAU_HISTORY_HUMANITIES_NATURAL = { 1:10, 2:10, 3:10, 4:10, 5:9.6, 6:9.2, 7:8.8, 8:8.4, 9:8 } as const;
const CAU_HISTORY_ARTS = { 1:10, 2:10, 3:10, 4:10, 5:10, 6:9.6, 7:9.2, 8:8.8, 9:8.4 } as const;
const CAU_ATTENDANCE = [{maxDays:4,score:100},{maxDays:9,score:99.5},{maxDays:99999,score:99}] as const;

// 2026-12-21 중앙대 입학처 공식 탐구영역 통합 변환표준점수 PDF p.1.
// 일반 가군·나군(계약정원 제외) 및 다군/산업보안 계약정원 나군의 표를 분리해 백분위 100~0 전수 반영.
const makeCauInquiryTable = (values: string) => Object.fromEntries(values.split(",").map((value,index)=>[String(100-index),Number(value)]));
const CAU_INQUIRY_TABLE_GENERAL = makeCauInquiryTable("71.06,70.16,69.43,68.78,68.25,67.72,67.27,66.82,66.35,65.90,65.53,65.13,64.76,64.44,64.13,63.82,63.50,63.18,62.85,62.57,61.99,61.43,61.02,60.59,60.18,59.52,58.84,58.18,57.78,57.45,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.75,52.30,51.90,51.48,51.07,50.69,50.31,49.93,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53");
const CAU_INQUIRY_TABLE_CONTRACT = makeCauInquiryTable("71.06,70.47,69.88,69.35,69.06,68.80,68.53,68.32,68.13,67.90,67.67,67.47,67.16,66.85,66.54,66.08,65.62,65.18,64.77,64.17,63.58,63.00,62.44,62.03,61.60,61.14,60.43,59.70,58.99,58.29,57.81,57.33,56.83,56.32,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.75,52.30,51.90,51.48,51.07,50.69,50.31,49.93,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.47,30.53");
const CAU_ROWS = [
  ["seoul-korean-literature","서울","가",14,"humanities","humanities","국어국문학부 - 국어국문학"],
  ["seoul-english-literature","서울","가",34,"humanities","humanities","영어영문학과"],
  ["seoul-japanese-literature","서울","나",10,"humanities","humanities","아시아문화학부 - 일본어문학"],
  ["seoul-chinese-literature","서울","나",12,"humanities","humanities","아시아문화학부 - 중국어문학"],
  ["seoul-philosophy","서울","나",12,"humanities","humanities","철학과"],
  ["seoul-history","서울","나",12,"humanities","humanities","역사학과"],
  ["seoul-political-international","서울","가",20,"humanities","social","정치국제학과"],
  ["seoul-psychology","서울","가",19,"humanities","social","심리학과"],
  ["seoul-library-information","서울","나",14,"humanities","social","문헌정보학과"],
  ["seoul-social-welfare","서울","나",19,"humanities","social","사회복지학부"],
  ["seoul-sociology","서울","나",21,"humanities","social","사회학과"],
  ["seoul-urban-realestate","서울","나",18,"humanities","social","도시계획·부동산학과"],
  ["seoul-public-administration","서울","가",54,"humanities","social","공공인재학부"],
  ["seoul-media-communication","서울","가",24,"humanities","social","미디어커뮤니케이션학부"],
  ["seoul-education","서울","나",12,"humanities","humanities","교육학과"],
  ["seoul-early-childhood-education","서울","나",10,"humanities","humanities","유아교육과"],
  ["seoul-english-education","서울","나",20,"humanities","humanities","영어교육과"],
  ["seoul-economics","서울","나",54,"humanities","social","경제학부"],
  ["seoul-applied-statistics","서울","가",14,"humanities","social","응용통계학과"],
  ["seoul-advertising-public-relations","서울","나",17,"humanities","social","광고홍보학부 - 광고홍보학"],
  ["seoul-international-logistics","서울","가",15,"humanities","social","국제물류학과"],
  ["seoul-business","서울","다",211,"humanities","social","경영학부 - 경영학"],
  ["seoul-global-finance","서울","가",24,"humanities","social","경영학부 - 글로벌금융"],
  ["seoul-nursing-humanities","서울","나",50,"humanities","social","간호학과(인문)"],
  ["seoul-physical-education","서울","나",15,"sports","sports-doc","체육교육과"],
  ["seoul-film","서울","나",22,"arts","arts","공연영상창작학부 - 영화"],
  ["seoul-industrial-security","서울","나",28,"natural","natural","산업보안학과(자연)"],
  ["seoul-physics","서울","나",16,"natural","natural","물리학과"],
  ["seoul-chemistry","서울","나",16,"natural","natural","화학과"],
  ["seoul-life-science","서울","가",19,"natural","natural","생명과학과"],
  ["seoul-mathematics","서울","가",16,"natural","natural","수학과"],
  ["seoul-civil-environment","서울","나",22,"natural","natural","사회기반시스템공학부 - 건설환경플랜트공학"],
  ["seoul-urban-systems","서울","나",12,"natural","natural","사회기반시스템공학부 - 도시시스템공학"],
  ["seoul-architecture","서울","나",35,"natural","natural","건축학부"],
  ["seoul-energy-systems","서울","나",33,"natural","natural","에너지시스템공학부"],
  ["seoul-chemical-engineering","서울","가",33,"natural","natural","화학공학과"],
  ["seoul-mechanical-engineering","서울","가",70,"natural","natural","기계공학부"],
  ["seoul-ict-open-major","서울","다",150,"natural","natural","[전공개방]창의ICT공과대학"],
  ["seoul-semiconductor","서울","나",12,"natural","natural","지능형반도체공학과"],
  ["seoul-software","서울","다",86,"natural","natural","소프트웨어학부"],
  ["seoul-ai","서울","가",19,"natural","natural","AI학과"],
  ["seoul-pharmacy","서울","가",48,"natural","natural","약학부"],
  ["seoul-medicine","서울","나",42,"natural","natural","의학부"],
  ["seoul-nursing-natural","서울","나",40,"natural","natural","간호학과(자연)"],
  ["davinci-animal-bio","다빈치","가",25,"natural","natural","생명자원공학부 - 동물생명공학"],
  ["davinci-plant-bio","다빈치","가",22,"natural","natural","생명자원공학부 - 식물생명공학"],
  ["davinci-food-engineering","다빈치","가",35,"natural","natural","식품공학부 - 식품공학"],
  ["davinci-food-nutrition","다빈치","가",20,"natural","natural","식품공학부 - 식품영양학"],
  ["davinci-systems-biology","다빈치","가",22,"natural","natural","시스템생명공학과"],
  ["davinci-advanced-materials","다빈치","나",18,"natural","natural","첨단소재공학과"],
  ["davinci-arts-engineering","다빈치","나",55,"natural","natural","예술공학부"],
  ["davinci-photo","다빈치","나",23,"arts","arts","공연영상창작학부 - 사진"],
  ["davinci-craft","다빈치","가",6,"arts","arts","디자인학부 - 공예"],
  ["davinci-industrial-design","다빈치","가",8,"arts","arts","디자인학부 - 산업디자인"],
  ["davinci-visual-design","다빈치","가",7,"arts","arts","디자인학부 - 시각디자인"],
  ["davinci-interior-design","다빈치","가",10,"arts","arts","디자인학부 - 실내환경디자인"],
  ["davinci-fashion","다빈치","가",23,"arts","arts","디자인학부 - 패션"]
] as const;

export const cauAdmissions2027: RegularAdmission[] = CAU_ROWS.map(([key,campus,group,recruitmentCount,field,weightType,department]) => {
  const sportsDocument = field === "sports";
  const arts = field === "arts";
  const natural = field === "natural";
  const humanitiesWeights = weightType === "humanities"
    ? { koreanWeight:35, mathWeight:30, inquiryWeight:35 }
    : { koreanWeight:30, mathWeight:40, inquiryWeight:30 };
  const weights = natural
    ? { koreanWeight:30, mathWeight:35, inquiryWeight:35 }
    : arts || sportsDocument
      ? { koreanWeight:35, mathWeight:30, inquiryWeight:35 }
      : humanitiesWeights;
  return {
    id: `cau-${key}`,
    universityId: "cau",
    universityName: "중앙대학교",
    region: campus === "서울" ? "서울" : "경기",
    department,
    majorGroup: natural ? "자연·공학" : arts || sportsDocument ? "예체능" : "인문·사회",
    group,
    recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    ...weights,
    englishWeight: 0,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    subjectScoreMultiplier: 5,
    finalScoreMultiplier: sportsDocument ? 0.8 : 0.9,
    englishGradeTable: CAU_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: arts || sportsDocument ? CAU_HISTORY_ARTS : CAU_HISTORY_HUMANITIES_NATURAL,
    inquiryConversionRequired: true,
    inquiryConversionPending: false,
    inquiryConversionTable: key === "seoul-industrial-security" ? CAU_INQUIRY_TABLE_CONTRACT : CAU_INQUIRY_TABLE_GENERAL,
    inquiryConversionSourceUrl: "https://admission.cau.ac.kr/submenu.do?menuurl=veJEDRas9jPuZlc1XLA3Yg%3D%3D",
    inquiryTypeBonusRequired: weightType === "humanities" || natural,
    inquiryTypeBonusRate: weightType === "humanities"
      ? { "사탐":0.05, "과탐":0, "직탐":0 }
      : natural ? { "사탐":0, "과탐":0.05, "직탐":0 } : undefined,
    studentRecordWeight: sportsDocument ? 20 : 10,
    attendanceScoreByAbsenceDays: sportsDocument ? undefined : CAU_ATTENDANCE.map(row=>({...row})),
    curriculumEvaluationRequired: sportsDocument,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:10, 2:10, 3:10, 4:50, 5:50, 6:100, 7:100 },
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceUseMostSevereOnly: true,
    schoolViolencePenaltyNote: "중앙대 2027 정시 학교폭력 조치: 1~3호 10점, 4~5호 50점, 6~7호 100점 감점(총점 1,000점 기준), 8~9호 부적격. 복수 조치는 높은 호수 기준 적용.",
    calculationVerified: campus === "서울",
    sourceUrl: CAU_SOURCE,
    verifiedAt: campus === "서울" ? "2026-12-21" : "2026-12-01",
    note: sportsDocument
      ? "2027 중앙대 정시 수능(일반) 체육교육과 나군 15명. 수능 80%+서류평가 20%로 선발하며 서류평가 점수 미입력, 탐구 변환표준점수표 발표 대기, 학교폭력 조치사항 미입력으로 최종 판정 보류."
      : "2027 중앙대 정시 수능(일반) " + campus + "캠퍼스 " + (arts ? "예체능" : natural ? "자연" : "인문") + "계열. 국어·수학 표준점수, 탐구 2과목 변환표준점수 합, 영어·한국사 등급별 가산점 적용 후 수능 90% 반영. " + (natural ? "과학탐구 과목별 5% 가산(탐구 변환표준점수표 확보 후 적용). " : weightType === "humanities" ? "인문대학·사범대학은 사회탐구 과목별 5% 가산(탐구 변환표준점수표 확보 후 적용). " : "") + "출결은 미인정 결석 4일 이하 100점, 5~9일 99.5점, 10일 이상 99점. 2026-12-21 공식 탐구 변환표 반영 완료. 지원자별 학교폭력 감점 및 출결 등 미입력 요소 확인 전까지 최종 판정 보류."
  };
});

const cauTotals = cauAdmissions2027.reduce<Record<string, number>>((totals,row) => {
  totals[row.group] += row.recruitmentCount ?? 0;
  totals[row.region] += row.recruitmentCount ?? 0;
  totals.total += row.recruitmentCount ?? 0;
  return totals;
},{가:0,나:0,다:0,서울:0,경기:0,total:0});

if (cauAdmissions2027.length !== 57 ||
    cauTotals.가 !== 601 || cauTotals.나 !== 670 || cauTotals.다 !== 447 ||
    cauTotals.서울 !== 1444 || cauTotals.경기 !== 274 || cauTotals.total !== 1718) {
  throw new Error("중앙대 2027 정시 수능 일반 모집단위·인원 검증 실패");
}
