export type AdmissionGroup = "가" | "나" | "다";
export type ScoreMetric = "백분위" | "표준점수" | "등급";
export type GradeConversionTable = Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
export type RegularTier = "상향" | "소신" | "적정" | "안정" | "판정 보류";
export type InquirySubject = "생활과 윤리" | "윤리와 사상" | "한국지리" | "세계지리" | "동아시아사" | "세계사" | "경제" | "정치와 법" | "사회·문화" | "물리학Ⅰ" | "화학Ⅰ" | "생명과학Ⅰ" | "지구과학Ⅰ" | "물리학Ⅱ" | "화학Ⅱ" | "생명과학Ⅱ" | "지구과학Ⅱ" | "성공적인 직업생활" | "농업 기초 기술" | "공업 일반" | "상업 경제" | "수산·해운 산업 기초" | "인간 발달";

export type RegularStudentProfile = {
  desiredMajor: string;
  koreanChoice: "화법과 작문" | "언어와 매체" | "미선택";
  koreanStandard: number | null;
  koreanPercentile: number | null;
  koreanGrade?: number | null;
  mathStandard: number | null;
  mathPercentile: number | null;
  mathGrade?: number | null;
  inquiry1Subject: InquirySubject | null;
  inquiry2Subject: InquirySubject | null;
  inquiry1Standard: number | null;
  inquiry2Standard: number | null;
  inquiry1Percentile: number | null;
  inquiry2Percentile: number | null;
  inquiry1Grade?: number | null;
  inquiry2Grade?: number | null;
  englishGrade: number | null;
  koreanHistoryGrade: number | null;
  mathChoice: "확통" | "미적분" | "기하" | "미선택";
  inquiryType: "사탐" | "과탐" | "혼합" | "미선택";
  inquiry1Type: "사탐" | "과탐" | "직탐" | "미선택";
  inquiry2Type: "사탐" | "과탐" | "직탐" | "미선택";
  inquiry1ScienceLevel: "I" | "II" | "미선택";
  inquiry2ScienceLevel: "I" | "II" | "미선택";
  unexcusedAbsenceDays: number | null;
  /** Weighted average grade after university-specific small-class adjustments, when applicable. */
  studentRecordAverageGrade: number | null;
  schoolViolenceStatus: "미확인" | "해당 없음" | "조치 있음";
  schoolViolenceActionLevels: number[];
  additionalEligibilityStatus: "미확인" | "충족" | "미충족";
  koreaSpecialTrackEligibility: Partial<Record<"korea-seoul-ga-rural" | "korea-seoul-ga-social" | "korea-seoul-ga-special-education" | "korea-seoul-ga-specialized-high-school" | "hanyang-seoul-rural" | "hanyang-seoul-balanced" | "hanyang-seoul-specialized" | "hanyang-seoul-special-education" | "khu-rural" | "khu-beneficiary" | "khu-specialized", "미확인" | "충족" | "미충족">>;
};

export type RegularSubjectMetrics = {
  korean?: ScoreMetric;
  math?: ScoreMetric;
  inquiry?: ScoreMetric;
};

