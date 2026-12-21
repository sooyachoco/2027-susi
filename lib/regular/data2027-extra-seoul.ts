import type { RegularAdmission } from "./types";

const HANSUNG_SOURCE = "https://enter.hansung.ac.kr/api/file/get?destFilename=2027%ED%95%99%EB%85%84%EB%8F%84+%EC%A0%95%EC%8B%9C%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95+v2.pdf&ignoreDestFilename=1&path=board%2F%2Fa089186d-2aac-49f6-a23a-79b108050f9d.pdf";
const HANSUNG_ROWS = [
  {"key":"ga-creative-humanities","department":"크리에이티브인문학부","majorGroup":"인문·사회","group":"가","recruitmentCount":41,"field":"humanities"},
  {"key":"ga-future-social-science","department":"미래융합사회과학대학","majorGroup":"인문·사회","group":"가","recruitmentCount":40,"field":"humanities"},
  {"key":"ga-ai-fashion","department":"AI패션학부","majorGroup":"디자인","group":"가","recruitmentCount":15,"field":"humanities"},
  {"key":"ga-ai-convergence-design","department":"AI융합디자인학부","majorGroup":"디자인","group":"가","recruitmentCount":4,"field":"humanities"},
  {"key":"ga-it-engineering","department":"IT공과대학(컴퓨터공학부·전기전자공학부·산업시스템공학부)","majorGroup":"자연·공학","group":"가","recruitmentCount":147,"field":"engineering"},
  {"key":"ga-ai-beauty-conditional","department":"AI뷰티디자인학과(수시 미충원 시)","majorGroup":"디자인","group":"가","recruitmentCount":0,"field":"humanities","conditional":true},
  {"key":"na-ai-application","department":"AI응용학과","majorGroup":"자연·공학","group":"나","recruitmentCount":30,"field":"engineering"},
  {"key":"na-convergence-security","department":"융합보안학과","majorGroup":"자연·공학","group":"나","recruitmentCount":20,"field":"engineering"},
  {"key":"na-future-mobility","department":"미래모빌리티학과","majorGroup":"자연·공학","group":"나","recruitmentCount":15,"field":"engineering"},
  {"key":"na-ai-mechanical-robotics","department":"AI기계로봇공학과","majorGroup":"자연·공학","group":"나","recruitmentCount":10,"field":"engineering"},
  {"key":"na-literature-conditional","department":"문학문화콘텐츠학과(수시 미충원 시)","majorGroup":"인문·사회","group":"나","recruitmentCount":0,"field":"humanities","conditional":true},
  {"key":"da-imagination-autonomous","department":"상상력인재학부(자율전공)","majorGroup":"자율전공","group":"다","recruitmentCount":78,"field":"autonomous"},
  {"key":"da-creative-humanities-night","department":"크리에이티브인문학부(야)","majorGroup":"인문·사회","group":"다","recruitmentCount":33,"field":"night"},
  {"key":"da-future-social-science-night","department":"미래융합사회과학대학(야)","majorGroup":"인문·사회","group":"다","recruitmentCount":45,"field":"night"},
  {"key":"da-ai-fashion-night","department":"AI패션학부(야)","majorGroup":"디자인","group":"다","recruitmentCount":17,"field":"night"},
  {"key":"da-ai-beauty-night-conditional","department":"AI뷰티디자인학과(야·수시 미충원 시)","majorGroup":"디자인","group":"다","recruitmentCount":0,"field":"night","conditional":true},
  {"key":"da-painting-oriental","department":"예술학부(동양화전공)","majorGroup":"예체능·미술","group":"다","recruitmentCount":6,"field":"practical"},
  {"key":"da-painting-western","department":"예술학부(서양화전공)","majorGroup":"예체능·미술","group":"다","recruitmentCount":6,"field":"practical"}
] as const;
const HANSUNG_ENGLISH = { 1:100, 2:97, 3:94, 4:80, 5:70, 6:55, 7:40, 8:25, 9:10 } as const;
const HANSUNG_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:8, 6:6, 7:4, 8:2, 9:0 } as const;
export const hansungAdmissions2027: RegularAdmission[] = HANSUNG_ROWS.map((row) => {
  const common = {
    id: `hansung-seoul-${row.key}`,
    universityId: "hansung-seoul",
    universityName: "한성대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위" as const,
    subjectMetrics: { korean: "백분위" as const, math: "백분위" as const, inquiry: "백분위" as const },
    inquirySubjects: 1 as const,
    inquiryAggregation: "best" as const,
    calculationMode: "normalized-standard-sum" as const,
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: HANSUNG_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: HANSUNG_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 },
    schoolViolencePenaltyBaseScore: 1000,
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027 한성대 정시: 총점 1,000점 기준 1~3호 감점 없음, 4호 100점, 5호 200점, 6호 300점, 7호 400점 감점, 8~9호 불합격(사정제외). 모집요강에 복수 조치사항 처리 방식이 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: true,
    sourceUrl: HANSUNG_SOURCE,
    verifiedAt: "2026-12-17",
  };
  if (row.field === "engineering") return {
    ...common, koreanWeight:25, mathWeight:35, englishWeight:20, inquiryWeight:20,
    note: "주간 공학계열. 국어25·수학35·탐구1과목20·영어20. 영어·한국사 환산 및 학교폭력 호수별 감점·결격 검증 완료. 복수 조치 입력 시 판정 보류."
  };
  if (row.field === "autonomous") return {
    ...common, koreanWeight:40, mathWeight:30, englishWeight:20, inquiryWeight:10,
    rankedAreaWeights:[40,30,20,10],
    note: "상상력인재학부: 국어·수학·영어·탐구 백분위 성적순 40·30·20·10. 영어·한국사 환산 및 학교폭력 호수별 감점·결격 검증 완료. 복수 조치 입력 시 판정 보류."
  };
  if (row.field === "night") return {
    ...common, koreanWeight:40, mathWeight:40, englishWeight:20, inquiryWeight:40,
    topAreaWeights:{ areas:["korean","math","inquiry"], count:2, weight:40 },
    note: "야간 모집단위: 국어·수학·탐구 3개 영역 중 상위 2개를 각각 40%, 영어20%. 영어·한국사 환산 및 학교폭력 호수별 감점·결격 검증 완료. 복수 조치 입력 시 판정 보류."
  };
  if (row.field === "practical") return {
    ...common, koreanWeight:40, mathWeight:40, englishWeight:40, inquiryWeight:20,
    topAreaWeights:{ areas:["korean","math"], count:1, weight:40 },
    finalScoreMultiplier:300,
    practicalEvaluationRequired:true,
    practicalEvaluationNote:"수능 30%(300점) + 실기 70%(700점) 반영. 국어·수학 중 높은 1개 영역 40%, 영어 40%, 탐구 20%로 수능 환산. 실기 점수 입력 전 최종점수·합격판정 보류.",
    note:"예술학부 회화전공: 다군 동양화·서양화 각 6명. 수능 300점과 실기 700점 합산. 국어·수학 중 높은 1개 영역 40%, 영어 40%, 탐구 20%. 실기점수 및 학교폭력 조치사항 미입력으로 최종 검증 보류."
  };
  return {
    ...common, koreanWeight:35, mathWeight:25, englishWeight:20, inquiryWeight:20,
    note: "주간 인문·사회·디자인계열. 국어35·수학25·탐구1과목20·영어20. 영어·한국사 환산 및 학교폭력 호수별 감점·결격 검증 완료. 복수 조치 입력 시 판정 보류."
  };
});




