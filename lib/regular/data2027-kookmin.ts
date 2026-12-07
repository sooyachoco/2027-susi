import type { RegularAdmission } from "./types";

// 국민대학교 2027 정시 최종 모집요강 p.6-9, p.23-28, p.48-53 공식 원문 재대조 (2026-12-07).
// 일반학생전형 62개 모집단위 1,175명: 가군 510명, 나군 481명, 다군 184명. 수시 이월 전 확정 인원 기준.
// 수능·실기·학생부·면접이 결합된 예체능 모집단위는 별도 평가 입력 전 최종 판정을 보류한다.
const KOOKMIN_SOURCE = "https://admission.kookmin.ac.kr/datafiles/contents/1791954308_2027%ED%95%99%EB%85%84%EB%8F%84_%EA%B5%AD%EB%AF%BC%EB%8C%80%ED%95%99%EA%B5%90_%EC%A0%95%EC%8B%9C_%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_%EC%B5%9C%EC%A2%85%EB%B3%B8.pdf";
const KOOKMIN_ENGLISH = { 1:100, 2:98, 3:95, 4:90, 5:85, 6:80, 7:75, 8:70, 9:0 } as const;
const KOOKMIN_HISTORY = { 1:0, 2:0, 3:0, 4:0, 5:-0.2, 6:-0.4, 7:-0.6, 8:-0.8, 9:-1 } as const;