export type RegularAdmission = {
  id: string;
  universityId: string;
  universityName: string;
  region: string;
  department: string;
  majorGroup: string;
  group: AdmissionGroup;
  recruitmentCount?: number;
  /** Legacy fallback only. Prefer subjectMetrics for independently selected subject scales. */
  scoreMetric: ScoreMetric;
  subjectMetrics?: RegularSubjectMetrics;
  /** Official grade-to-score tables for grade-based subject metrics. */
  subjectGradeTables?: { korean?: GradeConversionTable; math?: GradeConversionTable; inquiry?: GradeConversionTable };
  /** Published maximum standard/conversion score for each domain; never substitute prior-year maxima. */
  subjectMaximumScores?: { korean?: number; math?: number; inquiry?: number };
  /** Cap normalized subject values at their configured maximum when the official formula specifies a ceiling. */
  capSubjectScoresAtMaximum?: boolean;
  koreanWeight: number;
  mathWeight: number;
  englishWeight: number;
  inquiryWeight: number;
  inquirySubjects: 1 | 2;
  inquiryAggregation?: "mean" | "sum" | "best" | "weighted-high-low" | "weighted-70-30";
  calculationMode?: "weighted-average" | "weighted-sum-with-additive-bonuses" | "normalized-standard-sum";
  subjectScoreMultiplier?: number;
  finalScoreMultiplier?: number;
  /** Maximum final converted score after all bonuses and deductions. */
  finalScoreCap?: number;
  /** Fixed base points added after the normalized weighted component. */
  fixedBaseScore?: number;
  /** Some universities subtract English/history deductions after scaling the raw CSAT subtotal. */
  gradeAdjustmentsAfterFinalMultiplier?: boolean;
  /** Round each weighted subject contribution separately before summing, when the official formula requires it. */
  subjectContributionRoundingDecimals?: number;
  cohortNormalizationRequired?: boolean;
  curriculumEvaluationRequired?: boolean;
  scienceCombinationAdjustmentRequired?: boolean;
  scienceCombinationBonusPoints?: Partial<Record<"I+I" | "I+II" | "II+II", number>>;
  /** Exact official conversion table: percentile (0-100) -> converted inquiry score. */
  inquiryConversionTable?: Record<string, number>;
  /** Official percentile conversion tables split by inquiry response type. */
  inquiryConversionTablesByType?: Partial<Record<"사탐" | "과탐" | "직탐", Record<string, number>>>;
  /** Per-inquiry-type maxima for formulas that normalize each converted subject against its own official table maximum. */
  inquiryConversionMaximaByType?: Partial<Record<"사탐" | "과탐" | "직탐", number>>;
  /** Official source for the separately published inquiry conversion table. */
  inquiryConversionSourceUrl?: string;
  /** Official university-provided score-calculation program, if published separately. */
  scoreCalculatorSourceUrl?: string;
  inquiryConversionRequired?: boolean;
  /** Official table is scheduled for release after CSAT results; not an input-data defect yet. */
  inquiryConversionPending?: boolean;
  /** Official English grade conversion is announced separately after CSAT results. */
  englishConversionPending?: boolean;
  /** English grade points are added outside the weighted subject shares, then scaled with the final CSAT subtotal. */
  englishBonusRequired?: boolean;
  koreanHistoryRequired?: boolean;
  mathChoiceBonusRequired?: boolean;
  inquiryTypeBonusRequired?: boolean;
  /** Science inquiry bonus rate depends on whether one or both selected subjects are science. */
  scienceInquiryBonusRatesByCount?: { oneScience: number; twoScience: number };
  mathChoiceBonusPoints?: Partial<Record<"미적분" | "기하" | "확률과통계", number>>;
  /** Multiplicative bonus applied to the math standard score before weighting. */
  mathChoiceBonusRate?: Partial<Record<"미적분" | "기하" | "확률과통계", number>>;
  inquiryTypeBonusPoints?: Partial<Record<"사탐" | "과탐" | "혼합", number>>;
  /** Multiplicative bonus rate applied to each converted inquiry subject, e.g. 0.05 for 5%. */
  inquiryTypeBonusRate?: Partial<Record<"사탐" | "과탐" | "직탐", number>>;
  /** Additive bonus calculated from each selected inquiry subject percentile, not its converted score. */
  inquiryPercentileBonusRate?: Partial<Record<"사탐" | "과탐" | "직탐", number>>;
  /** Apply inquiry type bonus only when both subjects match this type. */
  inquiryBonusRequiresSameType?: "사탐" | "과탐";
  /** Allowed pairs of inquiry subject types for university-specific eligibility rules. */
  requiredInquiryTypeCombinations?: Array<readonly ["사탐" | "과탐", "사탐" | "과탐"]>;
  /** Flat additive points applied to each inquiry subject before aggregation. */
  inquiryTypeBonusPerSubject?: Partial<Record<"사탐" | "과탐" | "직탐", number>>;
  /** Adds a percentage of the inquiry area weighted pre-scale points as a post-scale bonus. */
  inquiryWeightedAreaBonusRate?: number;
  /** Attendance score added after the weighted CSAT score; sorted by maxDays ascending. */
  attendanceScoreByAbsenceDays?: Array<{ maxDays: number; score: number }>;
  /** Maximum value of the official English conversion table; defaults to 100. */
  englishMaximumScore?: number;
  /** Official grade-to-score table, on the same 0-100 subject-score scale as the weighted calculation. */
  englishGradeTable?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
  /** Official Korean-history additive points on the final 100-point pre-scale. */
  koreanHistoryGradePoints?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
  /** Korean-history grade points for the alternate official formula when a department selects the higher humanities/natural score. */
  alternateKoreanHistoryGradePoints?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
  /** Inquiry type bonus rates for an alternate formula (e.g. humanities formula excludes a science bonus). */
  alternateInquiryTypeBonusRate?: Partial<Record<"사탐" | "과탐" | "직탐", number>>;
  languageMathMode?: "고득점 우선";
  /** Select exactly one higher normalized score from Korean and Math, then apply their combined weight. */
  languageMathBestSubjectOnly?: boolean;
  /** Additive proportional bonus applied to the normalized Math score before Korean/Math selection. */
  mathScoreBonusRate?: number;
  englishInquiryMode?: "고득점 우선";
  mathInquiryMode?: "고득점 우선";
  alternateWeighting?: { koreanWeight: number; mathWeight: number; englishWeight: number; inquiryWeight: number };
  rankedAreaWeights?: number[];
  /** Keep one designated area at a fixed weight, then rank the remaining areas into descending weights. */
  fixedAreaRankedWeights?: {
    fixedAreas: ReadonlyArray<{ area: "korean" | "math" | "english" | "inquiry"; weight: number }>;
    rankedAreas: ReadonlyArray<"korean" | "math" | "english" | "inquiry">;
    rankedWeights: ReadonlyArray<number>;
  };
  /** Areas that must remain in the ranked subset, e.g. math when the top 3 include mandatory math. */
  rankedAreaRequired?: Array<"korean" | "math" | "english" | "inquiry">;
  topAreaWeights?: { areas: Array<"korean" | "math" | "english" | "inquiry">; count: number; weight: number; fixedAreas?: Array<{ area: "korean" | "math" | "english" | "inquiry"; weight: number }> };
  /** Requires an applicant-specific school-violence penalty/disqualification input. */
  schoolViolencePenaltyRequired?: boolean;
  schoolViolencePenaltyByLevel?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
  /** Per-action deduction as a fraction of the admission's maximum total (e.g. 0.01 = 1%). */
  schoolViolencePenaltyRateByLevel?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number>>;
  /** Optional fixed maximum-score base when the guide defines a fixed total; otherwise apply the rate to the applicant's computed total. */
  schoolViolencePenaltyBaseScore?: number;
  /** Maximum cumulative school-violence deduction when the university specifies a per-track cap. */
  schoolViolencePenaltyCap?: number;
  schoolViolenceDisqualificationLevels?: number[];
  schoolViolenceUseMostSevereOnly?: boolean;
  schoolViolenceMultipleActionHandlingRequired?: boolean;
  /** Requires manual committee review where the university reserves discretionary action beyond numeric deductions. */
  schoolViolenceCommitteeReviewRequired?: boolean;
  /** University-specific school-violence penalty/disqualification rule shown when applicant input is unavailable. */
  schoolViolencePenaltyNote?: string;
  /** Requires the practical-exam score; CSAT-only subtotal is not the final admission score. */
  practicalEvaluationRequired?: boolean;
  /** Requires a separately scored interview; a CSAT-only subtotal is not a final admission score. */
  interviewEvaluationRequired?: boolean;
  /** Exact missing interview-score message. */
  interviewEvaluationNote?: string;
  /** Accurate missing-score message for practical components with university-specific weights. */
  practicalEvaluationNote?: string;
  /** Explicitly false for non-general/special-track rows that must never enter the general-high-school regular pool. */
  generalRegularAdmission?: boolean;
  /** Requires a separate pass/fail eligibility check that is not a CSAT score component. */
  additionalEligibilityRequired?: boolean;
  /** Exact university-specific eligibility requirement shown when the check is not recorded. */
  additionalEligibilityNote?: string;
  inquiryTopSubjectBonusRate?: number;
  inquiryTopSubjectBonusType?: "사탐" | "과탐" | "직탐";
  studentRecordWeight?: number;
  /** Uses studentRecordAverageGrade to compute an official grade-based score before weighting. */
  studentRecordScoreRequired?: boolean;
  /** Requires university-specific student-record calculation that is not represented by the profile fields. */
  studentRecordEvaluationRequired?: boolean;
  studentRecordEvaluationNote?: string;
  studentRecordScoreMax?: number;
  expectedCutline?: number;
  expectedCutline95?: number;
  expectedCutline70?: number;
  benchmarkYear?: number;
  benchmarkCutline70?: number;
  benchmarkCutline95?: number;
  benchmarkTotalScore?: number;
  /** Which score component the official prior-year cutoff represents. Base score excludes additive grade/eligibility points. */
  benchmarkScoreComponent?: "baseScore" | "totalScore";
  /** Official source page for the prior-year result table used as a comparable benchmark. */
  benchmarkSourceUrl?: string;
  /** True only when benchmark and current calculation use the same official scoring scale. */
  benchmarkComparable?: boolean;
  /** True only after every subject conversion and bonus has been checked against the 2027 guide. */
  calculationVerified?: boolean;
  benchmarkDepartment?: string;
  note?: string;
  sourceUrl: string;
  verifiedAt: string;
};

