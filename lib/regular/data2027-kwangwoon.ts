import type { RegularAdmission } from "./types";

// 광운대학교 2027학년도 최종 정시 모집요강 기준.
// 모집단위별 수능 변환표준점수(탐구)는 발표 전이므로 환산점수·합격판정은 보류한다.
const SOURCE = "https://iphak.kw.ac.kr/mojib/mojib.php?m_type=JEONGSI&m_year=2027";
const ENGLISH = { 1:200, 2:198, 3:195, 4:190, 5:182, 6:170, 7:158, 8:146, 9:0 } as const;
// 엔진은 한국사 가산점을 최종 총점에 10배하여 반영한다.
const HISTORY = { 1:1, 2:1, 3:1, 4:1, 5:0.98, 6:0.96, 7:0.94, 8:0.92, 9:0.9 } as const;

type Row = {
  key: string;
  department: string;
  group: "가" | "나" | "다";
  count: number;
  field: "natural" | "humanities" | "business" | "sports";
};

const ROWS: Row[] = [
  {key:"ga-electronics",department:"전자공학과",group:"가",count:18,field:"natural"},
  {key:"ga-electronic-communication",department:"전자통신공학과",group:"가",count:5,field:"natural"},
  {key:"ga-electronic-convergence",department:"전자융합공학과",group:"가",count:5,field:"natural"},
  {key:"ga-electrical",department:"전기공학과",group:"가",count:5,field:"natural"},
  {key:"ga-electronic-materials",department:"전자재료공학과",group:"가",count:5,field:"natural"},
  {key:"ga-semiconductor",department:"반도체시스템공학부 반도체시스템공학전공",group:"가",count:20,field:"natural"},
  {key:"ga-computer",department:"컴퓨터정보공학부",group:"가",count:8,field:"natural"},
  {key:"ga-software",department:"소프트웨어학부",group:"가",count:8,field:"natural"},
  {key:"ga-information-convergence",department:"정보융합학부",group:"가",count:9,field:"natural"},
  {key:"ga-robot",department:"로봇학부 AI로봇전공",group:"가",count:26,field:"natural"},
  {key:"ga-architecture",department:"건축학과(5년제)",group:"가",count:12,field:"natural"},
  {key:"ga-architecture-engineering",department:"건축공학과",group:"가",count:6,field:"natural"},
  {key:"ga-chemical-engineering",department:"화학공학과",group:"가",count:9,field:"natural"},
  {key:"ga-environment",department:"환경공학과",group:"가",count:6,field:"natural"},
  {key:"ga-math",department:"수학과",group:"가",count:7,field:"natural"},
  {key:"ga-electronic-biophysics",department:"전자바이오물리학과",group:"가",count:7,field:"natural"},
  {key:"ga-chemistry",department:"화학과",group:"가",count:8,field:"natural"},
  {key:"na-korean",department:"국어국문학과",group:"나",count:6,field:"humanities"},
  {key:"na-english",department:"영어영문학과",group:"나",count:8,field:"humanities"},
  {key:"na-media",department:"미디어커뮤니케이션학부",group:"나",count:10,field:"humanities"},
  {key:"na-industrial-psychology",department:"산업심리학과",group:"나",count:8,field:"humanities"},
  {key:"na-northeast-culture",department:"동북아문화산업학부",group:"나",count:10,field:"humanities"},
  {key:"na-administration",department:"행정학과",group:"나",count:8,field:"humanities"},
  {key:"na-law",department:"법학부",group:"나",count:14,field:"humanities"},
  {key:"na-international",department:"국제학부",group:"나",count:6,field:"humanities"},
  {key:"na-business",department:"경영학부 경영학전공",group:"나",count:18,field:"business"},
  {key:"na-business-bigdata",department:"경영학부 빅데이터경영전공",group:"나",count:14,field:"business"},
  {key:"na-international-trade",department:"국제통상학부",group:"나",count:9,field:"business"},
  {key:"da-sports-convergence",department:"스포츠융합과학과",group:"다",count:22,field:"sports"},
  {key:"da-free-natural",department:"자율전공학부(자연)",group:"다",count:257,field:"natural"},
  {key:"da-free-humanities",department:"자율전공학부(인문)",group:"다",count:146,field:"humanities"},
];