// 서울여자대학교 2027 정시 일반학생전형: 41개 모집단위, 군별 모집인원 및 영역 순위 반영 방식



// 덕성여자대학교 2027 정시모집요강 및 2026-11-30 가산점 안내·2026-10-06 체육실기 배점표 공식 원문 재대조 (2026-12-09). 10개 모집단위, 484명 (가159·나225·다100).
// 약학과 과탐 2과목 가산은 1,000점 총점에 최대 5점: 100점 체계 탐구 반영점수(최대 25점)의 20%를 가산한다.
// 공식 추가 안내: https://enter.duksung.ac.kr/notice/view.php?bn=7910&f=&m_type=JEONGSI&nPage=-35&s=
const DUKSUNG_SOURCE = "https://enter.duksung.ac.kr/mojib/?m_type=JEONGSI&m_year=2027";
const DUKSUNG_ENGLISH = { 1:100, 2:98, 3:96, 4:80, 5:70, 6:60, 7:50, 8:40, 9:0 } as const;
const DUKSUNG_HISTORY_I = { 1:10, 2:10, 3:10, 4:10, 5:9, 6:8, 7:7, 8:6, 9:0 } as const;
const DUKSUNG_HISTORY_II = { 1:9, 2:9, 3:9, 4:9, 5:8.1, 6:7.2, 7:6.3, 8:5.4, 9:0 } as const;
const DUKSUNG_HISTORY_ART = { 1:2, 2:2, 3:2, 4:2, 5:1.8, 6:1.6, 7:1.4, 8:1.2, 9:0 } as const;
const DUKSUNG_HISTORY_SPORTS = { 1:4, 2:4, 3:4, 4:4, 5:3.6, 6:3.2, 7:2.8, 8:2.4, 9:0 } as const;
const DUKSUNG_VIOLENCE = { 1:0, 2:0, 3:50, 4:100, 5:200, 6:300, 7:400 } as const;
const DUKSUNG_VIOLENCE_NOTE = "2027 덕성여대 정시: 최종환산점수 1,000점 기준 1~2호 감점 없음, 3호 50점, 4호 100점, 5호 200점, 6호 300점, 7호 400점 감점, 8~9호 결격. 복수 조치사항은 누적 적용.";
export const duksungAdmissions2027: RegularAdmission[] = [
  { id:"duksung-seoul-ga-science-technology", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"과학기술대학", majorGroup:"자연·공학", group:"가", recruitmentCount:84, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"}, koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 국어·수학·영어·탐구(상위1) 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-ga-pharmacy", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"약학대학(약학과)", majorGroup:"약학", group:"가", recruitmentCount:30, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"}, koreanWeight:25,mathWeight:30,englishWeight:20,inquiryWeight:25,inquirySubjects:2,inquiryAggregation:"mean",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,inquiryTypeBonusRequired:true,inquiryTypeBonusRate:{사탐:0,과탐:0,직탐:0},inquiryBonusRequiresSameType:"과탐",inquiryWeightedAreaBonusRate:0.2,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 국어25·수학30·영어20·탐구2과목 평균25. 과학탐구 2과목 응시 시 1단계 탐구 반영점수의 20%를 1,000점 환산총점에 별도 가산(최대 5점). 학교폭력 1~2호 감점 없음, 3호 50점, 4호 100점, 5호 200점, 6호 300점, 7호 400점 감점, 8~9호 결격. 복수 조치사항은 누적 적용." },
  { id:"duksung-seoul-ga-virtual-reality", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"미래인재대학(가상현실융합학과)", majorGroup:"자연·공학", group:"가", recruitmentCount:15, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-ga-data-science", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"미래인재대학(데이터사이언스학과)", majorGroup:"자연·공학", group:"가", recruitmentCount:15, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-ga-ai-drug", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"미래인재대학(AI신약학과)", majorGroup:"자연·공학", group:"가", recruitmentCount:15, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-na-global-humanities", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"글로벌융합대학(인문사회)", majorGroup:"인문·사회", group:"나", recruitmentCount:164, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 글로벌융합대학 인문사회, 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-na-early-childhood", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"글로벌융합대학(유아교육과)", majorGroup:"교육", group:"나", recruitmentCount:15, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_I,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅰ. 유아교육과, 백분위 상위순 30·25·25·20, 수능 1,000점. 학교폭력은 3~7호별 정량 감점 및 8~9호 결격, 복수 조치 누적 적용." },
  { id:"duksung-seoul-na-art", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"Art & Design대학(미술실기전형)", majorGroup:"예체능·미술", group:"나", recruitmentCount:23, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:50,mathWeight:50,englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[50,50],finalScoreMultiplier:200,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_ART,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,practicalEvaluationRequired:true,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"미술실기전형. 수능 200점(전형 20%)과 실기 800점(80%). 국어·수학·영어·탐구 중 상위 2개 영역 각 50% 반영. 실기점수 미입력으로 최종 점수 산출 보류(학교폭력 조치사항은 대학별 기준으로 별도 반영)." },
  { id:"duksung-seoul-na-sports", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"Art & Design대학(체육실기전형)", majorGroup:"예체능·체육", group:"나", recruitmentCount:23, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:50,mathWeight:50,englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[50,50],finalScoreMultiplier:400,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_SPORTS,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,practicalEvaluationRequired:true,practicalEvaluationNote:"정시 나군 체육실기 600점(전형 60%): 앉아 윗몸 앞으로 굽히기·제자리 높이뛰기·배근력·20m 왕복달리기 4종목 각 25점(총 100점 환산 후 6배). 앞의 3종목은 2회 중 높은 기록, 왕복달리기는 1회 원칙(비고의 파울 1회 재시기). 각 종목 2회 실격은 0점이며 한 종목이라도 미응시하면 불합격. 공식 배점표 https://enter.duksung.ac.kr/notice/view.php?bn=7720. 실기 원점수 미입력으로 최종점수 판정 보류.",calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"체육실기전형. 수능 400점(전형 40%)과 실기 600점(60%). 국어·수학·영어·탐구 중 상위 2개 영역 각 50% 반영. 실기점수 미입력으로 최종 점수 산출 보류(학교폭력 조치사항은 대학별 기준으로 별도 반영)." },
  { id:"duksung-seoul-da-free-major", universityId:"duksung-seoul", universityName:"덕성여자대학교", region:"서울", department:"미래인재대학(자유전공학부)", majorGroup:"자율전공", group:"다", recruitmentCount:100, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},koreanWeight:30,mathWeight:25,englishWeight:25,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",calculationMode:"normalized-standard-sum",subjectMaximumScores:{korean:100,math:100,inquiry:100},rankedAreaWeights:[30,25,25,20],finalScoreMultiplier:900,gradeAdjustmentsAfterFinalMultiplier:true,englishGradeTable:DUKSUNG_ENGLISH,koreanHistoryRequired:true,koreanHistoryGradePoints:DUKSUNG_HISTORY_II,studentRecordWeight:10,schoolViolencePenaltyRequired:true,schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE,schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,schoolViolencePenaltyNote:DUKSUNG_VIOLENCE_NOTE,calculationVerified:true,sourceUrl:DUKSUNG_SOURCE,verifiedAt:"2026-12-09",note:"수능우수전형Ⅱ. 수능 900점 + 학생부 교과 100점. 백분위 상위순 30·25·25·20. 학생부 교과 미입력으로 전체 전형 점수 산출 보류(학교폭력 조치사항은 대학별 기준으로 별도 반영)." }
];
const DUKSUNG_PENDING_ROWS = duksungAdmissions2027.filter((row) => row.calculationVerified !== true);
if (duksungAdmissions2027.length !== 10
  || duksungAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 484
  || DUKSUNG_PENDING_ROWS.length !== 0
  || !duksungAdmissions2027.some((row) => row.id === "duksung-seoul-da-free-major" && row.calculationVerified === true && row.finalScoreMultiplier === 900 && row.studentRecordWeight === 10)
  || !duksungAdmissions2027.some((row) => row.id === "duksung-seoul-na-art" && row.calculationVerified === true && row.practicalEvaluationRequired === true)
  || !duksungAdmissions2027.some((row) => row.id === "duksung-seoul-na-sports" && row.calculationVerified === true && row.practicalEvaluationRequired === true)) {
  throw new Error("덕성여대 2027 정시 모집인원 또는 미완성 전형요소 검증 실패");
}

// 광운대학교 2027 정시 최종 모집요강 및 공식 탐구 변환표(2026-12-21) 반영.
// 입학처 공식 공지 첨부 PDF의 일반학생전형용 사탐·과탐 통합표 백분위 100~0, 101개 값을 전수 입력.
// PDF 우측 특성화고졸업자전형용 사탐·과탐·직탐 표는 일반고 일반 정시 범위에서 제외.
// 일반학생전형 31개 모집단위, 700명: 가군 164명, 나군 111명, 다군 425명(자율전공 403명+스포츠융합과학과 22명).
// 다군 스포츠융합과학과는 수능 40%(400점)·학생부 30%(300점)·실기 30%(300점) 일괄합산. 공식 환산식·탐구 변환표 검증 완료, 학생부·실기 입력 전 최종 계산 보류.
const KWANGWOON_SOURCE = "https://iphak.kw.ac.kr/mojib/mojib.php?m_type=JEONGSI&m_year=2027";
const KWANGWOON_INQUIRY_SOURCE = "https://iphak.kw.ac.kr/help/notice_view.php?bn=45044";
const KWANGWOON_INQUIRY_VALUES = [
  69.24,68.44,67.43,66.78,66.25,65.72,65.27,64.82,64.35,63.90,63.53,63.13,62.76,62.44,62.13,61.82,61.50,61.18,60.85,60.57,60.27,59.97,59.68,59.39,59.12,58.82,58.52,58.18,57.81,57.45,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.75,52.30,51.90,51.48,51.07,50.69,50.31,49.93,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.41,30.71
] as const;
const KWANGWOON_INQUIRY_CONVERSION: Record<string, number> = Object.fromEntries(
  KWANGWOON_INQUIRY_VALUES.map((value,index) => [String(100-index),value]),
);
if (KWANGWOON_INQUIRY_VALUES.length !== 101 || KWANGWOON_INQUIRY_VALUES.some((value,index,all) =>
  !Number.isFinite(value) || (index > 0 && value > all[index-1]))) {
  throw new Error("광운대 2027 일반학생전형 탐구 변환표 101개 값 검증 실패");
}
const KWANGWOON_ENGLISH = { 1:200, 2:198, 3:195, 4:190, 5:182, 6:170, 7:158, 8:146, 9:0 } as const;
const KWANGWOON_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:9.8, 6:9.6, 7:9.4, 8:9.2, 9:9 } as const;
const KWANGWOON_ROWS = [
  {
    "key": "ga-electronic",
    "department": "전자공학과",
    "group": "가",
    "recruitmentCount": 18,
    "field": "natural"
  },
  {
    "key": "ga-telecom",
    "department": "전자통신공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural"
  },
  {
    "key": "ga-electronic-convergence",
    "department": "전자융합공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural"
  },
  {
    "key": "ga-electrical",
    "department": "전기공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural"
  },
  {
    "key": "ga-electronic-materials",
    "department": "전자재료공학과",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural"
  },
  {
    "key": "ga-semiconductor-system",
    "department": "반도체시스템공학부 반도체시스템공학전공",
    "group": "가",
    "recruitmentCount": 20,
    "field": "natural"
  },
  {
    "key": "ga-computer-info",
    "department": "컴퓨터정보공학부",
    "group": "가",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "ga-software",
    "department": "소프트웨어학부",
    "group": "가",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "ga-information-convergence",
    "department": "정보융합학부",
    "group": "가",
    "recruitmentCount": 9,
    "field": "info"
  },
  {
    "key": "ga-robot-ai",
    "department": "로봇학부 AI로봇전공",
    "group": "가",
    "recruitmentCount": 26,
    "field": "natural"
  },
  {
    "key": "ga-architecture",
    "department": "건축학과(5년제)",
    "group": "가",
    "recruitmentCount": 12,
    "field": "natural"
  },
  {
    "key": "ga-architecture-engineering",
    "department": "건축공학과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "natural"
  },
  {
    "key": "ga-chemical-engineering",
    "department": "화학공학과",
    "group": "가",
    "recruitmentCount": 9,
    "field": "natural"
  },
  {
    "key": "ga-environment",
    "department": "환경공학과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "natural"
  },
  {
    "key": "ga-math",
    "department": "수학과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "natural"
  },
  {
    "key": "ga-electronic-bio-physics",
    "department": "전자바이오물리학과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "natural"
  },
  {
    "key": "ga-chemistry",
    "department": "화학과",
    "group": "가",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "na-korean",
    "department": "국어국문학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "humanities"
  },
  {
    "key": "na-english",
    "department": "영어영문학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "na-media",
    "department": "미디어커뮤니케이션학부",
    "group": "나",
    "recruitmentCount": 10,
    "field": "humanities"
  },
  {
    "key": "na-industrial-psychology",
    "department": "산업심리학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "na-northeast-asian",
    "department": "동북아문화산업학부",
    "group": "나",
    "recruitmentCount": 10,
    "field": "humanities"
  },
  {
    "key": "na-public-admin",
    "department": "행정학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "na-law",
    "department": "법학부",
    "group": "나",
    "recruitmentCount": 14,
    "field": "humanities"
  },
  {
    "key": "na-international",
    "department": "국제학부",
    "group": "나",
    "recruitmentCount": 6,
    "field": "humanities"
  },
  {
    "key": "na-business",
    "department": "경영학부 경영학전공",
    "group": "나",
    "recruitmentCount": 18,
    "field": "business"
  },
  {
    "key": "na-bigdata-business",
    "department": "경영학부 빅데이터경영전공",
    "group": "나",
    "recruitmentCount": 14,
    "field": "business"
  },
  {
    "key": "na-trade",
    "department": "국제통상학부",
    "group": "나",
    "recruitmentCount": 9,
    "field": "business"
  },
  {
    "key": "da-sports",
    "department": "스포츠융합과학과",
    "group": "다",
    "recruitmentCount": 22,
    "field": "sports"
  },
  {
    "key": "da-autonomous-natural",
    "department": "자율전공학부(자연)",
    "group": "다",
    "recruitmentCount": 257,
    "field": "natural"
  },
  {
    "key": "da-autonomous-humanities",
    "department": "자율전공학부(인문)",
    "group": "다",
    "recruitmentCount": 146,
    "field": "humanities"
  }
] as const;
const kwangwoonAdmissions2027: RegularAdmission[] = KWANGWOON_ROWS.map((row) => {
  const business = row.field === "business";
  const humanities = row.field === "humanities";
  const sports = row.field === "sports";
  const natural = row.field === "natural";
  const info = row.field === "info";
  const weights = sports
    ? { koreanWeight:40, mathWeight:0, englishWeight:30, inquiryWeight:30 }
    : business
      ? { koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 }
      : humanities
        ? { koreanWeight:30, mathWeight:25, englishWeight:20, inquiryWeight:25 }
        : { koreanWeight:20, mathWeight:35, englishWeight:20, inquiryWeight:25 };
  return {
    id: `kwangwoon-seoul-${row.key}`,
    universityId: "kwangwoon-seoul",
    universityName: "광운대학교",
    region: "서울",
    department: row.department,
    majorGroup: sports ? "예체능·체육" : humanities || business ? "인문·사회" : "자연·공학",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    ...weights,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    inquiryConversionRequired: true,
    inquiryConversionTable: KWANGWOON_INQUIRY_CONVERSION,
    inquiryConversionPending: false,
    inquiryConversionSourceUrl: KWANGWOON_INQUIRY_SOURCE,
    subjectMaximumScores: { korean: 139, math: 139, inquiry: 69.24 },
    koreanHistoryRequired: true,
    englishGradeTable: KWANGWOON_ENGLISH,
    englishMaximumScore: 200,
    koreanHistoryGradePoints: KWANGWOON_HISTORY,
    finalScoreMultiplier: sports ? 400 : 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    mathChoiceBonusRequired: natural && !info,
    mathChoiceBonusRate: natural && !info ? { "미적분":0.03, "기하":0.03, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: natural && !info,
    inquiryTypeBonusRate: natural && !info ? { "사탐":0, "과탐":0.03, "직탐":0 } : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:3, 2:3, 3:3, 4:30, 5:30, 6:50, 7:50 },
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: false,
    schoolViolencePenaltyNote: "2027 광운대 정시 일반학생전형(일반 모집단위 및 스포츠융합과학과) 기준: 전형 총점 1,000점 기준 1~3호 각 3점, 4~5호 각 30점, 6~7호 각 50점 감점, 8~9호 부적격. 복수 조치사항은 누적 감점. 기회균형·농어촌·특성화고졸업자 등 별도 전형 자료는 이 일반고 정시 일반전형 데이터에서 제외.",
    practicalEvaluationRequired: sports,
    practicalEvaluationNote: sports ? "실기평가 점수 미입력(전형 총점의 30%)" : undefined,
    studentRecordWeight: sports ? 30 : undefined,
    studentRecordEvaluationRequired: sports,
    studentRecordEvaluationNote: sports ? "학생부 30% 반영 점수 미입력(대학별 산출자료 필요)" : undefined,
    calculationVerified: true,
    sourceUrl: KWANGWOON_SOURCE,
    verifiedAt: "2026-12-21",
    note: sports
      ? "스포츠융합과학과 일반학생전형: 수능 400점(전형 40%)·학생부 300점·실기 300점. 국어40·영어30·탐구30(수학 미반영). 탐구 변환표 검증 완료, 학생부·실기 입력 전 최종 판정 보류. 학교폭력 감점·결격 기준은 별도 적용."
      : "2027 정시 일반학생전형. 국어·수학 표준점수, 영어 등급별 변환점수, 탐구 2과목 백분위 기반 대학 자체 변환표준점수 합산. 2026-12-21 공개된 일반학생전형용 사탐·과탐 통합표 101개 값을 반영. 한국사 가산점 반영. 자연계열은 미적분·기하 수학 및 과학탐구 가산점 3%(정보융합학부·스포츠융합과학과 제외). 스포츠융합과학과는 학생부·실기 입력 전 최종 계산 보류."
  };
});
const kwangwoonTotals = kwangwoonAdmissions2027.reduce<Record<"가"|"나"|"다",number>>(
  (totals,row) => ({...totals,[row.group]:totals[row.group]+(row.recruitmentCount ?? 0)}),
  {가:0,나:0,다:0},
);
if (kwangwoonAdmissions2027.length !== 31 || kwangwoonTotals.가 !== 164 || kwangwoonTotals.나 !== 111 || kwangwoonTotals.다 !== 425) {
  throw new Error("광운대 2027 일반학생전형 모집단위·군별 인원 합계 검증 실패");
}