// 최종 정시모집요강 p.6~9의 일반학생전형 모집단위별 확정 인원.
// 모집인원 ☆(수시 미충원 이월 시 선발)는 확정 인원이 아니므로 후보 데이터에 넣지 않는다.
const KOOKMIN_ROWS = [
  { key:"administration-na", department:"행정학과", group:"나", count:9, field:"humanities" },
  { key:"political-science-na", department:"정치외교학과", group:"나", count:10, field:"humanities" },
  { key:"sociology-da", department:"사회학과", group:"다", count:5, field:"humanities" },
  { key:"media-studies-da", department:"미디어·광고학부(미디어전공)", group:"다", count:6, field:"humanities" },
  { key:"education-ga", department:"교육학과", group:"가", count:10, field:"humanities" },
  { key:"russia-eurasia-na", department:"러시아·유라시아학과", group:"나", count:6, field:"humanities" },
  { key:"east-asia-da", department:"동아시아국제학부", group:"다", count:4, field:"humanities" },
  { key:"law-da", department:"법학부", group:"다", count:10, field:"humanities" },
  { key:"economics-da", department:"경제학과", group:"다", count:10, field:"humanities" },
  { key:"international-trade-finance-da", department:"국제통상금융학과", group:"다", count:12, field:"humanities" },
  { key:"business-management-da", department:"경영학부(경영학전공)", group:"다", count:27, field:"humanities" },
  { key:"ai-bigdata-business-humanities-da", department:"AI빅데이터융합경영학과(인문)", group:"다", count:8, field:"humanities" },
  { key:"kmu-international-business-da", department:"KMU International Business School", group:"다", count:15, field:"humanities" },

  { key:"business-information-natural-da", department:"경영정보학부(자연)", group:"다", count:8, field:"natural" },
  { key:"ai-bigdata-business-natural-da", department:"AI빅데이터융합경영학과(자연)", group:"다", count:5, field:"natural" },
  { key:"materials-energy-mobility-da", department:"신소재공학부(에너지·모빌리티재료전공)", group:"다", count:9, field:"natural" },
  { key:"materials-electrochemistry-da", department:"신소재공학부(전자화학재료전공)", group:"다", count:8, field:"natural" },
  { key:"intelligent-semiconductor-electronics-da", department:"전자공학부(지능형반도체융합전자전공)", group:"다", count:8, field:"natural" },
  { key:"forest-climate-environment-da", department:"산림기후환경학과", group:"다", count:2, field:"natural" },
  { key:"bio-materials-da", department:"바이오소재융합공학과", group:"다", count:2, field:"natural" },
  { key:"food-nutrition-da", department:"식품영양학과", group:"다", count:2, field:"natural" },
  { key:"convergence-bio-da", department:"융합바이오공학과", group:"다", count:5, field:"natural" },
  { key:"quantum-convergence-engineering-da", department:"양자융합공학과", group:"다", count:4, field:"natural" },
  { key:"information-security-math-da", department:"정보보안암호수학과", group:"다", count:4, field:"natural" },
  { key:"energy-semiconductor-chemical-da", department:"에너지반도체화학공학과", group:"다", count:5, field:"natural" },
  { key:"software-da", department:"소프트웨어학부", group:"다", count:14, field:"natural" },
  { key:"artificial-intelligence-da", department:"인공지능학부", group:"다", count:11, field:"natural" },

  { key:"free-major-a-ga", department:"인문기술융합학부 자유전공(A)", group:"가", count:120, field:"freeA" },
  { key:"free-major-b-ga", department:"인문기술융합학부 자유전공(B)", group:"가", count:120, field:"freeB" },
  { key:"future-convergence-a-na", department:"인문기술융합학부 미래융합전공(A)", group:"나", count:146, field:"futureA" },
  { key:"future-convergence-b-na", department:"인문기술융합학부 미래융합전공(B)", group:"나", count:177, field:"futureB" },
  { key:"future-convergence-c-na", department:"인문기술융합학부 미래융합전공(C)", group:"나", count:65, field:"futureC" },

  { key:"industrial-design-ga", department:"공업디자인학과", group:"가", count:21, field:"design" },
  { key:"visual-design-ga", department:"시각디자인학과", group:"가", count:11, field:"design" },
  { key:"metal-craft-ga", department:"금속공예학과", group:"가", count:16, field:"design" },
  { key:"ceramic-art-ga", department:"도자공예학과", group:"가", count:15, field:"design" },
  { key:"fashion-design-ga", department:"의상디자인학과", group:"가", count:22, field:"design" },
  { key:"spatial-design-ga", department:"공간디자인학과", group:"가", count:24, field:"design" },
  { key:"video-design-ga", department:"영상디자인학과", group:"가", count:20, field:"design" },
  { key:"automotive-transport-design-ga", department:"자동차·운송디자인학과", group:"가", count:18, field:"design" },
  { key:"ai-design-ga", department:"AI디자인학과", group:"가", count:12, field:"design" },
  { key:"vocal-male-ga", department:"성악전공(남자)", group:"가", count:11, field:"vocal" },
  { key:"vocal-female-ga", department:"성악전공(여자)", group:"가", count:12, field:"vocal" },
  { key:"piano-ga", department:"피아노전공", group:"가", count:18, field:"piano" },
  { key:"orchestra-violin-na", department:"관현악전공(Violin)", group:"나", count:8, field:"orchestra" },
  { key:"orchestra-viola-na", department:"관현악전공(Viola)", group:"나", count:4, field:"orchestra" },
  { key:"orchestra-cello-na", department:"관현악전공(Cello)", group:"나", count:4, field:"orchestra" },
  { key:"orchestra-double-bass-na", department:"관현악전공(Contra Bass)", group:"나", count:2, field:"orchestra" },
  { key:"orchestra-flute-na", department:"관현악전공(Flute)", group:"나", count:2, field:"orchestra" },
  { key:"orchestra-oboe-na", department:"관현악전공(Oboe)", group:"나", count:1, field:"orchestra" },
  { key:"orchestra-clarinet-na", department:"관현악전공(Clarinet)", group:"나", count:2, field:"orchestra" },
  { key:"orchestra-bassoon-na", department:"관현악전공(Bassoon)", group:"나", count:1, field:"orchestra" },
  { key:"orchestra-saxophone-na", department:"관현악전공(Saxophone)", group:"나", count:2, field:"orchestra" },
  { key:"orchestra-horn-na", department:"관현악전공(Horn)", group:"나", count:3, field:"orchestra" },
  { key:"orchestra-tenor-trombone-na", department:"관현악전공(Tenor Trombone)", group:"나", count:4, field:"orchestra" },
  { key:"orchestra-bass-trombone-na", department:"관현악전공(Bass Trombone)", group:"나", count:1, field:"orchestra" },
  { key:"orchestra-percussion-na", department:"관현악전공(Percussion)", group:"나", count:1, field:"orchestra" },
  { key:"composition-na", department:"작곡전공", group:"나", count:15, field:"composition" },
  { key:"painting-ga", department:"회화전공", group:"가", count:20, field:"painting" },
  { key:"sculpture-na", department:"입체미술전공", group:"나", count:18, field:"sculpture" },
  { key:"sports-education-ga", department:"스포츠교육학과", group:"가", count:20, field:"sportsEducation" },
  { key:"sports-industry-management-ga", department:"스포츠산업경영학과", group:"가", count:20, field:"sportsIndustry" },
] as const;