const TOTALS = ROWS.reduce((totals,row) => {
  totals[row.group] += row.count;
  return totals;
},{가:0,나:0,다:0});
if (ROWS.length !== 31 || TOTALS.가 !== 164 || TOTALS.나 !== 111 || TOTALS.다 !== 425 ||
    ROWS.reduce((sum,row)=>sum+row.count,0) !== 700) {
  throw new Error("광운대 2027 정시 일반학생 모집단위·군별 모집인원 검증 실패");
}

export const kwangwoonAdmissions2027: RegularAdmission[] = ROWS.map((row) => {
  const sports = row.field === "sports";
  const business = row.field === "business";
  const humanities = row.field === "humanities";
  return {
    id: `kwangwoon-seoul-${row.key}`,
    universityId: "kwangwoon-seoul",
    universityName: "광운대학교",
    region: "서울",
    department: row.department,
    majorGroup: sports ? "예체능·체육" : business ? "경영·경제" : humanities ? "인문·사회" : "자연·공학",
    group: row.group,
    recruitmentCount: row.count,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"표준점수" },
    koreanWeight: sports ? 40 : humanities ? 30 : business ? 30 : 20,
    mathWeight: sports ? 0 : humanities ? 25 : business ? 30 : 35,
    englishWeight: sports ? 30 : 20,
    inquiryWeight: sports ? 30 : business ? 20 : 25,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:200, math:200, inquiry:100 },
    finalScoreMultiplier: 1000,
    englishGradeTable: ENGLISH,
    englishMaximumScore: 200,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: HISTORY,
    inquiryConversionRequired: true,
    inquiryConversionPending: true,
    inquiryConversionNote: "2027학년도 탐구 백분위별 변환표준점수 공식표 미확보. 발표 전에는 대학별 최종 환산점수와 합격 판정을 확정하지 않음.",
    mathChoiceBonusRequired: !sports && !humanities && !business && row.department !== "정보융합학부",
    mathChoiceBonusRate: { "미적분":0.03, "기하":0.03, "확률과통계":0 },
    inquiryTypeBonusRequired: !sports && !humanities && !business && row.department !== "정보융합학부",
    inquiryTypeBonusRate: { "사탐":0, "과탐":0.03, "직탐":0 },
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyNote: "2027 정시 총점 1,000점 기준: 1~3호 각 3점, 4~5호 각 30점, 6~7호 각 50점 감점, 8~9호 부적격. 조치사항별 누적 감점·결격 적용은 지원자 입력 기능 미지원으로 최종 판정 보류.",
    ...(sports ? {
      studentRecordWeight:30,
      practicalEvaluationRequired:true,
      practicalEvaluationNote:"스포츠융합과학과는 수능 40% + 학생부 30% + 실기 30% 일괄합산. 학생부·실기 점수 입력 전 최종 환산 및 합격 판정 보류.",
    } : {}),
    calculationVerified:false,
    benchmarkComparable:false,
    sourceUrl:SOURCE,
    verifiedAt:"2026-12-01",
    note: sports
      ? "다군 일반학생 22명. 수능 40%·학생부 30%·실기 30%. 실기·학생부 미입력 및 학교폭력 규칙 적용 미지원으로 최종 판정 보류."
      : `2027 정시 수능 일반학생 ${row.group}군. 국어·수학·영어·탐구 반영비율 ${sports?"40·0·30·30":humanities?"30·25·20·25":business?"30·30·20·20":"20·35·20·25"}. 탐구 2과목 변환표준점수 합산. ${!sports&&!humanities&&!business&&row.department!=="정보융합학부"?"수학 미적분·기하 및 과탐 각 3% 가산. ":""}탐구 변환표준점수 미발표 및 학교폭력 조치사항별 개인 점수 적용 미지원으로 최종 판정 보류.`,
  };
});