// 2027학년도 상명대학교 서울캠퍼스 정시 수능전형: 모집요강 p.6 모집단위·인원, p.31~33 수능 반영방법
const SANGMYUNG_SOURCE = "https://admission.smu.ac.kr/bbs/fileview.php?bbsid=seoul_mojib&file_seq=8635";
const SANGMYUNG_ENGLISH = { 1:100, 2:98, 3:96, 4:94, 5:90, 6:80, 7:60, 8:40, 9:0 } as const;
const SANGMYUNG_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:9.8, 6:9.6, 7:9.4, 8:9.2, 9:9 } as const;
const SANGMYUNG_ROWS = [
  {
    "key": "free-humanities",
    "department": "자유전공(인문계열)",
    "group": "나",
    "recruitmentCount": 75,
    "field": "humanities"
  },
  {
    "key": "free-science",
    "department": "자유전공(이공계열)",
    "group": "나",
    "recruitmentCount": 54,
    "field": "natural"
  },
  {
    "key": "free-arts",
    "department": "자유전공(예체능계열)",
    "group": "나",
    "recruitmentCount": 11,
    "field": "humanities"
  },
  {
    "key": "history-content",
    "department": "역사콘텐츠전공",
    "group": "나",
    "recruitmentCount": 9,
    "field": "humanities"
  },
  {
    "key": "intellectual-property",
    "department": "지적재산권전공",
    "group": "나",
    "recruitmentCount": 9,
    "field": "humanities"
  },
  {
    "key": "library-information",
    "department": "문헌정보학전공",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "japanese-content",
    "department": "한일문화콘텐츠전공",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "spatial-environment",
    "department": "공간환경학부",
    "group": "나",
    "recruitmentCount": 13,
    "field": "humanities"
  },
  {
    "key": "public-administration",
    "department": "행정학부",
    "group": "나",
    "recruitmentCount": 14,
    "field": "humanities"
  },
  {
    "key": "family-welfare",
    "department": "가족복지학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "economics-finance",
    "department": "경제금융학부",
    "group": "나",
    "recruitmentCount": 19,
    "field": "humanities"
  },
  {
    "key": "business",
    "department": "경영학부",
    "group": "나",
    "recruitmentCount": 18,
    "field": "humanities"
  },
  {
    "key": "global-business",
    "department": "글로벌경영학과",
    "group": "나",
    "recruitmentCount": 19,
    "field": "humanities"
  },
  {
    "key": "national-security-conditional",
    "department": "국가안보학과(수시 미충원 이월 시)",
    "group": "나",
    "recruitmentCount": 0,
    "field": "humanities"
  },
  {
    "key": "korean-education",
    "department": "국어교육과",
    "group": "나",
    "recruitmentCount": 21,
    "field": "humanities"
  },
  {
    "key": "english-education",
    "department": "영어교육과",
    "group": "나",
    "recruitmentCount": 16,
    "field": "humanities"
  },
  {
    "key": "education",
    "department": "교육학과",
    "group": "나",
    "recruitmentCount": 13,
    "field": "humanities"
  },
  {
    "key": "math-education",
    "department": "수학교육과",
    "group": "나",
    "recruitmentCount": 15,
    "field": "natural"
  },
  {
    "key": "human-ai",
    "department": "휴먼AI공학전공",
    "group": "나",
    "recruitmentCount": 35,
    "field": "natural"
  },
  {
    "key": "data-science",
    "department": "데이터과학전공",
    "group": "나",
    "recruitmentCount": 21,
    "field": "natural"
  },
  {
    "key": "computer-science",
    "department": "컴퓨터과학전공",
    "group": "나",
    "recruitmentCount": 30,
    "field": "natural"
  },
  {
    "key": "electrical-engineering",
    "department": "전기공학전공",
    "group": "나",
    "recruitmentCount": 10,
    "field": "natural"
  },
  {
    "key": "game",
    "department": "게임전공",
    "group": "나",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "biotechnology",
    "department": "생명공학전공",
    "group": "나",
    "recruitmentCount": 11,
    "field": "natural"
  },
  {
    "key": "chemical-energy",
    "department": "화학에너지공학전공",
    "group": "나",
    "recruitmentCount": 11,
    "field": "natural"
  },
  {
    "key": "chemical-materials",
    "department": "화공신소재전공",
    "group": "나",
    "recruitmentCount": 10,
    "field": "natural"
  },
  {
    "key": "food-nutrition",
    "department": "식품영양학전공",
    "group": "나",
    "recruitmentCount": 7,
    "field": "natural"
  },
  {
    "key": "clothing",
    "department": "의류학과",
    "group": "나",
    "recruitmentCount": 7,
    "field": "natural"
  },
  {
    "key": "animation",
    "department": "애니메이션전공",
    "group": "나",
    "recruitmentCount": 9,
    "field": "animation"
  }
] as const;
const sangmyungAdmissions2027: RegularAdmission[] = SANGMYUNG_ROWS.map((row) => {
  const natural = row.field === "natural";
  const animation = row.field === "animation";
  const conditional = row.key === "national-security-conditional";
  const bonusEligible = natural;
  return {
    id: `sangmyung-seoul-${row.key}`,
    universityId: "sangmyung-seoul",
    universityName: "상명대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.key === "animation" ? "예체능·애니메이션" : row.key === "math-education" || row.key.includes("education") ? "사범·교육" : natural ? "자연·공학" : row.key === "free-arts" ? "자율전공·예체능" : "인문·사회",
    group: "나",
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    koreanWeight: natural ? 25 : 35,
    mathWeight: natural ? 35 : 25,
    englishWeight: 20,
    inquiryWeight: 20,
    inquirySubjects: 2,
    inquiryAggregation: "best",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: SANGMYUNG_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SANGMYUNG_HISTORY,
    mathChoiceBonusRequired: bonusEligible,
    mathChoiceBonusRate: bonusEligible ? { "미적분":0.10, "기하":0.10, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: bonusEligible,
    inquiryTypeBonusRate: bonusEligible ? { "사탐":0, "과탐":0.05, "직탐":0 } : undefined,
    topAreaWeights: animation ? { areas:["korean","math","english"], count:2, weight:40 } : undefined,
    practicalEvaluationRequired: animation,
    practicalEvaluationNote: animation
      ? "공식 모집요강 p.4는 애니메이션전공 9명을 실기전형으로 표기하지만 p.16 실기전형 세부 모집단위에는 누락되어 있고, p.29 영역 반영표와 p.30 산출 예시도 서로 달라 전형요소 비율·산식 확인 전 최종 환산·합격판정 보류."
      : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:0, 5:5, 6:5, 7:5, 8:10, 9:10 },
    schoolViolencePenaltyCap: 10,
    schoolViolenceMultipleActionHandlingRequired: false,
    schoolViolencePenaltyNote: "2027학년도 서울캠퍼스 정시모집요강 p.33 기준: 1~4호 감점 없음, 5~7호 각 5점, 8~9호 각 10점. 학교폭력 조치 건수에 따라 누적 감점하되 총 감점은 최대 10점.",
    calculationVerified: !animation,
    sourceUrl: SANGMYUNG_SOURCE,
    verifiedAt: "2026-12-15",
    note: conditional
      ? "국가안보학과는 공식 모집요강의 △(수시 미충원 이월 인원) 표시로 확정 모집인원 미공개. 이월 공지 확인 전 추천 후보에서 제외."
      : animation
        ? "2027학년도 상명대 서울캠퍼스 애니메이션전공 9명. p.4 모집인원표는 실기전형으로 표시하나 p.16 실기전형 세부표에는 누락. p.29 영역 반영표와 p.30 산출 예시도 상충하여 전형요소 비율·환산식 검증 전 계산·추천 보류."
        : "2027학년도 상명대 서울캠퍼스 나군 수능전형. 인문·자유전공 국어35·수학25·영어20·탐구 상위1과목20, 자연계열 국어25·수학35·영어20·탐구 상위1과목20. 자연계열은 미적분·기하 수학 10%, 과탐 5% 가산. 공식 요약표 수능 489명과 행별 확정 합계 480명 간 9명 차이는 국가안보학과 △ 이월 인원으로 보류. 학교폭력 감점은 누적 적용(총 10점 상한)."
  };
});
if (sangmyungAdmissions2027.length !== 29 ||
    sangmyungAdmissions2027.filter((row) => (row.recruitmentCount ?? 0) > 0).length !== 28 ||
    sangmyungAdmissions2027.filter((row) => !row.practicalEvaluationRequired && (row.recruitmentCount ?? 0) > 0).reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 480 ||
    sangmyungAdmissions2027.filter((row) => row.practicalEvaluationRequired).reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 9 ||
    sangmyungAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 489) {
  throw new Error("상명대 2027 서울캠퍼스 행별 모집단위·확정 인원 검증 실패");
}

