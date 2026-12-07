import type { RegularAdmission } from "./types";

// 서울교육대학교 2027 정시 최종 모집요강 p.2, p.4, p.13~15, p.16 공식 원문 대조 (2026-12-08).
// 일반전형 초등교육과 108명, 나군. 국어·수학·탐구 각 266.7점, 1단계 수능 800점(1.5배수)+2단계 면접 200점.
// 각 영역 표준점수 160점을 상한으로 환산하며 초과 시 해당 영역 최고배점 266.7점을 부여한다. 영어 3등급·한국사 4등급 이내 최저.
// 학교폭력 조치 1~9호는 모두 1단계 부적격. 면접·최저 충족 여부 입력 전 최종 합격판정은 보류.
const SNUE_SOURCE = "https://admission.snue.ac.kr/pdfjs-2.12.313-dist/web/viewer.html?file=2027%ED%95%99%EB%85%84%EB%8F%84_%EC%84%9C%EC%9A%B8%EA%B5%90%EC%9C%A1%EB%8C%80%ED%95%99%EA%B5%90_%EC%A0%95%EC%8B%9C%EB%AA%A8%EC%A7%91_%EC%8B%A0%EC%9E%85%EC%83%9D_%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf";

export const snueAdmissions2027: RegularAdmission[] = [
  {
    id: "snue-seoul-na-elementary-education",
    universityId: "snue-seoul",
    universityName: "서울교육대학교",
    region: "서울",
    department: "초등교육과",
    majorGroup: "사범·교육",
    group: "나",
    recruitmentCount: 108,
    scoreMetric: "표준점수",
    subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "표준점수" },
    koreanWeight: 33.3375,
    mathWeight: 33.3375,
    englishWeight: 0,
    inquiryWeight: 33.3375,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean: 160, math: 160, inquiry: 160 },
    capSubjectScoresAtMaximum: true,
    finalScoreMultiplier: 800,
    calculationVerified: true,
    schoolViolencePenaltyRequired: true,
    schoolViolenceDisqualificationLevels: [1,2,3,4,5,6,7,8,9],
    schoolViolencePenaltyNote: "2027 정시 일반전형: 학교폭력 조치 제1호~제9호 모두 1단계 평가 시 부적격 처리.",
    benchmarkComparable: false,
    additionalEligibilityRequired: true,
    additionalEligibilityNote: "수능최저학력기준 확인 필요: 영어 3등급 이내 및 한국사 4등급 이내",
    interviewEvaluationRequired: true,
    interviewEvaluationNote: "2단계 면접평가 200점 입력 필요. 최종 전형은 1단계 수능 800점과 면접 200점 합산이며 면접 결시 시 불합격",
    note: "2027 정시 나군 일반전형 초등교육과 108명. 1단계 수능 800점으로 1.5배수 선발, 2단계에서 수능 800점+면접 200점 합산. 국어·수학·탐구(사회/과학 2과목) 표준점수를 각 266.7점 배점으로 반영하고 영역별 표준점수 160점 초과 시 266.7점으로 상한 처리(영어·한국사는 점수 가산이 아닌 최저학력기준). 탐구는 2과목 표준점수 합산. 면접 점수와 최저학력기준을 입력하기 전 최종 합격판정 보류.",
    sourceUrl: SNUE_SOURCE,
    verifiedAt: "2026-12-08",
  },
];

const snueGeneral = snueAdmissions2027[0];

if (
  snueAdmissions2027.length !== 1 ||
  snueAdmissions2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 108 ||
  snueAdmissions2027.some((row) => row.group !== "나" || row.universityId !== "snue-seoul") ||
  snueGeneral?.department !== "초등교육과" ||
  snueGeneral?.koreanWeight !== 33.3375 ||
  snueGeneral?.mathWeight !== 33.3375 ||
  snueGeneral?.inquiryWeight !== 33.3375 ||
  snueGeneral?.englishWeight !== 0 ||
  snueGeneral?.subjectMaximumScores?.korean !== 160 ||
  snueGeneral?.subjectMaximumScores?.math !== 160 ||
  snueGeneral?.subjectMaximumScores?.inquiry !== 160 ||
  snueGeneral?.capSubjectScoresAtMaximum !== true ||
  snueGeneral?.calculationVerified !== true ||
  snueGeneral?.additionalEligibilityRequired !== true ||
  snueGeneral?.interviewEvaluationRequired !== true ||
  snueGeneral?.schoolViolenceDisqualificationLevels?.join(",") !== "1,2,3,4,5,6,7,8,9"
) {
  throw new Error("서울교육대학교 2027 정시 일반전형 모집·반영기준 검증 실패");
}
