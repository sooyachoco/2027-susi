import type { RegularAdmission } from "./types";

// 상명대학교 서울캠퍼스 2027학년도 정시모집요강(2026.11.04. 공지) p.6, p.31~33 기준.
// 서울캠퍼스 수능(수능전형) 정원 내 모집단위만 등록한다.
const SOURCE = "https://admission.smu.ac.kr/_seoul/board/bbs.html?bbsid=seoul_notice&bltn_seq=62349&ctg_cd=jungsi&mode=view&page=1";
const ENGLISH = { 1:100, 2:98, 3:96, 4:94, 5:90, 6:80, 7:60, 8:40, 9:0 } as const;
const HISTORY = { 1:1, 2:1, 3:1, 4:1, 5:0.98, 6:0.96, 7:0.94, 8:0.92, 9:0.9 } as const;

type Row = {
  key:string; department:string; count:number; field:"humanities"|"natural"|"autonomous";
};
const ROWS: Row[] = [
  {key:"free-humanities",department:"자유전공(인문계열)",count:75,field:"humanities"},
  {key:"free-engineering",department:"자유전공(이공계열)",count:54,field:"natural"},
  {key:"free-arts",department:"자유전공(예체능계열)",count:11,field:"autonomous"},
  {key:"history-content",department:"역사콘텐츠전공",count:9,field:"humanities"},
  {key:"intellectual-property",department:"지적재산권전공",count:9,field:"humanities"},
  {key:"library-information",department:"문헌정보학전공",count:8,field:"humanities"},
  {key:"japan-korea-culture",department:"한일문화콘텐츠전공",count:8,field:"humanities"},
  {key:"space-environment",department:"공간환경학부",count:13,field:"humanities"},
  {key:"public-administration",department:"행정학부",count:14,field:"humanities"},
  {key:"family-welfare",department:"가족복지학과",count:8,field:"humanities"},
  {key:"economics-finance",department:"경제금융학부",count:19,field:"humanities"},
  {key:"business",department:"경영학부",count:18,field:"humanities"},
  {key:"global-business",department:"글로벌경영학과",count:19,field:"humanities"},
  {key:"korean-education",department:"국어교육과",count:21,field:"humanities"},
  {key:"english-education",department:"영어교육과",count:16,field:"humanities"},
  {key:"education",department:"교육학과",count:13,field:"humanities"},
  {key:"math-education",department:"수학교육과",count:15,field:"natural"},
  {key:"human-ai-engineering",department:"휴먼AI공학전공",count:35,field:"natural"},
  {key:"data-science",department:"데이터과학전공",count:21,field:"natural"},
  {key:"computer-science",department:"컴퓨터과학전공",count:30,field:"natural"},
  {key:"electrical-engineering",department:"전기공학전공",count:10,field:"natural"},
  {key:"game",department:"게임전공",count:8,field:"natural"},
  {key:"biotechnology",department:"생명공학전공",count:11,field:"natural"},
  {key:"chemical-energy",department:"화학에너지공학전공",count:11,field:"natural"},
  {key:"chemical-materials",department:"화공신소재전공",count:10,field:"natural"},
  {key:"food-nutrition",department:"식품영양학전공",count:7,field:"natural"},
  {key:"clothing",department:"의류학과",count:7,field:"natural"},
  {key:"animation",department:"애니메이션전공",count:9,field:"natural"},
];
const TOTAL = ROWS.reduce((sum,row)=>sum+row.count,0);
if (ROWS.length !== 28 || TOTAL !== 489) {
  throw new Error("상명대 서울캠퍼스 2027 정시 수능전형 모집단위·인원 검증 실패");
}

export const sangmyungSeoulAdmissions2027: RegularAdmission[] = ROWS.map((row) => {
  const natural = row.field === "natural";
  const autonomous = row.field === "autonomous";
  return {
    id:`sangmyung-seoul-2027-${row.key}`,
    universityId:"sangmyung-seoul",
    universityName:"상명대학교(서울)",
    region:"서울",
    department:row.department,
    majorGroup:natural ? (["data-science","computer-science","game","human-ai-engineering"].includes(row.key) ? "컴퓨터·소프트웨어" : "자연·공학")
      : autonomous ? "자율전공" : (row.key.includes("education") ? "사범·교육" : "인문·사회"),
    group:"나",
    recruitmentCount:row.count,
    scoreMetric:"백분위",
    subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
    koreanWeight:natural?25:35,
    mathWeight:natural?35:25,
    englishWeight:20,
    inquiryWeight:20,
    // 탐구 2과목 중 백분위 및 환산점수가 높은 상위 1과목을 반영한다.
    inquirySubjects:2,
    inquiryAggregation:"best",
    calculationMode:"normalized-standard-sum",
    subjectMaximumScores:{korean:100,math:100,inquiry:100},
    finalScoreMultiplier:1000,
    englishGradeTable:ENGLISH,
    englishMaximumScore:100,
    koreanHistoryRequired:true,
    koreanHistoryGradePoints:HISTORY,
    ...(natural ? {
      mathChoiceBonusRequired:true,
      mathChoiceBonusRate:{"미적분":0.1,"기하":0.1,"확률과통계":0},
      inquiryTypeBonusRequired:true,
      inquiryTypeBonusRate:{"사탐":0,"과탐":0.05,"직탐":0},
    } : {}),
    schoolViolencePenaltyRequired:true,
    schoolViolencePenaltyNote:"2027 정시 수능전형 총점 1,000점 기준, 조치사항 건수에 따라 누적 감점: 1~4호 감점 없음, 5~7호 각 5점, 8~9호 각 10점. 지원자별 조치사항 입력 및 누적 감점 적용은 미지원이므로 최종 합격판정 보류.",
    calculationVerified:false,
    benchmarkComparable:false,
    sourceUrl:SOURCE,
    verifiedAt:"2026-12-01",
    note:`2027 정시 서울캠퍼스 나군 수능전형 ${row.count}명. ${natural?"국어25·수학35·영어20·탐구20, 미적분·기하 수학 10% 및 과탐 5% 가산.":"국어35·수학25·영어20·탐구20."} 국어·수학·탐구 백분위 반영, 탐구 상위 1과목. 영어·한국사 공식 환산표 적용. 학교폭력 누적 감점 개인별 입력 미지원으로 최종 판정 보류.`,
  };
});