// 성신여자대학교 2027 정시 일반학생전형 최종 모집요강 p.6, p.18~19, p.42~43, p.48 공식 원문 재대조 (2026-12-07).
const SUNGSHIN_SOURCE = "https://ipsi.sungshin.ac.kr/bbs/fileview.php?bbsid=guideline&file_seq=2989";
const SUNGSHIN_ENGLISH = { 1:100, 2:97, 3:94, 4:85, 5:60, 6:40, 7:25, 8:10, 9:0 } as const;
const SUNGSHIN_HISTORY = { 1:2, 2:1.5, 3:1, 4:0.5, 5:0, 6:0, 7:0, 8:0, 9:0 } as const;
const SUNGSHIN_ROWS = [
  {
    "key": "ga-media-video",
    "department": "미디어영상연기학과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "p30"
  },
  {
    "key": "ga-modern-music",
    "department": "현대실용음악학과",
    "group": "가",
    "recruitmentCount": 9,
    "field": "p55"
  },
  {
    "key": "ga-math-fintech",
    "department": "수리통계데이터사이언스학부 수학·핀테크전공",
    "group": "가",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "ga-stats-bigdata",
    "department": "수리통계데이터사이언스학부 통계학·빅데이터사이언스전공",
    "group": "가",
    "recruitmentCount": 8,
    "field": "natural"
  },
  {
    "key": "ga-chem-energy",
    "department": "화학·에너지융합학부",
    "group": "가",
    "recruitmentCount": 5,
    "field": "natural"
  },
  {
    "key": "ga-biohealth",
    "department": "바이오헬스융합학부",
    "group": "가",
    "recruitmentCount": 7,
    "field": "natural"
  },
  {
    "key": "ga-bio-drug",
    "department": "바이오신약의과학부",
    "group": "가",
    "recruitmentCount": 16,
    "field": "natural"
  },
  {
    "key": "ga-ai",
    "department": "AI융합학과",
    "group": "가",
    "recruitmentCount": 15,
    "field": "ai"
  },
  {
    "key": "ga-ai-semiconductor",
    "department": "융합AI반도체공학과",
    "group": "가",
    "recruitmentCount": 8,
    "field": "ai"
  },
  {
    "key": "ga-nursing-human",
    "department": "간호학과(인문)",
    "group": "가",
    "recruitmentCount": 11,
    "field": "nursing"
  },
  {
    "key": "ga-nursing-natural",
    "department": "간호학과(자연)",
    "group": "가",
    "recruitmentCount": 14,
    "field": "nursing"
  },
  {
    "key": "ga-sports-leisure",
    "department": "스포츠과학부(스포츠레저전공)",
    "group": "가",
    "recruitmentCount": 25,
    "field": "p60"
  },
  {
    "key": "ga-sports-rehab",
    "department": "스포츠과학부(운동재활전공)",
    "group": "가",
    "recruitmentCount": 25,
    "field": "p60"
  },
  {
    "key": "ga-education",
    "department": "교육학과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "education"
  },
  {
    "key": "ga-social-education",
    "department": "사회교육과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "education"
  },
  {
    "key": "ga-ethics-education",
    "department": "윤리교육과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "education"
  },
  {
    "key": "ga-classical-education",
    "department": "한문교육과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "education"
  },
  {
    "key": "ga-early-childhood",
    "department": "유아교육과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "education"
  },
  {
    "key": "ga-oriental-painting",
    "department": "동양화과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "p40"
  },
  {
    "key": "ga-western-painting",
    "department": "서양화과",
    "group": "가",
    "recruitmentCount": 10,
    "field": "p40"
  },
  {
    "key": "ga-sculpture",
    "department": "조소과",
    "group": "가",
    "recruitmentCount": 7,
    "field": "p40"
  },
  {
    "key": "ga-vocal",
    "department": "성악과",
    "group": "가",
    "recruitmentCount": 8,
    "field": "p30"
  },
  {
    "key": "ga-composition",
    "department": "작곡과",
    "group": "가",
    "recruitmentCount": 6,
    "field": "p55"
  },
  {
    "key": "ga-free",
    "department": "창의융합학부(자유전공)",
    "group": "가",
    "recruitmentCount": 184,
    "field": "free"
  },
  {
    "key": "na-korean",
    "department": "국어국문학과",
    "group": "나",
    "recruitmentCount": 5,
    "field": "humanities"
  },
  {
    "key": "na-english",
    "department": "영어영문학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "humanities"
  },
  {
    "key": "na-german",
    "department": "독일어문·문화학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "na-french",
    "department": "프랑스어문·문화학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "na-japanese",
    "department": "일본어문·문화학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "humanities"
  },
  {
    "key": "na-chinese",
    "department": "중국어문·문화학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "humanities"
  },
  {
    "key": "na-history",
    "department": "사학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "na-culture-art-management",
    "department": "문화예술경영학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "humanities"
  },
  {
    "key": "na-politics",
    "department": "정치외교학과",
    "group": "나",
    "recruitmentCount": 5,
    "field": "social"
  },
  {
    "key": "na-psychology",
    "department": "심리학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "social"
  },
  {
    "key": "na-geography",
    "department": "지리학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "social"
  },
  {
    "key": "na-economics",
    "department": "경제학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "social"
  },
  {
    "key": "na-media",
    "department": "미디어커뮤니케이션학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "social"
  },
  {
    "key": "na-business",
    "department": "경영학과",
    "group": "나",
    "recruitmentCount": 17,
    "field": "social"
  },
  {
    "key": "na-social-welfare",
    "department": "사회복지학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "social"
  },
  {
    "key": "na-law",
    "department": "법학부",
    "group": "나",
    "recruitmentCount": 15,
    "field": "social"
  },
  {
    "key": "na-clean-materials",
    "department": "청정신소재공학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "engineering"
  },
  {
    "key": "na-biofood",
    "department": "바이오식품공학과",
    "group": "나",
    "recruitmentCount": 4,
    "field": "engineering"
  },
  {
    "key": "na-computer",
    "department": "컴퓨터공학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "engineering"
  },
  {
    "key": "na-security",
    "department": "융합보안공학과",
    "group": "나",
    "recruitmentCount": 12,
    "field": "engineering"
  },
  {
    "key": "na-service-design",
    "department": "서비스디자인공학과",
    "group": "나",
    "recruitmentCount": 8,
    "field": "engineering"
  },
  {
    "key": "na-clothing",
    "department": "의류산업학과",
    "group": "나",
    "recruitmentCount": 7,
    "field": "social"
  },
  {
    "key": "na-consumer",
    "department": "소비자산업학과",
    "group": "나",
    "recruitmentCount": 6,
    "field": "social"
  },
  {
    "key": "na-craft",
    "department": "공예과",
    "group": "나",
    "recruitmentCount": 20,
    "field": "p55"
  },
  {
    "key": "na-instrumental",
    "department": "기악과",
    "group": "나",
    "recruitmentCount": 22,
    "field": "p30"
  },
  {
    "key": "na-free-advanced",
    "department": "창의융합학부(첨단분야전공)",
    "group": "나",
    "recruitmentCount": 71,
    "field": "naturalAdvanced"
  },
  {
    "key": "da-design",
    "department": "디자인과",
    "group": "다",
    "recruitmentCount": 36,
    "field": "p55"
  }
] as const;
function sungshinWeights(field: string): readonly [number,number,number,number] {
  if (field === "free") return [30,30,20,20];
  if (field === "natural" || field === "naturalAdvanced" || field === "nursing") return [20,30,20,30];
  if (field === "ai") return [10,35,30,25];
  if (field === "education") return [30,20,20,30];
  if (field === "humanities") return [30,20,30,20];
  if (field === "social") return [30,25,20,25];
  if (field === "engineering") return [20,30,20,30];
  return [25,25,25,25];
}
const sungshinAdmissions2027: RegularAdmission[] = SUNGSHIN_ROWS.map((row) => {
  const practical = row.field.startsWith("p");
  const nursing = row.field === "nursing";
  const csatShare = practical ? Number(row.field.slice(1)) : 100;
  const scienceBonus = row.field === "natural" || row.field === "ai" || row.field === "engineering";
  const [koreanWeight,mathWeight,englishWeight,inquiryWeight] = sungshinWeights(row.field);
  const majorGroup = practical
    ? row.field === "p60" ? "예체능·체육" : "예체능"
    : row.field === "education" ? "교육" : ["natural","naturalAdvanced","ai","engineering","nursing"].includes(row.field) ? "자연·공학" : "인문·사회";
  return {
    id: `sungshin-seoul-${row.key}`,
    universityId: "sungshin-seoul",
    universityName: "성신여자대학교",
    region: "서울",
    department: row.department,
    majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    koreanWeight, mathWeight, englishWeight, inquiryWeight,
    inquirySubjects: 2,
    inquiryAggregation: "mean",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    topAreaWeights: practical ? { areas:["korean","math","english","inquiry"], count:3, weight:100/3 } : undefined,
    finalScoreMultiplier: practical ? csatShare * 5 : 500,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: SUNGSHIN_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SUNGSHIN_HISTORY,
    inquiryTopSubjectBonusRate: scienceBonus ? 0.10 : undefined,
    inquiryTopSubjectBonusType: scienceBonus ? "과탐" : undefined,
    requiredInquiryTypeCombinations: row.key === "ga-nursing-human"
      ? [["사탐","사탐"],["사탐","과탐"]]
      : row.key === "ga-nursing-natural" ? [["과탐","과탐"]] : undefined,
    practicalEvaluationRequired: practical,
    practicalEvaluationNote: practical ? `실기평가 점수 미입력(수능 ${csatShare}%, 실기 ${100-csatShare}%)` : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:3, 2:6, 3:9, 4:12, 5:15, 6:20 },
    schoolViolenceDisqualificationLevels: [7,8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "일반학생전형: 학교폭력 1호 3점, 2호 6점, 3호 9점, 4호 12점, 5호 15점, 6호 20점 감점, 7~9호 불합격. 복수 조치 시 7~9호 결격이 없으면 공식 처리 기준 미명시로 판정 보류.",
    calculationVerified: true,
    sourceUrl: SUNGSHIN_SOURCE,
    verifiedAt: "2026-12-08",
    note: practical
      ? `2027 정시 일반학생전형 실기 모집단위. 수능 ${csatShare}%와 실기 ${100-csatShare}% 반영, 수능은 국어·수학·영어·탐구 중 상위 3개 영역 각 1/3. 실기 점수 미입력으로 판정 보류.`
      : nursing
        ? "2027 정시 일반학생전형 간호학과. 인문은 사탐 2과목 또는 사탐·과탐 각 1과목, 자연은 과탐 2과목 필수. 허용 조합을 엔진에서 검증하며 미입력·비허용 조합은 판정 보류 또는 지원 불가 처리."
        : "2027 정시 일반학생전형 수능100%. 국어·수학·탐구 백분위, 영어 등급별 백분위 환산, 탐구 2과목 평균, 한국사 가산점. 자연·AI·공학계열은 과탐 최상위 1과목 백분위의 10%를 환산 후 가산. 학교폭력 1~6호 감점 반영, 7~9호는 결격 판정 미지원으로 판정 보류."
  };
});
if (sungshinAdmissions2027.length !== 51 || sungshinAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 721) {
  throw new Error("성신여대 2027 일반학생전형 모집단위·인원 검증 실패");
}