export type RegularRecommendation = {
  admissionId: string;
  universityName: string;
  department: string;
  group: AdmissionGroup;
  score: number;
  recruitmentCount?: number;
  tier: RegularTier;
  reason: string;
  /** University subject-conversion formula is verified; final applicant-specific inputs may still be pending. */
  formulaVerified: boolean;
  calculationVerified: boolean;
  hasComparableBenchmark: boolean;
  benchmarkGap: number | null;
  benchmarkYear?: number;
  benchmarkCutline70?: number;
  benchmarkSourceUrl?: string;
  benchmarkDepartment?: string;
  missingRules: string[];
  appliedComponents: string[];
};

export const DEFAULT_REGULAR_PROFILE: RegularStudentProfile = {
  desiredMajor: "",
  koreanChoice: "미선택",
  koreanStandard: null,
  koreanPercentile: null,
  koreanGrade: null,
  mathStandard: null,
  mathPercentile: null,
  mathGrade: null,
  inquiry1Subject: null,
  inquiry2Subject: null,
  inquiry1Standard: null,
  inquiry2Standard: null,
  inquiry1Percentile: null,
  inquiry2Percentile: null,
  inquiry1Grade: null,
  inquiry2Grade: null,
  englishGrade: null,
  koreanHistoryGrade: null,
  mathChoice: "미선택",
  inquiryType: "미선택",
  inquiry1Type: "미선택",
  inquiry2Type: "미선택",
  inquiry1ScienceLevel: "미선택",
  inquiry2ScienceLevel: "미선택",
  unexcusedAbsenceDays: null,
  studentRecordAverageGrade: null,
  schoolViolenceStatus: "미확인",
  schoolViolenceActionLevels: [],
  additionalEligibilityStatus: "미확인",
  koreaSpecialTrackEligibility: { "korea-seoul-ga-rural": "미확인", "korea-seoul-ga-social": "미확인", "korea-seoul-ga-special-education": "미확인", "korea-seoul-ga-specialized-high-school": "미확인", "hanyang-seoul-rural": "미확인", "hanyang-seoul-balanced": "미확인", "hanyang-seoul-specialized": "미확인", "hanyang-seoul-special-education": "미확인", "khu-rural": "미확인", "khu-beneficiary": "미확인", "khu-specialized": "미확인" },
};


