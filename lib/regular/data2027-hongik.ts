import type { RegularAdmission } from "./types";

// 홍익대학교 2027 정시 모집요강 p.26~27, p.82~83 공식 원문 및 입학처 공지 게시물을 2026-12-17 재확인.
// 서울캠퍼스 수능우수자전형 34개 모집단위 850명: 나군 미술 80명, 다군 인문·자연 770명.
// 학교폭력은 1~3호 전형 총점 대비 개별 비율 감점, 4호 100% 감점, 5~9호 부적합이며 복수 조치는 개별 건별 적용.
// 국어·수학·탐구 표준점수 직접 가중합산식은 공식 예시까지 대조 완료. 미술계열은 2단계 서류평가 점수 입력 전 최종 합격판정 보류.
const HONGIK_SOURCE = "https://www.hongik.ac.kr/kr/admission/recruitment-regular.do?articleNo=155914&attachNo=94256&mode=download";
const HONGIK_ENGLISH = { 1:100, 2:95, 3:88, 4:79, 5:68, 6:55, 7:40, 8:23, 9:4 } as const;
const HONGIK_HISTORY = { 1:10, 2:10, 3:10, 4:9.9, 5:9.8, 6:9.7, 7:9.6, 8:9.5, 9:9.4 } as const;

const HONGIK_ROWS = [
  ["da-campus-free-natural","서울캠퍼스자율전공(자연·예능)","다",107,"natural"],
  ["da-campus-free-humanities","서울캠퍼스자율전공(인문·예능)","다",77,"humanities"],
  ["da-electrical-electronics","전자·전기공학부","다",79,"natural"],
  ["da-materials-chemical","신소재·화공시스템공학부","다",50,"natural"],
  ["da-computer","컴퓨터공학과","다",58,"natural"],
  ["da-industrial-data","산업·데이터공학과","다",28,"natural"],
  ["da-mechanical-system-design","기계·시스템디자인공학과","다",58,"natural"],
  ["da-civil-environment","건설환경공학과","다",19,"natural"],
  ["da-architecture-five-year","건축학부 건축학전공(5년제)","다",18,"natural"],
  ["da-interior-architecture","건축학부 실내건축학전공","다",8,"natural"],
  ["da-urban-engineering","도시공학과","다",19,"natural"],
  ["da-math-education","수학교육과","다",11,"humanities"],
  ["da-korean-education","국어교육과","다",11,"humanities"],
  ["da-english-education","영어교육과","다",11,"humanities"],
  ["da-history-education","역사교육과","다",8,"humanities"],
  ["da-education","교육학과","다",11,"humanities"],
  ["da-business","경영학부","다",97,"humanities"],
  ["da-english-language","영어영문학과","다",12,"humanities"],
  ["da-german-language","독어독문학과","다",8,"humanities"],
  ["da-french-language","불어불문학과","다",8,"humanities"],
  ["da-korean-language","국어국문학과","다",8,"humanities"],
  ["da-law","법학부","다",48,"humanities"],
  ["da-economics","경제학부","다",16,"humanities"],
  ["na-art-studies","예술학과","나",5,"art"],
  ["na-east-asian-painting","동양화과","나",5,"art"],
  ["na-painting","회화과","나",10,"art"],
  ["na-printmaking","판화과","나",5,"art"],
  ["na-sculpture","조소과","나",5,"art"],
  ["na-design","디자인학부","나",18,"art"],
  ["na-metal-design","금속조형디자인과","나",4,"art"],
  ["na-ceramics-glass","도예·유리과","나",4,"art"],
  ["na-wood-furniture","목조형가구학과","나",4,"art"],
  ["na-textile-fashion","섬유미술·패션디자인과","나",4,"art"],
  ["na-art-free","미술대학자율전공","나",16,"art"]
] as const;

export const hongikSeoulAdmissions2027: RegularAdmission[] = HONGIK_ROWS.map(([key, department, group, recruitmentCount, field]) => {
  const art = field === "art";
  const natural = field === "natural";
  return {
    id: `hongik-seoul-${key}`,
    universityId: "hongik-seoul",
    universityName: "홍익대학교",
    region: "서울",
    department,
    majorGroup: art ? "예체능·미술" : natural ? "자연·공학" : "인문·사회",
    group,
    recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"표준점수" },
    koreanWeight: art ? 0 : natural ? 20 : 30,
    mathWeight: art ? 0 : natural ? 35 : 30,
    englishWeight: art ? 20 : 15,
    inquiryWeight: art ? 0 : natural ? 30 : 25,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: art ? "normalized-standard-sum" : "weighted-sum-with-additive-bonuses",
    topAreaWeights: art ? { areas:["korean","math","inquiry"], count:2, weight:40 } : undefined,
    englishMaximumScore: 100,
    englishGradeTable: HONGIK_ENGLISH,
    mathChoiceBonusRequired: natural,
    mathChoiceBonusRate: natural ? { "미적분":0.03, "기하":0.03, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: natural,
    inquiryTypeBonusRate: natural ? { "사탐":0, "과탐":0.03, "직탐":0 } : undefined,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: HONGIK_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.02, 3:0.03, 4:1 },
    schoolViolenceDisqualificationLevels: [5,6,7,8,9],
    schoolViolencePenaltyNote: "2027 홍익대 서울 정시 전형 총점 대비 감점: 1호 1%, 2호 2%, 3호 3%, 4호 100%(0점 부여), 5~9호 부적합. 복수 조치사항은 각 조치사항별 개별 감점 적용.",
    calculationVerified: true,
    sourceUrl: HONGIK_SOURCE,
    verifiedAt: "2026-12-17",
    note: art
      ? "2027 홍익대 서울 수능우수자 미술계열 나군. 국어·수학·탐구 중 상위 2개 영역 각 40%, 영어 20%, 1단계 수능 100%로 3배수 선발 후 2단계 1단계 성적 60%+서류평가 40%. 2027 수능 표준점수 최고점과 서류평가 입력이 없어 최종 환산·판정 보류."
      : natural
        ? "2027 홍익대 서울 수능우수자 자연계열·캠퍼스자율전공(자연·예능) 다군. 국어20·수학35·탐구30·영어15. 미적분·기하 수학 표준점수 3%, 과학탐구 과목별 표준점수 3% 가산."
        : "2027 홍익대 서울 수능우수자 인문계열·캠퍼스자율전공(인문·예능) 다군. 국어30·수학30·탐구25·영어15."
  };
});

const hongikTotals = hongikSeoulAdmissions2027.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount ?? 0;
  return totals;
}, { 가:0, 나:0, 다:0 });

if (hongikSeoulAdmissions2027.length !== 34 ||
    hongikTotals.가 !== 0 || hongikTotals.나 !== 80 || hongikTotals.다 !== 770 ||
    hongikSeoulAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 850) {
  throw new Error("홍익대 서울 2027 정시 수능우수자 모집단위·인원 검증 실패");
}