// 동덕여자대학교 2027 정시 최종 모집요강 p.8, p.25~26 및 2026-10-14 정시 변경공고 공식 원문 재대조 (2026-12-07).
// 변경공고는 특성화고교 특별전형 화장품학전공 기준학과 안내만 추가하며, 수능우수자전형 7개 모집단위·328명에는 변경 없음.
// 학교폭력 1~3호 10점, 4~5호 30점, 6~7호 100점, 8호 200점, 9호 400점 감점. 복수 조치사항 처리 방식은 미명시로 판정 보류.
// 공식 변경공고: https://ipsi.dongduk.ac.kr/ipsi/contents/admhelper-notice.do?id=92278&schM=view
const DONGDUK_SOURCE = "https://ipsi.dongduk.ac.kr/ipsi/contents/fxdtime-viewer.do?gotoMenuNo=fxdtime-viewer";
const DONGDUK_ENGLISH = { 1:100, 2:99, 3:96, 4:85, 5:70, 6:55, 7:40, 8:20, 9:0 } as const;
const DONGDUK_HISTORY = { 1:3, 2:3, 3:3, 4:3, 5:2.5, 6:2, 7:1.5, 8:1, 9:0.5 } as const;
const DONGDUK_ROWS = [
  {
    "key": "ga-autonomous",
    "department": "자율전공학부",
    "group": "가",
    "recruitmentCount": 93,
    "field": "standard"
  },
  {
    "key": "ga-data-science",
    "department": "데이터사이언스전공",
    "group": "가",
    "recruitmentCount": 30,
    "field": "standard"
  },
  {
    "key": "ga-pharmacy",
    "department": "약학과",
    "group": "가",
    "recruitmentCount": 20,
    "field": "pharmacy"
  },
  {
    "key": "ga-curator",
    "department": "큐레이터학전공",
    "group": "가",
    "recruitmentCount": 12,
    "field": "standard"
  },
  {
    "key": "ga-entrepreneurship",
    "department": "앙트러프러너십전공",
    "group": "가",
    "recruitmentCount": 5,
    "field": "standard"
  },
  {
    "key": "na-humanities-social-culture",
    "department": "인문사회문화학부",
    "group": "나",
    "recruitmentCount": 125,
    "field": "standard"
  },
  {
    "key": "na-natural-info-convergence",
    "department": "자연정보융합학부",
    "group": "나",
    "recruitmentCount": 43,
    "field": "standard"
  }
] as const;
const dongdukAdmissions2027: RegularAdmission[] = DONGDUK_ROWS.map((row) => {
  const pharmacy = row.field === "pharmacy";
  const majorGroup = pharmacy ? "의약·보건"
    : row.key.includes("data-science") || row.key.includes("natural-info") ? "자연·공학"
    : row.key.includes("entrepreneurship") ? "경영·경제" : "인문·사회";
  return {
    id: `dongduk-seoul-${row.key}`,
    universityId: "dongduk-seoul",
    universityName: "동덕여자대학교",
    region: "서울",
    department: row.department,
    majorGroup,
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    koreanWeight: pharmacy ? 25 : 35,
    mathWeight: pharmacy ? 35 : 25,
    englishWeight: 20,
    inquiryWeight: 20,
    languageMathMode: pharmacy ? undefined : "고득점 우선",
    inquirySubjects: pharmacy ? 2 : 1,
    inquiryAggregation: pharmacy ? "mean" : "best",
    inquiryTypeBonusRequired: pharmacy,
    inquiryTypeBonusRate: pharmacy ? { "사탐":0, "과탐":0, "직탐":0 } : undefined,
    inquiryBonusRequiresSameType: pharmacy ? "과탐" : undefined,
    mathChoiceBonusRequired: pharmacy,
    mathChoiceBonusRate: pharmacy ? { "미적분":0, "기하":0 } : undefined,
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: DONGDUK_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: DONGDUK_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:10, 2:10, 3:10, 4:30, 5:30, 6:100, 7:100, 8:200, 9:400 },
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027학년도 정시모집요강 p.26 기준(전 전형): 1~3호 각 10점, 4~5호 각 30점, 6~7호 각 100점, 8호 200점, 9호 400점 감점. 복수 조치사항 처리 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: true,
    sourceUrl: DONGDUK_SOURCE,
    verifiedAt: "2026-12-15",
    note: pharmacy
      ? "2027 수능우수자전형 약학과: 국어25·수학35·영어20·탐구20, 수학 미적분/기하 및 과학탐구 2과목 필수. 점수 환산식·한국사 가산·학교폭력 호수별 감점 검증 완료. 복수 학교폭력 조치 입력 시 대학 기준 미명시로 판정 보류."
      : "2027 수능우수자전형. 국어·수학 중 우수 영역 35%, 나머지 25%, 영어20%, 탐구 상위 1과목20%. 반영 영역 미응시 시 부적격. 영어·한국사 환산 및 학교폭력 호수별 감점 검증 완료. 복수 학교폭력 조치 입력 시 대학 기준 미명시로 판정 보류."
  };
});
if (dongdukAdmissions2027.length !== 7 || dongdukAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 328) {
  throw new Error("동덕여대 2027 수능우수자전형 모집단위·인원 검증 실패");
}

