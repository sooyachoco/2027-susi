import type { RegularAdmission } from "./types";

// 상명대학교 서울캠퍼스 2027 정시 일반전형.
// 공식 2027 정시모집요강(2026-11-04 게시) p.4, p.29-31 원문 대조.
// 고정 행 단위 합계는 수능전형 480명 + 실기전형 애니메이션전공 9명 = 489명. 다만 요약표의 수능전형 총계 489명과 9명 차이가 있어, 국가안보학과 △ 이월 인원 확정 전까지 모집인원 전수 대조는 보류.
// 국가안보학과는 △(수시 미충원 이월 인원)로 확정 인원이 없어 0명 보류 행으로 보존.
// 천안캠퍼스 및 농어촌·특성화고교졸업자·특성화고졸재직자 전형은 서울 일반고 일반정시 후보에서 제외.
const SANGMYUNG_SOURCE = "https://admission.smu.ac.kr/bbs/fileview.php?bbsid=seoul_mojib&file_seq=8635";
const SANGMYUNG_ENGLISH = { 1:100, 2:98, 3:96, 4:94, 5:90, 6:80, 7:60, 8:40, 9:0 } as const;
// 엔진은 한국사 점수에 10을 곱해 최종 총점에 더하므로 10점 만점 표를 1/10 단위로 기록.
const SANGMYUNG_HISTORY = { 1:1, 2:1, 3:1, 4:1, 5:0.98, 6:0.96, 7:0.94, 8:0.92, 9:0.9 } as const;
const SANGMYUNG_VIOLENCE = { 1:0, 2:0, 3:0, 4:0, 5:5, 6:5, 7:5, 8:10, 9:10 } as const;

type SangmyungField = "humanities" | "natural" | "animation";
const SANGMYUNG_ROWS: Array<{
  key: string;
  department: string;
  majorGroup: string;
  recruitmentCount: number;
  field: SangmyungField;
  conditional?: boolean;
}> = [
  { key:"na-free-humanities", department:"자유전공(인문계열)", majorGroup:"자율전공", recruitmentCount:75, field:"humanities" },
  { key:"na-free-engineering", department:"자유전공(이공계열)", majorGroup:"자율전공", recruitmentCount:54, field:"natural" },
  { key:"na-free-arts", department:"자유전공(예체능계열)", majorGroup:"자율전공", recruitmentCount:11, field:"humanities" },

  { key:"na-history-content", department:"인문콘텐츠학부(역사콘텐츠전공)", majorGroup:"인문·사회", recruitmentCount:9, field:"humanities" },
  { key:"na-intellectual-property", department:"인문콘텐츠학부(지적재산권전공)", majorGroup:"인문·사회", recruitmentCount:9, field:"humanities" },
  { key:"na-library-information", department:"인문콘텐츠학부(문헌정보학전공)", majorGroup:"인문·사회", recruitmentCount:8, field:"humanities" },
  { key:"na-korea-japan-culture", department:"인문콘텐츠학부(한일문화콘텐츠전공)", majorGroup:"인문·사회", recruitmentCount:8, field:"humanities" },
  { key:"na-space-environment", department:"공간환경학부", majorGroup:"인문·사회", recruitmentCount:13, field:"humanities" },
  { key:"na-public-administration", department:"행정학부", majorGroup:"인문·사회", recruitmentCount:14, field:"humanities" },
  { key:"na-family-welfare", department:"가족복지학과", majorGroup:"인문·사회", recruitmentCount:8, field:"humanities" },
  { key:"na-economics-finance", department:"경제금융학부", majorGroup:"경영·경제", recruitmentCount:19, field:"humanities" },
  { key:"na-business", department:"경영학부", majorGroup:"경영·경제", recruitmentCount:18, field:"humanities" },
  { key:"na-global-business", department:"글로벌경영학과", majorGroup:"경영·경제", recruitmentCount:19, field:"humanities" },
  { key:"na-national-security-conditional", department:"국가안보학과(수시 미충원 이월 시)", majorGroup:"안보", recruitmentCount:0, field:"humanities", conditional:true },
  { key:"na-korean-education", department:"국어교육과", majorGroup:"사범·교육", recruitmentCount:21, field:"humanities" },
  { key:"na-english-education", department:"영어교육과", majorGroup:"사범·교육", recruitmentCount:16, field:"humanities" },
  { key:"na-education", department:"교육학과", majorGroup:"사범·교육", recruitmentCount:13, field:"humanities" },
  { key:"na-math-education", department:"수학교육과", majorGroup:"사범·교육", recruitmentCount:15, field:"humanities" },

  { key:"na-human-ai", department:"지능·데이터융합학부(휴먼AI공학전공)", majorGroup:"자연·공학", recruitmentCount:35, field:"natural" },
  { key:"na-data-science", department:"지능·데이터융합학부(데이터과학전공)", majorGroup:"자연·공학", recruitmentCount:21, field:"natural" },
  { key:"na-computer-science", department:"지능·데이터융합학부(컴퓨터과학전공)", majorGroup:"자연·공학", recruitmentCount:30, field:"natural" },
  { key:"na-electrical-engineering", department:"SW융합학부(전기공학전공)", majorGroup:"자연·공학", recruitmentCount:10, field:"natural" },
  { key:"na-game", department:"SW융합학부(게임전공)", majorGroup:"자연·공학", recruitmentCount:8, field:"natural" },
  { key:"na-biotechnology", department:"생명과학공학부(생명공학전공)", majorGroup:"자연·공학", recruitmentCount:11, field:"natural" },
  { key:"na-chemical-energy", department:"생명과학공학부(화학에너지공학전공)", majorGroup:"자연·공학", recruitmentCount:11, field:"natural" },
  { key:"na-chemical-materials", department:"생명과학공학부(화공신소재전공)", majorGroup:"자연·공학", recruitmentCount:10, field:"natural" },
  { key:"na-food-nutrition", department:"생명과학공학부(식품영양학전공)", majorGroup:"자연·공학", recruitmentCount:7, field:"natural" },
  { key:"na-clothing", department:"의류학과", majorGroup:"자연·공학", recruitmentCount:7, field:"natural" },

  { key:"na-animation", department:"SW융합학부(애니메이션전공)", majorGroup:"예체능·미술", recruitmentCount:9, field:"animation" },
];

