import type { RegularAdmission } from "./types";

// 2027학년도 서울여자대학교 공식 정시 모집요강 p.3-4(반영비율·영어·한국사·학교폭력), p.6(모집단위·인원) 대조.
// 2026-12-09 공식 PDF 원문 재대조: 모집인원·군별 합계, 계열별 반영비율, 영어·한국사 환산표, 학교폭력 기준.
// 정원내 일반학생전형 41개 실모집단위와 정원외 자율모집 후보 3개(현재 0명)를 구분한다.
const SOURCE="https://admission.swu.ac.kr/bbs/pdf_view.php?bo_table=flashpaper&no=0&sca=%EC%A0%95%EC%8B%9C&wr_id=27980";
const ROWS=[["ga-social-welfare","사회복지학과","인문·사회","가",18,"std"],["ga-child","아동학과","인문·사회","가",25,"std"],["ga-media","언론영상학부","인문·사회","가",26,"std"],["ga-psychology","심리·인지과학학부","인문·사회","가",17,"std"],["ga-food-bio","식품생명공학과","자연·공학","가",18,"std"],["ga-food-nutrition","식품영양학과","자연·공학","가",18,"std"],["ga-business","경영학과","경영·경제","가",30,"std"],["ga-fashion","패션산업학과","디자인","가",14,"std"],["ga-digital-media","디지털미디어학과","자연·공학","가",21,"std"],["ga-security","지능정보보호학부","자연·공학","가",20,"std"],["ga-ai","인공지능전공","자연·공학","가",11,"std"],["ga-software","소프트웨어전공","자연·공학","가",13,"std"],["ga-data","데이터사이언스전공","자연·공학","가",18,"std"],["ga-industrial-design","산업디자인학과","예체능","가",15,"top3"],["ga-craft","공예_컬렉터블디자인전공","예체능","가",13,"top3"],["na-free-humanities","자유전공학부(인문)","자율전공","나",29,"std"],["na-free-social","자유전공학부(사회과학)","자율전공","나",40,"std"],["na-free-science","자유전공학부(과학기술융합)","자율전공","나",33,"std"],["na-free-future","자유전공학부(미래산업융합)","자율전공","나",27,"std"],["na-free-wide","자유전공학부(광역)","자율전공","나",16,"std"],["na-sports","스포츠운동과학과","예체능","나",14,"top3"],["na-modern-art","현대미술전공","예체능","나",15,"top3"],["na-visual-design","시각디자인전공","예체능","나",16,"top3"],["da-ai-content","AI융합콘텐츠전공","인문·콘텐츠","다",12,"std"],["da-french","프랑스문화콘텐츠전공","인문·어문","다",12,"std"],["da-german","독일문화콘텐츠전공","인문·어문","다",14,"std"],["da-korean","국어국문학과","인문·어문","다",19,"std"],["da-english","영어영문학과","인문·어문","다",19,"std"],["da-chinese","중어중문학과","인문·어문","다",12,"std"],["da-japanese","일어일문학과","인문·어문","다",18,"std"],["da-history","사학과","인문·어문","다",11,"std"],["da-christian","기독교학과","인문·종교","다",6,"std"],["da-economics","경제학과","경영·경제","다",19,"std"],["da-library","문헌정보학과","인문·사회","다",12,"std"],["da-admin","행정학과","인문·사회","다",19,"std"],["da-math","수학과","자연·공학","다",11,"math"],["da-chemistry","화학과","자연·공학","다",16,"std"],["da-bio-environment","생명환경공학과","자연·공학","다",12,"std"],["da-biohealth","바이오헬스융합학과","자연·공학","다",18,"std"],["da-horticulture","원예생명조경학과","자연·공학","다",21,"std"],["da-advanced-design","첨단미디어디자인전공","디자인","다",10,"std"],["da-ai-reality-conditional","첨단융합학부 - AI실감콘텐츠전공","융합","다",0,"conditional"],["da-new-media-conditional","첨단융합학부 - 뉴미디어디자인전공","융합","다",0,"conditional"],["da-business-conditional","첨단융합학부 - 기업경영전공","융합","다",0,"conditional"]] as const;