// 명지대학교 2027 정시 모집요강 p.16, p.44~47과 정시 입학처 공지 목록을 2026-12-17 재확인. 12/16 스포츠학부 실기 배점표 공지는 일반 수능전형 6개 모집단위 데이터와 별도 관리.
// 서울캠퍼스 6개 모집단위 428명: 가군 150명, 나군 196명, 다군 82명. 자연캠퍼스 자료는 별도 파일에서 관리.
// 수능 일반전형: 인문사회(경영대학 외) 35·25·20·20, 경영 30·30·20·20, 자연공학 25·35·20·20; 과탐은 탐구 반영점수 10% 가산.
// 공식 모집요강 공지: https://iphak.mju.ac.kr/pages/?b=B_1_1&bn=30405&m=read&p=9
const MYONGJI_SOURCE = "https://iphak.mju.ac.kr/_common/new_download_file.php?file_no=10963&menu=boardfile";
const MYONGJI_ENGLISH = { 1:100, 2:98, 3:96, 4:90, 5:80, 6:60, 7:40, 8:20, 9:0 } as const;
const MYONGJI_HISTORY = { 1:3, 2:2.8, 3:2.6, 4:2.4, 5:2.2, 6:2, 7:1.8, 8:1.6, 9:1.4 } as const;
const MYONGJI_ROWS = [
  {
    "key": "ga-autonomous-humanities",
    "department": "자율전공학부(인문)",
    "group": "가",
    "recruitmentCount": 150,
    "field": "humanities"
  },
  {
    "key": "na-humanities-college",
    "department": "인문대학[광역]",
    "group": "나",
    "recruitmentCount": 85,
    "field": "humanities"
  },
  {
    "key": "na-social-sciences",
    "department": "사회과학대학[광역]",
    "group": "나",
    "recruitmentCount": 88,
    "field": "humanities"
  },
  {
    "key": "na-media-humanlife",
    "department": "미디어·휴먼라이프대학[광역]",
    "group": "나",
    "recruitmentCount": 23,
    "field": "humanities"
  },
  {
    "key": "da-business-college",
    "department": "경영대학[광역]",
    "group": "다",
    "recruitmentCount": 57,
    "field": "business"
  },
  {
    "key": "da-ai-software-college",
    "department": "인공지능·소프트웨어융합대학[광역]",
    "group": "다",
    "recruitmentCount": 25,
    "field": "natural"
  }
] as const;
const myongjiAdmissions2027: RegularAdmission[] = MYONGJI_ROWS.map((row) => {
  const business = row.field === "business";
  const natural = row.field === "natural";
  return {
    id: `myongji-seoul-${row.key}`,
    universityId: "myongji-seoul",
    universityName: "명지대학교",
    region: "서울",
    department: row.department,
    majorGroup: business ? "경영·경제" : natural ? "자연·공학" : "인문·사회",
    group: row.group,
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    koreanWeight: business ? 30 : natural ? 25 : 35,
    mathWeight: business ? 30 : natural ? 35 : 25,
    englishWeight: 20,
    inquiryWeight: 20,
    inquirySubjects: 1,
    inquiryAggregation: "best",
    inquiryTypeBonusRequired: natural,
    inquiryTypeBonusRate: natural ? { "사탐":0, "과탐":0.10, "직탐":0 } : undefined,
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    finalScoreMultiplier: 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: MYONGJI_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: MYONGJI_HISTORY,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:150, 5:150, 6:300, 7:300 },
    schoolViolenceDisqualificationLevels: [8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    schoolViolencePenaltyNote: "2027학년도 정시모집요강 p.47 기준(수능 일반전형): 1~3호 감점 없음, 4~5호 각 150점, 6~7호 각 300점 감점, 8~9호 결격 처리. 복수 조치사항 처리 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류.",
    calculationVerified: true,
    sourceUrl: MYONGJI_SOURCE,
    verifiedAt: "2026-12-17",
    note: natural
      ? "2027 정시 수능 일반전형 명지대 인문캠퍼스(서울) 자연공학계열. 국어25·수학35·영어20·탐구 상위1과목20, 과탐 선택 시 탐구 백분위 반영점수 10% 가산. 영어·한국사 환산 및 학교폭력 호수별 감점 검증 완료. 복수 조치 입력 시 판정 보류."
      : business
        ? "2027 정시 수능 일반전형 명지대 인문캠퍼스(서울) 경영대학. 국어30·수학30·영어20·탐구 상위1과목20. 영어·한국사 환산 및 학교폭력 호수별 감점 검증 완료. 복수 조치 입력 시 판정 보류."
        : "2027 정시 수능 일반전형 명지대 인문캠퍼스(서울) 인문사회계열(경영대학 외). 국어35·수학25·영어20·탐구 상위1과목20. 영어·한국사 환산 및 학교폭력 호수별 감점 검증 완료. 복수 조치 입력 시 판정 보류."
  };
});
if (myongjiAdmissions2027.length !== 6 || myongjiAdmissions2027.reduce((sum,row)=>sum+(row.recruitmentCount ?? 0),0) !== 428) {
  throw new Error("명지대 서울캠퍼스 2027 일반전형 모집단위·인원 검증 실패");
}

export const regularAdmissions2027SeoulExtra: RegularAdmission[] = [
  ...kwangwoonAdmissions2027,
  ...myongjiAdmissions2027,
  ...sangmyungAdmissions2027,
  ...sungshinAdmissions2027,
  ...duksungAdmissions2027,
  ...dongdukAdmissions2027,

];