export const sangmyungAdmissions2027: RegularAdmission[] = SANGMYUNG_ROWS.map((row) => {
  const natural = row.field === "natural";
  const animation = row.field === "animation";
  const weights = natural
    ? { koreanWeight:25, mathWeight:35, englishWeight:20, inquiryWeight:20 }
    : animation
      ? { koreanWeight:40, mathWeight:40, englishWeight:40, inquiryWeight:20 }
      : { koreanWeight:35, mathWeight:25, englishWeight:20, inquiryWeight:20 };
  return {
    id: `sangmyung-seoul-${row.key}`,
    universityId: "sangmyung-seoul",
    universityName: "상명대학교",
    region: "서울",
    department: row.department,
    majorGroup: row.majorGroup,
    group: "나",
    recruitmentCount: row.recruitmentCount,
    scoreMetric: "백분위",
    subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
    ...weights,
    inquirySubjects: 1,
    inquiryAggregation: "best",
    calculationMode: "normalized-standard-sum",
    subjectMaximumScores: { korean:100, math:100, inquiry:100 },
    finalScoreMultiplier: animation ? 400 : 1000,
    gradeAdjustmentsAfterFinalMultiplier: true,
    englishGradeTable: SANGMYUNG_ENGLISH,
    englishMaximumScore: 100,
    koreanHistoryRequired: true,
    koreanHistoryGradePoints: SANGMYUNG_HISTORY,
    mathChoiceBonusRequired: natural,
    mathChoiceBonusRate: natural ? { "미적분":0.1, "기하":0.1, "확률과통계":0 } : undefined,
    inquiryTypeBonusRequired: natural,
    inquiryTypeBonusRate: natural ? { "사탐":0, "과탐":0.05, "직탐":0 } : undefined,
    topAreaWeights: animation ? { areas:["korean","math","english"], count:2, weight:40 } : undefined,
    practicalEvaluationRequired: animation,
    practicalEvaluationNote: animation
      ? "수능 40%(400점) + 실기 60%(600점). 수능은 국어·수학·영어 중 상위 2개 각 40%, 탐구 상위 1과목 20%. 실기점수 입력 전 최종 환산·합격판정 보류."
      : undefined,
    schoolViolencePenaltyRequired: true,
    schoolViolencePenaltyByLevel: SANGMYUNG_VIOLENCE,
    schoolViolencePenaltyCap: 10,
    schoolViolenceMultipleActionHandlingRequired: false,
    schoolViolencePenaltyNote: "2027 상명대 서울 정시: 1~4호 감점 없음, 5~7호 각 5점, 8~9호 각 10점. 조치 건수별 누적하되 전형총점 1,000점 기준 최대 10점 감점.",
    calculationVerified: true,
    sourceUrl: SANGMYUNG_SOURCE,
    verifiedAt: "2026-12-15",
    note: row.conditional
      ? "수능전형 나군. 국가안보학과는 공식 모집요강의 △(수시 미충원 이월 인원) 표시로 확정 인원 0명 처리, 이월 공지 확인 전 지원 후보에서 제외."
      : animation
        ? "2027 정시 나군 실기전형. 수능 40% + 실기 60%. 공식 예시의 수능영역 조합을 반영하되 실기점수 미입력으로 최종 계산 보류."
        : natural
          ? "2027 정시 나군 수능전형 자연계열. 국어25·수학35·영어20·탐구 상위1과목20. 미적분·기하 수학 10% 및 과탐 응시 탐구 5% 가산."
          : "2027 정시 나군 수능전형 인문계열 및 자유전공(예체능 포함). 국어35·수학25·영어20·탐구 상위1과목20.",
  };
});

const sangmyungConfirmedRows = sangmyungAdmissions2027.filter((row) => (row.recruitmentCount ?? 0) > 0);
if (sangmyungAdmissions2027.length !== 29 ||
    sangmyungConfirmedRows.length !== 28 ||
    sangmyungConfirmedRows.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0) !== 489 ||
    sangmyungConfirmedRows.filter((row) => row.group === "나").length !== 28) {
  throw new Error("상명대 2027 서울캠퍼스 정시 모집단위·모집인원 검증 실패");
}
