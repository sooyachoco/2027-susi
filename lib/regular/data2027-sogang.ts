import type { RegularAdmission } from "./types";

// 서강대 공식 정시 자료실에서 2027학년도 정시모집요강 PDF 링크를 확인. PDF 직접 다운로드가 차단되어 페이지별 수치 재대조는 보류.
// 공식 원문 PDF: https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf
// 일반 수능전형만 등록한다. 정원외 농어촌·기초생활·장애인·특성화고 전형은 이 프로젝트 범위에서 제외.
// 모집단위/군/인원은 2027 정시모집요강 및 2026-12-18 모집인원 재대조 기사(입학처 요강 원문 기반)로 검증.
// 탐구 변환표는 수능성적 발표 후 별도 공지 예정으로, 공개 전 점수 계산은 보류한다.
const SOGANG_SOURCE = "https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf";
const SOGANG_ENGLISH = { 1:100, 2:99.5, 3:98.5, 4:97, 5:95, 6:92.5, 7:89.5, 8:86, 9:82 } as const;
const SOGANG_HISTORY = { 1:10, 2:10, 3:10, 4:10, 5:9.5, 6:9, 7:8.5, 8:8, 9:7.5 } as const;

const SOGANG_ROWS = [
  { id:"sogang-seoul-inmun", key:"inmun", recruitmentCount:37, department:"인문학부", group:"나" },
  { id:"sogang-seoul-english", key:"english", recruitmentCount:27, department:"영문학부", group:"나" },
  { id:"sogang-seoul-european-culture", key:"european-culture", recruitmentCount:18, department:"유럽문화학과", group:"나" },
  { id:"sogang-seoul-chinese-culture", key:"chinese-culture", recruitmentCount:13, department:"중국문화학과", group:"나" },
  { id:"sogang-seoul-social-science", key:"social-science", recruitmentCount:22, department:"사회과학부", group:"나" },
  { id:"sogang-seoul-economics", key:"economics", recruitmentCount:57, department:"경제학과", group:"나" },
  { id:"sogang-seoul-business", key:"business", recruitmentCount:90, department:"경영학부", group:"나" },
  { id:"sogang-seoul-global-korean", key:"global-korean", recruitmentCount:7, department:"글로벌한국학부", group:"나" },
  { id:"sogang-seoul-geppert-international", key:"geppert-international", recruitmentCount:0, department:"게페르트국제학부", group:"나", conditional:true },
  { id:"sogang-seoul-media-convergence", key:"media-convergence", recruitmentCount:28, department:"지식융합미디어학부", group:"나" },
  { id:"sogang-seoul-mathematics", key:"mathematics", recruitmentCount:17, department:"수학과", group:"나" },
  { id:"sogang-seoul-physics", key:"physics", recruitmentCount:16, department:"물리학과", group:"나" },
  { id:"sogang-seoul-chemistry", key:"chemistry", recruitmentCount:17, department:"화학과", group:"나" },
  { id:"sogang-seoul-life-science", key:"life-science", recruitmentCount:16, department:"생명과학과", group:"나" },
  { id:"sogang-seoul-electronic-engineering", key:"electronic-engineering", recruitmentCount:24, department:"전자공학과", group:"나" },
  { id:"sogang-seoul-chemical-biomolecular-engineering", key:"chemical-biomolecular-engineering", recruitmentCount:33, department:"화공생명공학과", group:"나" },
  { id:"sogang-seoul-mechanical-engineering", key:"mechanical-engineering", recruitmentCount:25, department:"기계공학과", group:"나" },
  { id:"sogang-seoul-semiconductor", key:"semiconductor", recruitmentCount:14, department:"반도체공학과", group:"나" },
  { id:"sogang-seoul-computer-science", key:"computer-science", recruitmentCount:32, department:"컴퓨터공학과", group:"나" },
  { id:"sogang-seoul-artificial-intelligence", key:"artificial-intelligence", recruitmentCount:10, department:"인공지능학과", group:"나" },
  { id:"sogang-seoul-system-semiconductor", key:"system-semiconductor", recruitmentCount:10, department:"시스템반도체공학과", group:"나" },
  { id:"sogang-seoul-free-major-humanities", key:"free-major-humanities", recruitmentCount:49, department:"인문학기반자유전공학부", group:"다" },
  { id:"sogang-seoul-free-major-science", key:"free-major-science", recruitmentCount:25, department:"SCIENCE기반자유전공학부", group:"다" },
  { id:"sogang-seoul-free-major-ai", key:"free-major-ai", recruitmentCount:36, department:"AI기반자유전공학부", group:"다" },
] as const;

export const sogangAdmissions2027: RegularAdmission[] = SOGANG_ROWS
  .filter((row) => !("conditional" in row && row.conditional))
  .map((row) => ({
    id: row.id,
    universityId: "sogang-seoul",
    universityName: "서강대학교",
    region: "서울",
    department: row.department,
    recruitmentCount: row.recruitmentCount,
    majorGroup: "인문·사회·자연·공학",
    group: row.group,
    scoreMetric: "표준점수",
    subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
    koreanWeight: 110,
    mathWeight: 130,
    englishWeight: 0,
    inquiryWeight: 60,
    inquirySubjects: 2,
    inquiryAggregation: "sum",
    calculationMode: "weighted-sum-with-additive-bonuses",
    languageMathMode: "고득점 우선",
    englishGradeTable: SOGANG_ENGLISH,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SOGANG_HISTORY,
    inquiryConversionRequired: true,
    inquiryConversionPending: true,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: { 1:100 },
    schoolViolenceDisqualificationLevels: [2,3,4,5,6,7,8,9],
    schoolViolenceMultipleActionHandlingRequired: true,
    calculationVerified: false,
    sourceUrl: SOGANG_SOURCE,
    verifiedAt: "2026-12-18",
    note: row.key === "system-semiconductor"
      ? "2027 정시 일반 수능전형 나군. 수능 100%, A/B형 중 높은 점수 반영. 탐구 2과목 변환표 미공개로 최종 환산 보류. 정원외 계약학과 모집단위이며 일반 정시 데이터 범위에 포함."
      : "2027 정시 일반 수능전형. 수능 100%, 국어·수학 표준점수와 탐구 2과목 변환표준점수로 A형(국1.1·수1.3·탐0.6) 및 B형(국1.3·수1.1·탐0.6)을 각각 산출해 높은 점수 반영. 영어·한국사는 등급별 가산점. 탐구 변환표 미공개로 최종 환산 보류.",
  }));