const SEOULWOMEN_RECRUITMENT_TOTALS = ROWS.reduce(
  (totals, row) => {
    totals[row[3]] += row[4];
    return totals;
  },
  { 가: 0, 나: 0, 다: 0 },
);
if (
  ROWS.length !== 44 ||
  ROWS.reduce((sum, row) => sum + row[4], 0) !== 728 ||
  SEOULWOMEN_RECRUITMENT_TOTALS.가 !== 277 ||
  SEOULWOMEN_RECRUITMENT_TOTALS.나 !== 190 ||
  SEOULWOMEN_RECRUITMENT_TOTALS.다 !== 261 ||
  ROWS.filter((row) => row[5] === "conditional").length !== 3
) {
  throw new Error("서울여대 2027 정시 모집단위·군별 모집인원 검증 실패");
}
const ENGLISH={1:100,2:97,3:93,4:85,5:70,6:50,7:35,8:20,9:0} as const;
const HISTORY400={1:5,2:5,3:5,4:4.95,5:4.8,6:4.5,7:4,8:2,9:0} as const;
const HISTORY100={1:5,2:5,3:5,4:5,5:4.95,6:4.8,7:4.5,8:4,9:0} as const;
export const seoulwomenAdmissions2027:RegularAdmission[]=ROWS.map(([key,department,majorGroup,group,recruitmentCount,field])=>{
 const top3=field==="top3", conditional=field==="conditional";
 const base={id:`swu-seoul-${key}`,universityId:"swu-seoul",universityName:"서울여자대학교",region:"서울",department,majorGroup,group,recruitmentCount,scoreMetric:"백분위" as const,subjectMetrics:{korean:"백분위" as const,math:"백분위" as const,inquiry:"백분위" as const},inquirySubjects:1 as const,inquiryAggregation:"best" as const,calculationMode:"normalized-standard-sum" as const,subjectMaximumScores:{korean:100,math:100,inquiry:100},finalScoreMultiplier:top3?60:400,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:top3?HISTORY100:HISTORY400,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:{1:0,2:10,3:10,4:20,5:20,6:20},schoolViolenceDisqualificationLevels:[7,8,9],schoolViolenceMultipleActionHandlingRequired:true,schoolViolencePenaltyNote:"2027 정시모집요강: 1호 감점 없음, 2~3호 10점 감점, 4~6호 20점 감점, 7~9호 부적격. 복수 조치 적용기준은 확인되지 않아 복수 입력 시 판정 보류.",calculationVerified:!conditional,sourceUrl:SOURCE,verifiedAt:"2026-12-09"};
 if(top3)return {...base,koreanWeight:40,mathWeight:40,englishWeight:20,inquiryWeight:0,practicalEvaluationRequired:true,rankedAreaWeights:[40,40,20],note:"수능 60% 반영, 국·수·영·탐 상위3개 40·40·20. 실기 40% 별도 반영. 학교폭력 감점·부적격 규칙은 엔진에 반영했으며 실기결과 입력 전 최종 판정 보류."};
 if(conditional)return {...base,koreanWeight:35,mathWeight:30,englishWeight:20,inquiryWeight:15,rankedAreaWeights:[35,30,20,15],note:"공식 모집단위 표에 있으나 정원내 정시 모집인원 공란. 0명 임시 등록, 실제 선발 미확정."};
 return {...base,koreanWeight:35,mathWeight:30,englishWeight:20,inquiryWeight:15,rankedAreaWeights:[35,30,20,15],...(field==="math"?{mathChoiceBonusRequired:true,mathChoiceBonusRate:{미적분:0.2,기하:0.2,확률과통계:0}}:{}),note:`수능100%, 국·수·영·탐 4개 영역 성적순 35·30·20·15 배정. ${field==="math"?"수학과 미적분·기하 선택 시 수학 영역 20% 가산. ":""}공식 반영식과 학교폭력 단일 조치 감점·부적격 규칙 검증 완료. 복수 조치 또는 비교 가능한 전년도 기준점 미확보 시 최종 판정 보류.`};
});
