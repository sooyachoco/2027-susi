import type { RegularAdmission } from "./types";

// 추계예술대학교 2027 정시 수능위주 일반학생전형
// 공식 정시 모집요강 공지 및 최종 첨부파일: https://enter.chugye.ac.kr/BoardView.do?categorySeq=236&dataSeq=218&idx=1732891403&menuSeq=114
// 모집단위·군·정원은 공식 요강 정원내 모집인원표, 수능 반영비율은 세부전형 안내 기준.
// 실기 중심 모집단위는 별도 실기점수 없이는 엔진의 최종점수로 계산하지 않으므로 여기서는 수능위주 전형만 등록.
const CHUGYE_SOURCE = "https://enter.chugye.ac.kr/BoardView.do?categorySeq=236&dataSeq=218&idx=1732891403&menuSeq=114";
const CHUGYE_ENGLISH = {
  1: 100, 2: 98, 3: 95, 4: 90, 5: 85, 6: 80, 7: 60, 8: 30, 9: 0,
} as const;

const CHUGYE_ROWS = [
  {
    id: "chugye-literary-creation-ga",
    department: "문예창작과",
    group: "가" as const,
    recruitmentCount: 16,
    koreanWeight: 60,
    englishWeight: 40,
    note: "2027 정시 수능위주 일반학생전형 가군 16명. 국어 백분위 60% + 영어 등급환산 40%, 한국사 응시 필수. 학교폭력 조치사항별 감점·결격 확인 전 최종 판정 보류.",
  },
  {
    id: "chugye-content-creation-na",
    department: "콘텐츠창작학부",
    group: "나" as const,
    recruitmentCount: 38,
    koreanWeight: 50,
    englishWeight: 50,
    note: "2027 정시 수능위주 일반학생전형 나군 38명. 국어 백분위 50% + 영어 등급환산 50%, 한국사 응시 필수. 학교폭력 조치사항별 감점·결격 확인 전 최종 판정 보류.",
  },
] as const;

export const chugyeAdmissions2027: RegularAdmission[] = CHUGYE_ROWS.map((row) => ({
  id: row.id,
  universityId: "chugye-seoul",
  universityName: "추계예술대학교",
  region: "서울",
  department: row.department,
  majorGroup: "예체능·예술",
  group: row.group,
  recruitmentCount: row.recruitmentCount,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위" },
  subjectMaximumScores: { korean: 100 },
  koreanWeight: row.koreanWeight,
  mathWeight: 0,
  englishWeight: row.englishWeight,
  inquiryWeight: 0,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  calculationMode: "normalized-standard-sum",
  finalScoreMultiplier: 1000,
  englishGradeTable: CHUGYE_ENGLISH,
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 },
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyNote: "추계예대 2027 정시 학교폭력 조치사항별 모집단위별 감점·결격 기준을 지원자별로 확인해야 함. 조치사항 입력·반영 기능 확인 전 최종 합격판정 보류.",
  calculationVerified: false,
  benchmarkComparable: false,
  sourceUrl: CHUGYE_SOURCE,
  verifiedAt: "2026-12-01",
  note: row.note,
}));