/** 대학 단위의 정시 특별전형 모집 규칙. 모집단위별 확정 인원과 총 상한을 구분한다. */
export type RegularTrackPolicy = {
  id: string;
  universityId: string;
  universityName: string;
  region: string;
  group: AdmissionGroup;
  trackName: string;
  /** Shared applicant qualification key across admission groups for one university track. */
  applicantEligibilityKey?: string;
  totalRecruitmentCap: number;
  departmentRecruitmentRule: string;
  departmentRecruitmentCap?: number;
  departmentRecruitmentRate?: number;
  departmentRecruitmentMinimum?: number;
  departmentRecruitmentRounding?: "floor";
  byMajorGroupCaps: Partial<Record<"인문" | "자연" | "상경" | "의학" | "체능" | "예능", number>>;
  eligibilityMark: string;
  eligibilityMustBeConfirmedPerDepartment: boolean;
  /** Exact 2027 prospectus-marked department IDs for this special track; not a per-department confirmed quota. */
  eligibleDepartmentIds?: string[];
  /** Applicant qualification rules, separate from department-level ◉ eligibility. */
  eligibilityCriteria?: string[];
  requiredEvidence?: string[];
  explicitDepartmentCounts?: Array<{ department: string; count: number }>;
  sourceUrl: string;
  verifiedAt: string;
  note: string;
};