const kookminAdmissions2027: RegularAdmission[] = KOOKMIN_ROWS.map((row) => {
  const humanities = row.field === "humanities" || row.field === "freeA" || row.field === "futureA";
  const natural = row.field === "natural" || row.field === "freeB" || row.field === "futureB";
  const futureC = row.field === "futureC";
  const design = row.field === "design" || row.field === "painting";
  const vocal = row.field === "vocal" || row.field === "piano" || row.field === "orchestra" || row.field === "composition";
  const sculpture = row.field === "sculpture";
  const sportsEducation = row.field === "sportsEducation";
  const sportsIndustry = row.field === "sportsIndustry";
  const practical = design || vocal || sculpture || sportsEducation || sportsIndustry;
  const studentRecord = vocal || sculpture || row.field === "painting" || sportsEducation || sportsIndustry;
  const interview = row.field === "design" && row.key !== "industrial-design-ga" && row.key !== "spatial-design-ga";
  const koreanWeight = futureC ? 50 : design || sculpture ? 100/3 : vocal ? 50 : sportsEducation ? 100/3 : sportsIndustry ? 100/3 : natural ? 30 : 40;
  const mathWeight = futureC || design || sculpture || vocal || sportsEducation || sportsIndustry ? 0 : natural ? 40 : 30;
  const englishWeight = futureC ? 20 : design || sculpture ? 100/3 : vocal ? 50 : sportsEducation ? 200/3 : sportsIndustry ? 100/3 : 10;
  const inquiryWeight = futureC ? 30 : design ? 0 : sculpture || sportsIndustry ? 100/3 : natural || humanities ? 20 : 0;
  const finalScoreMultiplier = futureC || humanities || natural ? 1000 : design ? 600 : sculpture ? 300 : vocal ? 100 : sportsEducation || sportsIndustry ? 400 : 1000;
  return {
    id:`kookmin-seoul-${row.key}`, universityId:"kookmin-seoul", universityName:"국민대학교", region:"서울",
    department:row.department, majorGroup:humanities ? "인문·사회" : natural || futureC ? "자연·공학" : "예체능",
    group:row.group, recruitmentCount:row.count, scoreMetric:"표준점수",
    koreanWeight, mathWeight, englishWeight, inquiryWeight, inquirySubjects:2, inquiryAggregation:"sum",
    ...(design ? { topAreaWeights:{ areas:["math","inquiry"], count:1, weight:100/3, fixedAreas:[{ area:"korean", weight:100/3 }] } } : {}),
    calculationMode:"normalized-standard-sum", subjectMaximumScores:{ korean:200, math:200, inquiry:200 },
    finalScoreMultiplier, gradeAdjustmentsAfterFinalMultiplier:true,
    inquiryConversionRequired:false,
    ...(natural ? {
      mathChoiceBonusRequired:true, mathChoiceBonusRate:{ "미적분":0.05, "기하":0.05, "확률과통계":0 },
      inquiryTypeBonusRequired:true, inquiryTypeBonusRate:{ "사탐":0, "과탐":0.05, "직탐":0 },
    } : {}),
    englishGradeTable:KOOKMIN_ENGLISH, koreanHistoryRequired:true, koreanHistoryGradePoints:KOOKMIN_HISTORY,
    ...(studentRecord ? { studentRecordEvaluationRequired:true, studentRecordEvaluationNote:"국민대 해당 모집단위는 학생부 교과성적을 과목별 석차등급과 이수학점으로 산출해 반영함. 현재 프로필에는 과목별 등급·이수학점이 없어 학생부 점수 산출 및 최종 판정 보류." } : {}),
    schoolViolencePenaltyRequired:true,
    schoolViolencePenaltyByLevel:{ 1:2, 2:2, 3:2, 4:10, 5:10, 6:30, 7:30 },
    schoolViolenceDisqualificationLevels:[8,9], schoolViolenceUseMostSevereOnly:true,
    schoolViolencePenaltyNote:"2027 정시 수능위주전형: 1~3호 각 2점, 4~5호 각 10점, 6~7호 각 30점 감점, 8~9호 부적격. 복수 조치 시 가장 중한 조치만 적용.",
    ...(practical ? { practicalEvaluationRequired:true, practicalEvaluationNote:"실기/실적 평가가 포함된 모집단위. 수능 환산과 별도 실기점수 입력 전 최종 점수·합격 판정 보류." } : {}),
    ...(interview ? { interviewEvaluationRequired:true, interviewEvaluationNote:"2단계 면접고사(사고력평가) 200점 반영. 면접 결과 미입력으로 최종 판정 보류." } : {}),
    calculationVerified:!practical && !studentRecord,
    benchmarkComparable:false,
    sourceUrl:KOOKMIN_SOURCE, verifiedAt:"2026-12-07",
    note: futureC
      ? "2027 미래융합전공(C) 나군 65명: 국어50·영어20·탐구30, 수학 미반영. 공식 수능 환산식 엔진 검증 완료. 비교 가능한 전년도 기준점이 없어 합격 구간 판정 보류."
      : sportsIndustry
        ? `2027 정시 일반학생 ${row.group}군 ${row.department} ${row.count}명. 국어200·영어200·탐구200점(반영영역 배점 합 600), 수능 환산 최고점 400점. 학생부 200점과 실기 400점이 별도 반영되므로 최종 판정 보류.`
        : practical
          ? `2027 정시 일반학생 ${row.group}군 ${row.department} ${row.count}명. 공식 정시모집요강의 예체능계 반영영역 및 실기 포함 모집단위. 수능·실기 또는 면접 세부 배점과 결과 입력 전 최종 판정 보류.`
          : `2027 정시 일반학생 ${row.group}군 ${row.department} ${row.count}명. ${natural ? "자연계/자유전공(B): 국어30·수학40·영어10·탐구20, 수학 미적분·기하 및 과탐 과목별 5% 가산." : "인문계/자유전공(A): 국어40·수학30·영어10·탐구20."} 표준점수와 영어 등급별 배점, 한국사 5~9등급 감점 적용. 공식 수능 반영식의 배점 합산·영어 2배 연산은 회귀 테스트로 검증 완료. 비교 가능한 전년도 기준점이 없어 합격 구간 판정 보류하며 학교폭력 조치사항 확인이 필요함.`,
  };
});

if (kookminAdmissions2027.length !== 62 || kookminAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 1175) {
  throw new Error("국민대 2027 정시 일반학생 모집단위·모집인원 검증 실패");
}
const kookminGroupTotals = kookminAdmissions2027.reduce((totals,row)=>{ totals[row.group] += row.recruitmentCount ?? 0; return totals; }, {가:0,나:0,다:0});
if (kookminGroupTotals.가 !== 510 || kookminGroupTotals.나 !== 481 || kookminGroupTotals.다 !== 184) {
  throw new Error("국민대 2027 정시 군별 모집인원 검증 실패");
}

export { kookminAdmissions2027 };
