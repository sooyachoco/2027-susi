import type { GradeConversionTable, InquirySubject, RegularAdmission, ScoreMetric } from "./types";

export type RegularStudentScore = {
  korean: number;
  koreanChoice?: "화법과 작문" | "언어와 매체";
  koreanPercentile?: number;
  koreanGrade?: number;
  math: number;
  mathPercentile?: number;
  mathGrade?: number;
  englishGrade: number;
  inquiry1: number;
  inquiry1Subject?: InquirySubject;
  inquiry1Type?: "사탐" | "과탐" | "직탐";
  inquiry1Percentile?: number;
  inquiry2: number;
  inquiry2Subject?: InquirySubject;
  inquiry2Type?: "사탐" | "과탐" | "직탐";
  inquiry2Percentile?: number;
  inquiry1Grade?: number;
  inquiry2Grade?: number;
  koreanHistoryGrade?: number;
  mathType?: "미적분" | "기하" | "확률과통계";
  inquiryType?: "사탐" | "과탐" | "혼합";
  inquiry1ScienceLevel?: "I" | "II";
  inquiry2ScienceLevel?: "I" | "II";
  unexcusedAbsenceDays?: number;
  studentRecordAverageGrade?: number;
  schoolViolenceStatus?: "미확인" | "해당 없음" | "조치 있음";
  schoolViolenceActionLevels?: number[];
  additionalEligibilityStatus?: "미확인" | "충족" | "미충족";
};

export type RegularCalculation = {
  admissionId: string;
  baseScore: number;
  bonus: number;
  totalScore: number;
  metric: ScoreMetric;
  /** Subject conversion and bonus rules are checked, even if applicant-specific inputs remain missing. */
  formulaVerified: boolean;
  calculationVerified: boolean;
  disqualified: boolean;
  missingRules: string[];
  appliedComponents: string[];
};

const MAX_GRADE = 9;

// 2027학년도 수능 실제 표준점수 최고점. 탐구는 과목별 최고점 차이를 개별 반영한다.
const KOREAN_2027_MAXIMUM = { "화법과 작문": 139, "언어와 매체": 139 } as const;
const MATH_2027_MAXIMUM = { "확률과 통계": 139, "미적분": 139, "기하": 139 } as const;
// KICE 2027 채점결과의 과목별 최고점이 확인된 사탐 9·과탐 8과목만 등록.
// 직업탐구 6과목은 확인 가능한 공식 최고점 자료가 없어 값 추정 금지.
const INQUIRY_2027_MAXIMUM: Partial<Record<InquirySubject, number>> = {
  "생활과 윤리":65, "윤리와 사상":67, "한국지리":67, "세계지리":67, "동아시아사":69, "세계사":72, "경제":68, "정치와 법":77, "사회·문화":67,
  "물리학Ⅰ":69, "화학Ⅰ":70, "생명과학Ⅰ":70, "지구과학Ⅰ":69, "물리학Ⅱ":70, "화학Ⅱ":75, "생명과학Ⅱ":68, "지구과학Ⅱ":67,
};

function validGrade(value: number | undefined): value is number {
  return Number.isInteger(value) && value! >= 1 && value! <= MAX_GRADE;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function koreaStudentRecordGradePoints(averageGrade: number): number | undefined {
  if (!Number.isFinite(averageGrade) || averageGrade < 1 || averageGrade > 9) return undefined;
  const gradePoints = [100, 98, 94, 86, 70, 55, 40, 20, 0];
  if (averageGrade >= 9) return 0;
  const lowerGrade = Math.floor(averageGrade);
  const lowerPoints = gradePoints[lowerGrade - 1];
  const upperPoints = gradePoints[lowerGrade];
  return (lowerPoints - upperPoints) * (lowerGrade + 1 - averageGrade) + upperPoints;
}

function metricValue(
  standard: number,
  percentile: number | undefined,
  metric: ScoreMetric,
  maxStandard: number,
  grade?: number,
  gradeTable?: GradeConversionTable,
): number {
  const value = metric === "백분위"
    ? percentile
    : metric === "등급"
      ? gradePoints(gradeTable, grade)
      : standard;
  if (value == null || !Number.isFinite(value)) return 0;
  return metric === "백분위" || metric === "등급"
    ? clamp(value, 0, 100)
    : clamp(value, 0, maxStandard);
}

function inquiryValue(
  admission: RegularAdmission,
  standard: number,
  percentile: number | undefined,
  grade?: number,
  inquiryType?: "사탐" | "과탐" | "직탐",
): number | undefined {
  if (admission.inquiryConversionRequired && !admission.inquiryConversionTable && !admission.inquiryConversionTablesByType) {
    return undefined;
  }

  const conversionTable = admission.inquiryConversionTablesByType
    ? (inquiryType ? admission.inquiryConversionTablesByType[inquiryType] : undefined)
    : admission.inquiryConversionTable;
  if (admission.inquiryConversionTablesByType && !conversionTable) return undefined;
  if (conversionTable) {
    if (percentile == null) return undefined;
    const key = String(percentile);
    if (!Object.prototype.hasOwnProperty.call(conversionTable, key)) return undefined;
    const converted = conversionTable[key];
    return typeof converted === "number" && Number.isFinite(converted)
      ? converted
      : undefined;
  }

  const metric = admission.subjectMetrics?.inquiry ?? admission.scoreMetric;
  if (metric === "등급") return gradePoints(admission.subjectGradeTables?.inquiry, grade);
  return metricValue(standard, percentile, metric, 100);
}

function gradePoints(
  table: GradeConversionTable | RegularAdmission["englishGradeTable"] | RegularAdmission["koreanHistoryGradePoints"],
  grade: number | undefined,
): number | undefined {
  if (!validGrade(grade) || !table) return undefined;
  const value = table[grade as keyof typeof table];
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/**
 * Supports both normalized weighted-average rules and official weighted-sum
 * formulas with additive grade bonuses. Missing official conversion data is
 * never replaced with an invented common table.
 */
export function calculateRegularAdmission(
  admission: RegularAdmission,
  score: RegularStudentScore,
): RegularCalculation {
  const missingRules: string[] = [];
  const appliedComponents: string[] = [];
  let disqualified = false;

  const koreanMetric = admission.subjectMetrics?.korean ?? admission.scoreMetric;
  const mathMetric = admission.subjectMetrics?.math ?? admission.scoreMetric;
  const korean = metricValue(score.korean, score.koreanPercentile, koreanMetric, 200, score.koreanGrade, admission.subjectGradeTables?.korean);
  let math = metricValue(score.math, score.mathPercentile, mathMetric, 200, score.mathGrade, admission.subjectGradeTables?.math);

  const hasSubjectInput = (
    metric: ScoreMetric,
    standard: number,
    percentile: number | undefined,
    grade: number | undefined,
    table: GradeConversionTable | undefined,
  ) => metric === "백분위"
    ? typeof percentile === "number" && Number.isFinite(percentile)
    : metric === "등급"
      ? gradePoints(table, grade) != null
      : typeof standard === "number" && Number.isFinite(standard);

  if (!hasSubjectInput(koreanMetric, score.korean, score.koreanPercentile, score.koreanGrade, admission.subjectGradeTables?.korean)) {
    missingRules.push("국어 성적 입력 또는 대학별 국어 환산값 확인 필요");
  }
  if (admission.mathWeight > 0 && !hasSubjectInput(mathMetric, score.math, score.mathPercentile, score.mathGrade, admission.subjectGradeTables?.math)) {
    missingRules.push("수학 성적 입력 또는 대학별 수학 환산값 확인 필요");
  }
  if (koreanMetric === "등급" && gradePoints(admission.subjectGradeTables?.korean, score.koreanGrade) == null) {
    missingRules.push("국어 등급 입력 또는 대학별 국어 등급 환산표 미등록");
  }
  if (admission.mathWeight > 0 && mathMetric === "등급" && gradePoints(admission.subjectGradeTables?.math, score.mathGrade) == null) {
    missingRules.push("수학 등급 입력 또는 대학별 수학 등급 환산표 미등록");
  }
  if (admission.mathWeight > 0 && admission.mathChoiceBonusRequired) {
    const rate = score.mathType ? admission.mathChoiceBonusRate?.[score.mathType] : undefined;
    if (typeof rate !== "number") missingRules.push("수학 선택과목 가산율 규칙 미입력");
    else { math *= 1 + rate; appliedComponents.push("수학 선택과목 가산율"); }
  } else if (admission.mathWeight > 0 && score.mathType && admission.mathChoiceBonusRate) {
    const rate = admission.mathChoiceBonusRate[score.mathType];
    if (typeof rate === "number") { math *= 1 + rate; appliedComponents.push("수학 선택과목 가산율"); }
  }

  const fallbackInquiryType = score.inquiryType && score.inquiryType !== "혼합"
    ? score.inquiryType
    : undefined;
  const inquiryType1 = score.inquiry1Type ?? fallbackInquiryType;
  const inquiryType2 = score.inquiry2Type ?? fallbackInquiryType;
  if (admission.requiredInquiryTypeCombinations?.length) {
    if (!inquiryType1 || !inquiryType2) {
      missingRules.push("대학 지정 탐구 과목 조합 확인을 위해 두 과목의 사탐·과탐 유형 입력 필요");
    } else {
      const allowed = admission.requiredInquiryTypeCombinations.some(([first, second]) =>
        (inquiryType1 === first && inquiryType2 === second) ||
        (inquiryType1 === second && inquiryType2 === first)
      );
      if (!allowed) {
        disqualified = true;
        missingRules.push("지원 불가: 대학이 지정한 탐구 과목 조합을 충족하지 않음");
      }
    }
  }
  let inquiry1 = inquiryValue(admission, score.inquiry1, score.inquiry1Percentile, score.inquiry1Grade, inquiryType1);
  let inquiry2 = admission.inquirySubjects === 2 || admission.inquiryAggregation === "best"
    ? inquiryValue(admission, score.inquiry2, score.inquiry2Percentile, score.inquiry2Grade, inquiryType2)
    : undefined;

  const inquiryIsUsed = admission.inquiryWeight > 0 || Boolean(admission.topAreaWeights?.areas.includes("inquiry")) || Boolean(admission.topAreaWeights?.fixedAreas?.some((item) => item.area === "inquiry")) ||
    Boolean(admission.rankedAreaWeights?.length) || Boolean(admission.fixedAreaRankedWeights?.rankedAreas.includes("inquiry")) ||
    Boolean(admission.fixedAreaRankedWeights?.fixedAreas.some((item) => item.area === "inquiry"));
  if (inquiryIsUsed) {
    const inquiryMetric = admission.subjectMetrics?.inquiry ?? admission.scoreMetric;
    const hasInquiryInput = (
      standard: number,
      percentile: number | undefined,
      grade: number | undefined,
    ) => admission.inquiryConversionRequired || admission.inquiryConversionTable || admission.inquiryConversionTablesByType
      ? typeof percentile === "number" && Number.isFinite(percentile)
      : inquiryMetric === "백분위"
        ? typeof percentile === "number" && Number.isFinite(percentile)
        : inquiryMetric === "등급"
          ? gradePoints(admission.subjectGradeTables?.inquiry, grade) != null
          : typeof standard === "number" && Number.isFinite(standard);
    const hasInquiry1 = hasInquiryInput(score.inquiry1, score.inquiry1Percentile, score.inquiry1Grade);
    const hasInquiry2 = hasInquiryInput(score.inquiry2, score.inquiry2Percentile, score.inquiry2Grade);
    if (admission.inquirySubjects === 1 && admission.inquiryAggregation === "best") {
      if (!hasInquiry1 && !hasInquiry2) {
        missingRules.push("탐구 상위 1과목 성적 입력 또는 대학별 환산값 확인 필요");
      }
    } else {
      if (!hasInquiry1) missingRules.push("탐구 1과목 성적 입력 또는 대학별 환산값 확인 필요");
      if (admission.inquirySubjects === 2 && !hasInquiry2) {
        missingRules.push("탐구 2과목 성적 입력 또는 대학별 환산값 확인 필요");
      }
    }
  }

  const inquiry1BeforeTypeBonus = inquiry1;
  const inquiry2BeforeTypeBonus = inquiry2;
  let inquiryPercentileBonus = 0;

  if (admission.inquiryTypeBonusRequired) {
    const type1 = inquiryType1;
    const type2 = inquiryType2;
    const sameTypeRequired = admission.inquiryBonusRequiresSameType;
    const sameTypeKnown = !sameTypeRequired || Boolean(type1 && type2);
    const sameTypeMatched = !sameTypeRequired || (sameTypeKnown && type1 === sameTypeRequired && type2 === sameTypeRequired);
    if (sameTypeRequired && sameTypeKnown && !sameTypeMatched) {
      missingRules.push(`탐구 영역은 ${sameTypeRequired} 2과목 응시 필수`);
    }

    if (admission.inquiryPercentileBonusRate) {
      const rate1 = type1 ? admission.inquiryPercentileBonusRate[type1] : undefined;
      const rate2 = (admission.inquirySubjects === 2 || admission.inquiryAggregation === "best") && type2
        ? admission.inquiryPercentileBonusRate[type2]
        : undefined;
      const effectiveRate1 = !sameTypeKnown ? undefined : sameTypeMatched ? rate1 : 0;
      const effectiveRate2 = !sameTypeKnown ? undefined : sameTypeMatched ? rate2 : 0;
      const secondSubjectUsed = admission.inquirySubjects === 2 || admission.inquiryAggregation === "best";
      const validRates = typeof effectiveRate1 === "number" &&
        (!secondSubjectUsed || typeof effectiveRate2 === "number");
      const validPercentiles = score.inquiry1Percentile != null &&
        (!secondSubjectUsed || score.inquiry2Percentile != null);
      if (!validRates || !validPercentiles) {
        missingRules.push("탐구 백분위 기준 가산점 산출에 필요한 백분위·선택유형 확인 필요");
        inquiry1 = undefined;
        if (secondSubjectUsed) inquiry2 = undefined;
      } else {
        inquiryPercentileBonus += (score.inquiry1Percentile ?? 0) * effectiveRate1! +
          (secondSubjectUsed ? (score.inquiry2Percentile ?? 0) * (effectiveRate2 ?? 0) : 0);
        appliedComponents.push("탐구 백분위 기준 과목별 가산점");
      }
    } else {
      const flat1 = type1 ? admission.inquiryTypeBonusPerSubject?.[type1] : undefined;
      const flat2 = type2 ? admission.inquiryTypeBonusPerSubject?.[type2] : undefined;
      let rate1 = type1 ? admission.inquiryTypeBonusRate?.[type1] : undefined;
      let rate2 = (admission.inquirySubjects === 2 || admission.inquiryAggregation === "best") && type2
        ? admission.inquiryTypeBonusRate?.[type2]
        : undefined;
      // A fixed per-subject bonus is a complete bonus rule by itself. When no
      // percentage rate is configured, apply a neutral 0% rate instead of
      // treating the inquiry score as uncalculable.
      if (flat1 != null && rate1 == null) rate1 = 0;
      if (flat2 != null && rate2 == null) rate2 = 0;
      if (admission.scienceInquiryBonusRatesByCount) {
        if (!type1 || !type2) {
          rate1 = undefined;
          rate2 = undefined;
        } else {
          const scienceCount = Number(type1 === "과탐") + Number(type2 === "과탐");
          const scienceRate = scienceCount === 2
            ? admission.scienceInquiryBonusRatesByCount.twoScience
            : admission.scienceInquiryBonusRatesByCount.oneScience;
          rate1 = type1 === "과탐" ? scienceRate : 0;
          rate2 = type2 === "과탐" ? scienceRate : 0;
        }
      }
      const effectiveRate1 = !sameTypeKnown ? undefined : sameTypeMatched ? rate1 : 0;
      const effectiveRate2 = !sameTypeKnown ? undefined : sameTypeMatched ? rate2 : 0;
      const valid1 = typeof effectiveRate1 === "number";
      const secondSubjectUsed = admission.inquirySubjects === 2 || admission.inquiryAggregation === "best";
      const valid2 = !secondSubjectUsed || typeof effectiveRate2 === "number";

      if (!valid1 || !valid2) {
        missingRules.push("탐구 과목별 선택유형 또는 가산율 규칙 미입력");
        inquiry1 = undefined;
        if (secondSubjectUsed) inquiry2 = undefined;
      } else {
        if (inquiry1 != null) inquiry1 = inquiry1 * (1 + effectiveRate1!) + (flat1 ?? 0);
        if (inquiry2 != null && effectiveRate2 != null) inquiry2 = inquiry2 * (1 + effectiveRate2) + (flat2 ?? 0);
        appliedComponents.push("탐구 과목별 선택유형 가산율·과목별 고정 가산점");
      }
    }
  }

  const inquiryComplete = admission.inquirySubjects === 1
    ? (inquiry1 != null || (admission.inquiryAggregation === "best" && inquiry2 != null))
    : inquiry1 != null && inquiry2 != null;
  let inquiry: number | undefined;
  if (inquiryComplete) {
    if (admission.inquiryAggregation === "best") {
      inquiry = Math.max(inquiry1 ?? -Infinity, inquiry2 ?? -Infinity);
    } else if (admission.inquirySubjects === 1) {
      inquiry = inquiry1;
    } else if (admission.inquiryAggregation === "sum") {
      inquiry = inquiry1! + inquiry2!;
    } else if (admission.inquiryAggregation === "weighted-70-30") {
      const [higher, lower] = [inquiry1!, inquiry2!].sort((a, b) => b - a);
      inquiry = higher * 0.7 + lower * 0.3;
    } else if (admission.inquiryAggregation === "weighted-high-low") {
      // Official Hanyang 2027 rule: sort after subject-specific bonuses, then weight 1.2 / 0.8.
      const [higher, lower] = [inquiry1!, inquiry2!].sort((a, b) => b - a);
      inquiry = (higher * 1.2 + lower * 0.8) / 2;
    } else {
      inquiry = (inquiry1! + inquiry2!) / 2;
    }
    appliedComponents.push((admission.inquiryConversionTable || admission.inquiryConversionTablesByType) ? "탐구 변환표준점수표" : "탐구 점수");
  } else if (admission.inquiryWeight > 0 && !missingRules.some((rule) => rule.includes("탐구 선택유형"))) {
    missingRules.push(
      admission.inquiryConversionRequired
        ? "탐구 변환표준점수표 미등록 또는 백분위 매칭 실패"
        : (admission.subjectMetrics?.inquiry ?? admission.scoreMetric) === "등급"
          ? "탐구 등급 입력 또는 대학별 탐구 등급 환산표 미등록"
          : "탐구 점수 입력·환산값 확인 필요",
    );
  }

  const languageMathScore = admission.languageMathMode === "고득점 우선"
    ? Math.max(
        korean * admission.koreanWeight + math * admission.mathWeight,
        korean * admission.mathWeight + math * admission.koreanWeight,
      )
    : korean * admission.koreanWeight + math * admission.mathWeight;

  const calculationMode = admission.calculationMode ?? "weighted-average";
  const multiplier = admission.subjectScoreMultiplier ?? 1;
  const finalMultiplier = admission.finalScoreMultiplier ?? 1;

  let baseScore = 0;
  let bonusScore = 0;
  let alternateNormalizedScore: number | undefined;
  let postMultiplierBonus = 0;
  postMultiplierBonus += inquiryPercentileBonus;
  let schoolViolencePenaltyRate = 0;

  if (calculationMode === "normalized-standard-sum") {
    const maxima = admission.subjectMaximumScores;
    const koreanMetricForMax = admission.subjectMetrics?.korean ?? admission.scoreMetric;
    const mathMetricForMax = admission.subjectMetrics?.math ?? admission.scoreMetric;
    const koreanIsUsed = admission.koreanWeight > 0 ||
      Boolean(admission.topAreaWeights?.areas.includes("korean")) ||
      Boolean(admission.topAreaWeights?.fixedAreas?.some((item) => item.area === "korean")) ||
      Boolean(admission.rankedAreaWeights?.length) ||
      Boolean(admission.fixedAreaRankedWeights?.rankedAreas.includes("korean")) ||
      Boolean(admission.fixedAreaRankedWeights?.fixedAreas.some((item) => item.area === "korean")) ||
      (admission.languageMathBestSubjectOnly && admission.mathWeight > 0) ||
      (admission.languageMathMode === "고득점 우선" && admission.mathWeight > 0);
    const mathIsUsed = admission.mathWeight > 0 ||
      Boolean(admission.topAreaWeights?.areas.includes("math")) ||
      Boolean(admission.topAreaWeights?.fixedAreas?.some((item) => item.area === "math")) ||
      Boolean(admission.rankedAreaWeights?.length) ||
      Boolean(admission.fixedAreaRankedWeights?.rankedAreas.includes("math")) ||
      Boolean(admission.fixedAreaRankedWeights?.fixedAreas.some((item) => item.area === "math")) ||
      (admission.languageMathBestSubjectOnly && admission.koreanWeight > 0) ||
      (admission.languageMathMode === "고득점 우선" && admission.koreanWeight > 0);
    const koreanMax = koreanMetricForMax === "백분위" || koreanMetricForMax === "등급" ? 100 : (maxima?.korean ?? (score.koreanChoice ? KOREAN_2027_MAXIMUM[score.koreanChoice] : !koreanIsUsed ? 100 : undefined));
    const mathMax = mathMetricForMax === "백분위" || mathMetricForMax === "등급" ? 100 : (maxima?.math ?? (score.mathType ? MATH_2027_MAXIMUM[score.mathType === "확률과통계" ? "확률과 통계" : score.mathType] : !mathIsUsed ? 100 : undefined));
    const inquiryMetricForMax = admission.subjectMetrics?.inquiry ?? admission.scoreMetric;
    const inquiryUsesRawStandard = !admission.inquiryConversionRequired && !admission.inquiryConversionTable &&
      !admission.inquiryConversionTablesByType && inquiryMetricForMax === "표준점수";
    const inquiryHasTypeSpecificMaxima = Boolean(admission.inquiryConversionTablesByType && admission.inquiryConversionMaximaByType);
    const inquiryMax = inquiryHasTypeSpecificMaxima
      ? undefined
      : admission.inquiryConversionRequired || admission.inquiryConversionTable || admission.inquiryConversionTablesByType
        ? maxima?.inquiry
        : inquiryMetricForMax === "백분위" || inquiryMetricForMax === "등급" ? 100 : maxima?.inquiry;
    const normalizeSubjectScore = (value: number, maximum: number) => {
      const normalizedValue = value / maximum;
      return admission.capSubjectScoresAtMaximum ? Math.min(normalizedValue, 1) : normalizedValue;
    };
    if (koreanIsUsed && koreanMetricForMax === "표준점수" && !(typeof koreanMax === "number" && koreanMax > 0)) missingRules.push("당해 연도 국어 표준점수 최고점 미확보");
    if (mathIsUsed && mathMetricForMax === "표준점수" && !(typeof mathMax === "number" && mathMax > 0)) missingRules.push("당해 연도 수학 표준점수 최고점 미확보");
    if (admission.inquiryWeight > 0 && !inquiryUsesRawStandard && !inquiryHasTypeSpecificMaxima &&
        !(typeof inquiryMax === "number" && inquiryMax > 0)) {
      missingRules.push("당해 연도 탐구 변환표준점수 최고점 미확보");
    }
    let normalized = 0;
    if (typeof koreanMax === "number" && koreanMax > 0) {
      if (admission.languageMathBestSubjectOnly && admission.mathWeight === 0) {
        normalized += normalizeSubjectScore(korean, koreanMax) * admission.koreanWeight / 100;
        appliedComponents.push("국어·수학 중 수학 미반영");
      } else if (admission.languageMathBestSubjectOnly && typeof mathMax === "number" && mathMax > 0) {
        const koreanRatio = normalizeSubjectScore(korean, koreanMax);
        const mathRatio = Math.min(1, normalizeSubjectScore(math, mathMax) * (1 + (admission.mathScoreBonusRate ?? 0)));
        normalized += Math.max(koreanRatio, mathRatio) * (admission.koreanWeight + admission.mathWeight) / 100;
        appliedComponents.push(admission.mathScoreBonusRate
          ? "국어·수학 중 고득점 1개 영역 선택 및 수학 가산"
          : "국어·수학 중 고득점 1개 영역 선택");
      } else if (admission.languageMathMode === "고득점 우선" && typeof mathMax === "number" && mathMax > 0) {
        const a = normalizeSubjectScore(korean, koreanMax) * admission.koreanWeight + normalizeSubjectScore(math, mathMax) * admission.mathWeight;
        const b = normalizeSubjectScore(korean, koreanMax) * admission.mathWeight + normalizeSubjectScore(math, mathMax) * admission.koreanWeight;
        normalized += Math.max(a, b) / 100;
        appliedComponents.push("국어·수학 A/B 고득점 조합 선택");
      } else {
        normalized += normalizeSubjectScore(korean, koreanMax) * admission.koreanWeight / 100;
        if (admission.mathWeight > 0 && typeof mathMax === "number" && mathMax > 0) {
          normalized += normalizeSubjectScore(math, mathMax) * admission.mathWeight / 100;
        }
      }
    }
    let inquiryNormalized: number | undefined;
    if (inquiryHasTypeSpecificMaxima) {
      const maximum1 = inquiryType1 ? admission.inquiryConversionMaximaByType?.[inquiryType1] : undefined;
      const maximum2 = inquiryType2 ? admission.inquiryConversionMaximaByType?.[inquiryType2] : undefined;
      const normalized1 = inquiry1 != null && typeof maximum1 === "number" && maximum1 > 0
        ? normalizeSubjectScore(inquiry1, maximum1) : undefined;
      const normalized2 = inquiry2 != null && typeof maximum2 === "number" && maximum2 > 0
        ? normalizeSubjectScore(inquiry2, maximum2) : undefined;
      if (admission.inquirySubjects === 1 && admission.inquiryAggregation === "best") {
        // One-subject admissions using "best" must normalize each entered subject
        // against its own type's official maximum before selecting the higher one.
        const candidates = [normalized1, normalized2].filter((value): value is number => value != null);
        inquiryNormalized = candidates.length ? Math.max(...candidates) : undefined;
        if (inquiryNormalized == null) {
          missingRules.push("탐구 과목별 변환표준점수 최고점 또는 선택유형 확인 필요");
        } else {
          appliedComponents.push("탐구 상위 1과목 유형별 변환표준점수 최고점 정규화");
        }
      } else if (admission.inquirySubjects === 2 && normalized1 != null && normalized2 != null) {
        // Each subject is normalized against the maximum from its own official table,
        // then the two equally weighted subject ratios are averaged.
        inquiryNormalized = (normalized1 + normalized2) / 2;
        appliedComponents.push("탐구 과목별 변환표준점수 최고점 정규화");
      } else {
        missingRules.push("탐구 과목별 변환표준점수 최고점 또는 선택유형 확인 필요");
      }
    } else if (inquiryUsesRawStandard) {
      const normalizeInquirySubject = (value: number | undefined, subject: InquirySubject | undefined, fallbackMaximum: number | undefined) => {
        if (value == null) return undefined;
        const maximum = fallbackMaximum ?? (subject ? INQUIRY_2027_MAXIMUM[subject] : undefined);
        return typeof maximum === "number" && maximum > 0 ? normalizeSubjectScore(value, maximum) : undefined;
      };
      const normalized1 = normalizeInquirySubject(inquiry1, score.inquiry1Subject, maxima?.inquiry);
      const normalized2 = normalizeInquirySubject(inquiry2, score.inquiry2Subject, maxima?.inquiry);
      if (admission.inquirySubjects === 1 && admission.inquiryAggregation !== "best") {
        inquiryNormalized = normalized1;
      } else if (admission.inquiryAggregation === "best") {
        const candidates = [normalized1, normalized2].filter((value): value is number => value != null);
        inquiryNormalized = candidates.length ? Math.max(...candidates) : undefined;
      } else if (admission.inquiryAggregation === "sum") {
        inquiryNormalized = normalized1 != null && normalized2 != null ? normalized1 + normalized2 : undefined;
      } else {
        inquiryNormalized = normalized1 != null && normalized2 != null ? (normalized1 + normalized2) / 2 : undefined;
      }
      if (inquiry != null && inquiryNormalized == null) {
        missingRules.push("탐구 과목 선택 필요 또는 2027 과목별 표준점수 최고점 확인 필요");
      }
    } else {
      inquiryNormalized = inquiry != null && typeof inquiryMax === "number" && inquiryMax > 0
        ? normalizeSubjectScore(inquiry, inquiryMax)
        : undefined;
    }
    if (admission.inquiryWeight > 0 && inquiryNormalized == null && !missingRules.some((rule) => rule.includes("탐구"))) {
      missingRules.push("탐구 영역 기준점수 미확보");
    }
    let englishNormalized: number | undefined;
    if (admission.englishWeight > 0 || admission.topAreaWeights?.areas.includes("english") || admission.topAreaWeights?.fixedAreas?.some((item) => item.area === "english") ||
      Boolean(admission.rankedAreaWeights?.length) || Boolean(admission.fixedAreaRankedWeights?.rankedAreas.includes("english")) ||
      Boolean(admission.fixedAreaRankedWeights?.fixedAreas.some((item) => item.area === "english")) || admission.englishBonusRequired) {
      const english = gradePoints(admission.englishGradeTable, score.englishGrade);
      if (!validGrade(score.englishGrade)) {
        missingRules.push("영어 등급 입력 필요");
      } else if (english == null) {
        missingRules.push("대학별 영어 등급 환산표 미등록");
      } else {
        englishNormalized = english / (admission.englishMaximumScore ?? 100);
        if (admission.englishBonusRequired) {
          postMultiplierBonus += admission.gradeAdjustmentsAfterFinalMultiplier
            ? english * 10
            : englishNormalized * (admission.englishMaximumScore ?? 100) * finalMultiplier / 100;
          appliedComponents.push("영어 등급별 가산점");
        } else {
          appliedComponents.push("영어 등급 환산");
        }
      }
    }
    let inquiryContributionAdded = false;
    if (admission.mathInquiryMode === "고득점 우선" && inquiryNormalized != null && typeof mathMax === "number" && mathMax > 0) {
      const mathNormalized = normalizeSubjectScore(math, mathMax);
      const a = mathNormalized * admission.mathWeight + inquiryNormalized * admission.inquiryWeight;
      const b = mathNormalized * admission.inquiryWeight + inquiryNormalized * admission.mathWeight;
      normalized = normalized - (mathNormalized * admission.mathWeight / 100) + Math.max(a, b) / 100;
      inquiryContributionAdded = true;
      appliedComponents.push("수학·탐구 고득점 영역 가중치 선택");
    }
    if (admission.englishInquiryMode === "고득점 우선" && englishNormalized != null && inquiryNormalized != null) {
      const a = englishNormalized * admission.englishWeight + inquiryNormalized * admission.inquiryWeight;
      const b = englishNormalized * admission.inquiryWeight + inquiryNormalized * admission.englishWeight;
      normalized += Math.max(a, b) / 100;
      inquiryContributionAdded = true;
      appliedComponents.push("영어·탐구 고득점 영역 가중치 선택");
    } else {
      if (inquiryNormalized != null && !inquiryContributionAdded) normalized += inquiryNormalized * admission.inquiryWeight / 100;
      if (englishNormalized != null) normalized += englishNormalized * admission.englishWeight / 100;
    }
    if (admission.alternateWeighting && typeof koreanMax === "number" && typeof mathMax === "number" && inquiryNormalized != null && englishNormalized != null) {
      let alternateInquiryNormalized: number | undefined = inquiryNormalized;
      if (admission.alternateInquiryTypeBonusRate) {
        const alternateRate1 = inquiryType1 ? admission.alternateInquiryTypeBonusRate[inquiryType1] : undefined;
        const alternateRate2 = inquiryType2 ? admission.alternateInquiryTypeBonusRate[inquiryType2] : undefined;
        const alternateMaximum1 = inquiryType1 ? admission.inquiryConversionMaximaByType?.[inquiryType1] : undefined;
        const alternateMaximum2 = inquiryType2 ? admission.inquiryConversionMaximaByType?.[inquiryType2] : undefined;
        if (inquiry1BeforeTypeBonus == null || inquiry2BeforeTypeBonus == null ||
            typeof alternateRate1 !== "number" || typeof alternateRate2 !== "number" ||
            typeof alternateMaximum1 !== "number" || typeof alternateMaximum2 !== "number") {
          missingRules.push("대체 산식의 탐구 과목별 가산율·최고점 확인 필요");
          alternateInquiryNormalized = undefined;
        } else {
          alternateInquiryNormalized = (
            normalizeSubjectScore(inquiry1BeforeTypeBonus * (1 + alternateRate1), alternateMaximum1) +
            normalizeSubjectScore(inquiry2BeforeTypeBonus * (1 + alternateRate2), alternateMaximum2)
          ) / 2;
        }
      }
      const alternate = normalizeSubjectScore(korean, koreanMax) * admission.alternateWeighting.koreanWeight
        + (normalizeSubjectScore(math, mathMax)) * admission.alternateWeighting.mathWeight
        + englishNormalized * admission.alternateWeighting.englishWeight
        + (alternateInquiryNormalized ?? 0) * admission.alternateWeighting.inquiryWeight;
      alternateNormalizedScore = alternate / 100;
      if (!admission.alternateKoreanHistoryGradePoints) {
        normalized = Math.max(normalized, alternateNormalizedScore);
        appliedComponents.push("A/B 유형 고득점 환산 선택");
      }
    }
    if (admission.fixedAreaRankedWeights) {
      const config = admission.fixedAreaRankedWeights;
      const areaValues = [
        { area: "korean" as const, value: typeof koreanMax === "number" && koreanMax > 0 ? normalizeSubjectScore(korean, koreanMax) : undefined },
        { area: "math" as const, value: typeof mathMax === "number" && mathMax > 0 ? normalizeSubjectScore(math, mathMax) : undefined },
        { area: "english" as const, value: englishNormalized },
        { area: "inquiry" as const, value: inquiryNormalized },
      ];
      const fixed = config.fixedAreas.map((fixedArea) => ({
        ...fixedArea,
        value: areaValues.find((item) => item.area === fixedArea.area)?.value,
      }));
      const ranked = config.rankedAreas.map((area) => areaValues.find((item) => item.area === area));
      const allAreas = [...config.fixedAreas.map((item) => item.area), ...config.rankedAreas];
      const weightsValid = config.fixedAreas.length > 0
        && config.rankedAreas.length === config.rankedWeights.length
        && fixed.reduce((sum, item) => sum + item.weight, 0) + config.rankedWeights.reduce((sum, weight) => sum + weight, 0) === 100
        && new Set(allAreas).size === allAreas.length;
      if (!weightsValid || fixed.some((item) => typeof item.value !== "number") || ranked.some((item) => !item || typeof item.value !== "number")) {
        missingRules.push("고정 영역 및 나머지 영역 성적순 가중치 계산에 필요한 점수·비율 미확보");
      } else {
        const rankedValues = ranked as Array<{ area: "korean" | "math" | "english" | "inquiry"; value: number }>;
        rankedValues.sort((a, b) => b.value - a.value);
        normalized = fixed.reduce((sum, item) => sum + (item.value as number) * item.weight / 100, 0)
          + rankedValues.reduce((sum, item, index) => sum + item.value * config.rankedWeights[index] / 100, 0);
        appliedComponents.push("고정 영역 + 나머지 영역 성적순 가중치 배정");
      }
    }
    if (admission.topAreaWeights) {
      const config = admission.topAreaWeights;
      const fixedAreas = config.fixedAreas ?? [];
      const areaValue = (area: "korean" | "math" | "english" | "inquiry") => {
        const value = area === "korean" ? korean : area === "math" ? math : area === "english" ? englishNormalized : inquiry;
        const max = area === "korean" ? koreanMax : area === "math" ? mathMax : area === "english" ? 1 : inquiryMax;
        return typeof value === "number" && typeof max === "number" && max > 0 ? value / max : undefined;
      };
      const areaScores = config.areas.map((area) => ({ area, value: areaValue(area) }));
      const fixedScores = fixedAreas.map((item) => ({ ...item, value: areaValue(item.area) }));
      const allAreas = [...config.areas, ...fixedAreas.map((item) => item.area)];
      const validConfig = Number.isInteger(config.count) && config.count > 0 && config.count <= config.areas.length
        && typeof config.weight === "number" && config.weight >= 0
        && fixedAreas.every((item) => typeof item.weight === "number" && item.weight >= 0)
        && new Set(allAreas).size === allAreas.length;
      if (!validConfig || areaScores.some((item) => typeof item.value !== "number") || fixedScores.some((item) => typeof item.value !== "number")) {
        missingRules.push("고정 영역 및 상위 영역 반영에 필요한 점수·가중치 확인 필요");
      } else {
        const rankedContribution = areaScores
          .sort((a, b) => (b.value as number) - (a.value as number))
          .slice(0, config.count)
          .reduce((sum, item) => sum + (item.value as number) * config.weight / 100, 0);
        const fixedContribution = fixedScores.reduce((sum, item) => sum + (item.value as number) * item.weight / 100, 0);
        const fixedAreaNames = fixedAreas.map((item) => item.area);
        normalized = fixedContribution + rankedContribution
          + (config.areas.includes("english") || fixedAreaNames.includes("english") ? 0 : (englishNormalized ?? 0) * admission.englishWeight / 100)
          + (config.areas.includes("inquiry") || fixedAreaNames.includes("inquiry") ? 0 : (inquiryNormalized ?? 0) * admission.inquiryWeight / 100);
        appliedComponents.push(fixedAreas.length
          ? `고정 영역 + 지정 영역 상위 ${config.count}개 자동 선택 반영`
          : `지정 영역 상위 ${config.count}개 자동 선택 반영`);
      }
    }
    if (admission.rankedAreaWeights?.length) {
      if (typeof koreanMax === "number" && typeof mathMax === "number" && inquiryNormalized != null && englishNormalized != null) {
        const areaValues = [
          { area: "korean" as const, value: normalizeSubjectScore(korean, koreanMax) },
          { area: "math" as const, value: normalizeSubjectScore(math, mathMax) },
          { area: "english" as const, value: englishNormalized },
          { area: "inquiry" as const, value: inquiryNormalized },
        ];
        const requiredAreas = admission.rankedAreaRequired ?? [];
        const requiredValues = areaValues.filter((item) => requiredAreas.includes(item.area));
        if (requiredValues.length !== requiredAreas.length || requiredAreas.length > admission.rankedAreaWeights.length) {
          missingRules.push("성적순 영역 가중치에 필수 포함 영역을 반영할 수 없음");
        } else {
          const optionalValues = areaValues
            .filter((item) => !requiredAreas.includes(item.area))
            .sort((a, b) => b.value - a.value);
          const selectedValues = [
            ...requiredValues,
            ...optionalValues.slice(0, admission.rankedAreaWeights.length - requiredValues.length),
          ].sort((a, b) => b.value - a.value);
          normalized = admission.rankedAreaWeights.reduce(
            (sum, weight, index) => sum + (selectedValues[index]?.value ?? 0) * weight / 100,
            0,
          );
          appliedComponents.push(requiredAreas.length
            ? "필수 영역 포함 4개 영역 성적순 가중치 배정"
            : "4개 영역 성적순 가중치 배정");
        }
      } else {
        missingRules.push("성적순 영역 가중치 계산에 필요한 4개 영역 점수 미입력");
      }
    }
    if (admission.subjectContributionRoundingDecimals != null) {
      const decimals = admission.subjectContributionRoundingDecimals;
      const factor = 10 ** decimals;
      const simpleWeightedFormula =
        Number.isInteger(decimals) && decimals >= 0 && decimals <= 6 &&
        admission.koreanWeight + admission.mathWeight + admission.englishWeight + admission.inquiryWeight === 100 &&
        !admission.languageMathMode && !admission.mathInquiryMode && !admission.englishInquiryMode &&
        !admission.languageMathBestSubjectOnly && !admission.mathScoreBonusRate && !admission.englishBonusRequired &&
        !admission.scienceCombinationAdjustmentRequired &&
        !admission.topAreaWeights && !admission.rankedAreaWeights && !admission.fixedAreaRankedWeights &&
        !admission.alternateWeighting && admission.inquiryWeightedAreaBonusRate == null &&
        admission.inquiryTopSubjectBonusRate == null;
      if (!simpleWeightedFormula || typeof koreanMax !== "number" || typeof mathMax !== "number" ||
          (admission.inquiryWeight > 0 && inquiryNormalized == null) ||
          (admission.englishWeight > 0 && englishNormalized == null)) {
        missingRules.push("과목별 반영점수 반올림 규칙을 적용할 수 있는 단순 가중합 산식인지 확인 필요");
      } else {
        const roundContribution = (value: number) => Math.round((value * finalMultiplier + Number.EPSILON) * factor) / factor;
        const roundedContributions = [
          admission.koreanWeight > 0 ? roundContribution(normalizeSubjectScore(korean, koreanMax) * admission.koreanWeight / 100) : 0,
          admission.mathWeight > 0 ? roundContribution(normalizeSubjectScore(math, mathMax) * admission.mathWeight / 100) : 0,
          admission.inquiryWeight > 0 ? roundContribution((inquiryNormalized ?? 0) * admission.inquiryWeight / 100) : 0,
          admission.englishWeight > 0 ? roundContribution((englishNormalized ?? 0) * admission.englishWeight / 100) : 0,
        ];
        normalized = roundedContributions.reduce((sum, value) => sum + value, 0) / finalMultiplier;
        appliedComponents.push(`영역별 반영점수 소수점 ${decimals + 1}자리에서 반올림 후 합산`);
      }
    }
    if (admission.inquiryWeightedAreaBonusRate != null) {
      const fallbackType = score.inquiryType && score.inquiryType !== "혼합" ? score.inquiryType : undefined;
      const type1 = score.inquiry1Type ?? fallbackType;
      const type2 = score.inquiry2Type ?? fallbackType;
      const requiredType = admission.inquiryBonusRequiresSameType;
      if (!requiredType || type1 !== requiredType || type2 !== requiredType) {
        if (!missingRules.some((rule) => rule.includes("탐구 영역은"))) {
          missingRules.push("탐구 영역 가산 대상 과목 조합 확인 필요");
        }
      } else if (inquiryNormalized == null) {
        missingRules.push("탐구 영역 가산점 산출에 필요한 환산점수 확인 필요");
      } else {
        postMultiplierBonus += inquiryNormalized * admission.inquiryWeight * admission.inquiryWeightedAreaBonusRate;
        appliedComponents.push("탐구 영역 반영점수 비율 가산");
      }
    }
    baseScore = normalized;
    if (admission.koreanHistoryRequired) {
      const history = gradePoints(admission.koreanHistoryGradePoints, score.koreanHistoryGrade);
      if (!validGrade(score.koreanHistoryGrade)) {
        missingRules.push("한국사 등급 입력 필요");
      } else if (alternateNormalizedScore != null && admission.alternateKoreanHistoryGradePoints) {
        const alternateHistory = gradePoints(admission.alternateKoreanHistoryGradePoints, score.koreanHistoryGrade);
        if (history == null || alternateHistory == null) {
          missingRules.push("인문·자연 산식별 한국사 등급 환산표 미등록");
        } else {
          const historyMultiplier = admission.gradeAdjustmentsAfterFinalMultiplier ? 1 : finalMultiplier;
          const primaryTotal = normalized * finalMultiplier + history * historyMultiplier;
          const alternateTotal = alternateNormalizedScore * finalMultiplier + alternateHistory * historyMultiplier;
          if (alternateTotal > primaryTotal) {
            baseScore = alternateNormalizedScore;
            bonusScore += alternateHistory;
          } else {
            baseScore = normalized;
            bonusScore += history;
          }
          appliedComponents.push("인문·자연 산식별 한국사 점수 포함 최댓값 선택");
        }
      } else if (history == null) {
        missingRules.push("대학별 한국사 등급 가산·감점표 미등록");
      } else {
        bonusScore += history;
        appliedComponents.push("한국사 등급 반영");
      }
    }
    if (admission.inquiryTopSubjectBonusRate != null) {
      const requiredType = admission.inquiryTopSubjectBonusType;
      const fallbackType = score.inquiryType && score.inquiryType !== "혼합" ? score.inquiryType : undefined;
      const type1 = score.inquiry1Type ?? fallbackType;
      const type2 = score.inquiry2Type ?? fallbackType;
      const candidates = [
        type1 === requiredType ? score.inquiry1Percentile : undefined,
        type2 === requiredType ? score.inquiry2Percentile : undefined,
      ].filter((value): value is number => typeof value === "number" && Number.isFinite(value));
      if (candidates.length === 0) {
        if (!type1 && !type2) missingRules.push("탐구 과목별 유형 입력 필요");
      } else {
        postMultiplierBonus += Math.max(...candidates) * admission.inquiryTopSubjectBonusRate;
        appliedComponents.push("탐구 상위 과목 가산점");
      }
    }
    if (admission.curriculumEvaluationRequired) missingRules.push("대학별 교과평가 점수 미입력");
    if ((admission.studentRecordWeight ?? 0) > 0 && !admission.curriculumEvaluationRequired) missingRules.push("학생부 반영 점수 미입력");
  } else if (calculationMode === "weighted-sum-with-additive-bonuses") {
    const languageMathContribution = admission.languageMathMode === "고득점 우선"
      ? languageMathScore / 100
      : (korean * admission.koreanWeight / 100) + (math * admission.mathWeight / 100);
    const weightedSubjects =
      languageMathContribution +
      (inquiry != null ? inquiry * admission.inquiryWeight / 100 : 0);
    baseScore = weightedSubjects * multiplier;
    if (admission.languageMathMode === "고득점 우선") appliedComponents.push("국어·수학 고득점 가중치 선택");

    if (admission.englishWeight > 0) {
      const english = gradePoints(admission.englishGradeTable, score.englishGrade);
      if (english == null) missingRules.push("대학별 영어 등급 환산표 미등록");
      else {
        baseScore += english * admission.englishWeight / 100 * multiplier;
        appliedComponents.push("영어 등급별 반영점수");
      }
    }
    if (admission.cohortNormalizationRequired) {
      missingRules.push("모집단위별 수능 최고·최저점 기반 상대 환산 자료 미확보");
    }
    if (admission.curriculumEvaluationRequired) {
      missingRules.push("대학별 교과평가 점수 미입력");
    } else if ((admission.studentRecordWeight ?? 0) > 0 && !admission.studentRecordScoreRequired) {
      const days = score.unexcusedAbsenceDays;
      const attendanceTable = admission.attendanceScoreByAbsenceDays;
      const attendance = days == null || !attendanceTable
        ? undefined
        : [...attendanceTable]
            .sort((a, b) => a.maxDays - b.maxDays)
            .find((row) => days <= row.maxDays)?.score;
      if (attendance == null) {
        missingRules.push("출결 반영 점수 미입력 또는 환산표 미등록");
      } else {
        postMultiplierBonus += attendance;
        appliedComponents.push("미인정 결석 일수 출결 환산");
      }
    }
    if (admission.scienceCombinationAdjustmentRequired) {
      const fallbackType = score.inquiryType && score.inquiryType !== "혼합"
        ? score.inquiryType
        : undefined;
      const type1 = score.inquiry1Type ?? fallbackType;
      const type2 = score.inquiry2Type ?? fallbackType;
      if (!type1 || !type2) {
        missingRules.push("탐구 과목별 유형 입력 필요");
      } else if (type1 === "과탐" && type2 === "과탐") {
        const level1 = score.inquiry1ScienceLevel;
        const level2 = score.inquiry2ScienceLevel;
        if (!level1 || !level2) {
          missingRules.push("과학탐구 과목별 I/II 선택 입력 필요");
        } else {
          const combination = [level1, level2].sort().join("+") as "I+I" | "I+II" | "II+II";
          const adjustment = admission.scienceCombinationBonusPoints?.[combination];
          if (typeof adjustment !== "number") {
            missingRules.push("과학탐구 과목 조합별 조정점수표 미등록");
          } else {
            bonusScore += adjustment;
            appliedComponents.push("과학탐구 조합별 조정점수");
          }
        }
      }
    }
    const english = gradePoints(admission.englishGradeTable, score.englishGrade);
    if (!validGrade(score.englishGrade)) {
      missingRules.push("영어 등급 입력 필요");
    } else if (english == null) {
      missingRules.push("대학별 영어 등급 환산표 미등록");
    } else if (admission.englishWeight <= 0) {
      // When English has a positive weighted share, it was already included in baseScore above.
      // Add English as a separate grade adjustment only for formulas with no English weight.
      bonusScore += english;
      appliedComponents.push("영어 등급 가산점");
    }

    if (admission.koreanHistoryRequired) {
      const history = gradePoints(admission.koreanHistoryGradePoints, score.koreanHistoryGrade);
      if (!validGrade(score.koreanHistoryGrade)) {
        missingRules.push("한국사 등급 입력 필요");
      } else if (history == null) {
        missingRules.push("대학별 한국사 등급 가산점표 미등록");
      } else {
        bonusScore += history;
        appliedComponents.push("한국사 등급 가산점");
      }
    }
  } else {
    const studentRecordWeight = clamp(admission.studentRecordWeight ?? 0, 0, 100);
    const testWeight = 100 - studentRecordWeight;
    const englishWeight = clamp(admission.englishWeight, 0, testWeight);
    const academicContributionWeight = Math.max(0, testWeight - englishWeight);
    const academicWeight = admission.koreanWeight + admission.mathWeight + (inquiry != null ? admission.inquiryWeight : 0);
    const academicWeightedTotal = languageMathScore + (inquiry != null ? inquiry * admission.inquiryWeight : 0);
    const academicAverage = academicWeight > 0 ? academicWeightedTotal / academicWeight : 0;

    let weightedTotal = academicAverage * academicContributionWeight;
    let includedWeight = academicContributionWeight;
    if (englishWeight > 0) {
      const english = gradePoints(admission.englishGradeTable, score.englishGrade);
      if (!validGrade(score.englishGrade)) {
        missingRules.push("영어 등급 입력 필요");
      } else if (english == null) {
        missingRules.push("대학별 영어 등급 환산표 미등록");
      } else {
        weightedTotal += english * englishWeight;
        includedWeight += englishWeight;
        appliedComponents.push("영어 등급 환산");
      }
    }
    baseScore = includedWeight > 0 ? (weightedTotal / includedWeight) * 10 : academicAverage * 10;

    if (studentRecordWeight > 0) missingRules.push("학생부 성적 미입력");

    if (admission.koreanHistoryRequired) {
      const history = gradePoints(admission.koreanHistoryGradePoints, score.koreanHistoryGrade);
      if (!validGrade(score.koreanHistoryGrade)) {
        missingRules.push("한국사 등급 입력 필요");
      } else if (history == null) {
        missingRules.push("대학별 한국사 등급 가산·감점표 미등록");
      } else {
        bonusScore += history * 10;
        appliedComponents.push("한국사 등급 반영");
      }
    } else if (admission.koreanHistoryGradePoints) {
      const history = gradePoints(admission.koreanHistoryGradePoints, score.koreanHistoryGrade);
      if (history != null) {
        bonusScore += history * 10;
        appliedComponents.push("한국사 등급 반영");
      }
    }
  }

  if (admission.schoolViolencePenaltyRequired == null) {
    missingRules.push("2027 정시 학교폭력 반영 규칙 검토 상태 미기록");
  } else if (admission.schoolViolencePenaltyRequired && score.schoolViolenceStatus !== "해당 없음") {
    if (score.schoolViolenceStatus !== "조치 있음") {
      missingRules.push("학교폭력 조치사항 해당 여부 입력 필요");
    } else {
      const levels = score.schoolViolenceActionLevels ?? [];
      if (levels.length === 0) {
        missingRules.push("학교폭력 조치 호수(1~9호) 입력 필요");
      } else if (levels.some((level) => admission.schoolViolenceDisqualificationLevels?.includes(level))) {
        disqualified = true;
        missingRules.push("학교폭력 조치사항으로 해당 전형 지원 불가");
      } else if (!admission.schoolViolencePenaltyByLevel && !admission.schoolViolencePenaltyRateByLevel) {
        missingRules.push(admission.schoolViolencePenaltyNote ?? "학교폭력 조치사항별 대학 감점·결격 기준 계산 필요");
      } else if (admission.schoolViolenceMultipleActionHandlingRequired && levels.length > 1 && !admission.schoolViolenceUseMostSevereOnly) {
        missingRules.push("복수 학교폭력 조치의 대학별 반영 기준 확인 필요");
      } else {
        const applicableLevels = admission.schoolViolenceUseMostSevereOnly
          ? [Math.max(...levels)]
          : levels;
        const rateMap = admission.schoolViolencePenaltyRateByLevel;
        if (rateMap) {
          const rates = applicableLevels.map((level) => rateMap[level as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9]);
          if (rates.some((rate) => typeof rate !== "number" || !Number.isFinite(rate) || rate < 0 || rate > 1)) {
            missingRules.push("입력한 학교폭력 조치 호수의 대학별 비율 감점 기준 확인 필요");
          } else if (
            admission.schoolViolencePenaltyBaseScore != null &&
            (!Number.isFinite(admission.schoolViolencePenaltyBaseScore) || admission.schoolViolencePenaltyBaseScore <= 0)
          ) {
            missingRules.push("전형 총점 비율 감점 산출을 위한 대학별 전형 만점 확인 필요");
          } else {
            schoolViolencePenaltyRate = Math.min(1, rates.reduce<number>((sum, value) => sum + (value ?? 0), 0));
            if (admission.schoolViolencePenaltyBaseScore != null) {
              postMultiplierBonus -= schoolViolencePenaltyRate * admission.schoolViolencePenaltyBaseScore;
            }
            appliedComponents.push(admission.schoolViolenceUseMostSevereOnly
              ? "학교폭력 최중대 조치 1건 비율 감점"
              : "학교폭력 조치 호수별 개별 비율 감점");
          }
        } else {
          const penalties = applicableLevels.map((level) => admission.schoolViolencePenaltyByLevel?.[level as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9]);
          if (penalties.some((penalty) => typeof penalty !== "number")) {
            missingRules.push("입력한 학교폭력 조치 호수의 대학별 감점 기준 확인 필요");
          } else {
            const summedPenalty = penalties.reduce<number>((sum, value) => sum + (value ?? 0), 0);
            const penalty = admission.schoolViolencePenaltyCap == null
              ? summedPenalty
              : Math.min(summedPenalty, admission.schoolViolencePenaltyCap);
            postMultiplierBonus -= penalty;
            appliedComponents.push(admission.schoolViolenceUseMostSevereOnly
              ? "학교폭력 최중대 조치 1건 감점"
              : "학교폭력 조치 호수별 개별 감점");
          }
        }
      }
    }
  }
  if (admission.schoolViolenceCommitteeReviewRequired && score.schoolViolenceStatus === "조치 있음") {
    missingRules.push("학교폭력 조치사항의 중대성에 대한 대학별 입학전형위원회 별도 심의 확인 필요");
  }
  if (admission.studentRecordEvaluationRequired) missingRules.push(admission.studentRecordEvaluationNote ?? "대학별 학생부 교과성적 산출자료 입력 필요");
  if (admission.practicalEvaluationRequired) missingRules.push(admission.practicalEvaluationNote ?? "실기평가 점수 미입력(대학별 실기 반영비율 적용 필요)");
  if (admission.interviewEvaluationRequired) missingRules.push(admission.interviewEvaluationNote ?? "면접평가 점수 미입력(대학별 면접 반영비율 적용 필요)");
  if (admission.additionalEligibilityRequired && score.additionalEligibilityStatus !== "충족") {
    missingRules.push(score.additionalEligibilityStatus === "미충족"
      ? "지원자격 미충족으로 해당 전형 지원 불가"
      : (admission.additionalEligibilityNote ?? "대학별 별도 자격·신체검사 합격 여부 확인 필요"));
  }

  if (admission.mathChoiceBonusRequired && !admission.mathChoiceBonusRate) {
    const points = score.mathType ? admission.mathChoiceBonusPoints?.[score.mathType] : undefined;
    if (typeof points !== "number") missingRules.push("수학 선택과목 가산점 규칙 미등록");
    else {
      bonusScore += points * 10;
      appliedComponents.push("수학 선택과목 가산점");
    }
  } else if (!admission.mathChoiceBonusRate && score.mathType && admission.mathChoiceBonusPoints) {
    const points = admission.mathChoiceBonusPoints[score.mathType];
    if (typeof points === "number") {
      bonusScore += points * 10;
      appliedComponents.push("수학 선택과목 가산점");
    }
  }

  if (admission.inquiryTypeBonusPoints) {
    const points = score.inquiryType ? admission.inquiryTypeBonusPoints[score.inquiryType] : undefined;
    if (typeof points === "number") {
      bonusScore += points * 10;
      appliedComponents.push("탐구 선택유형 가산점");
    }
  }

  if (admission.englishConversionPending === true) {
    missingRules.push("대학별 2027 영어 환산표 공식 발표 대기");
  }

  if (admission.studentRecordScoreRequired) {
    const averageGrade = score.studentRecordAverageGrade;
    const gradePoints = averageGrade == null ? undefined : koreaStudentRecordGradePoints(averageGrade);
    if (gradePoints == null) {
      missingRules.push("고려대 교과우수전형 교과평균등급 입력 필요(소인수 과목 조정 반영)");
    } else {
      const studentRecordWeight = clamp(admission.studentRecordWeight ?? 20, 0, 100);
      const studentRecordMaxScore = admission.studentRecordScoreMax ?? studentRecordWeight * 10;
      const csatShare = 1 - studentRecordWeight / 100;
      baseScore *= csatShare;
      bonusScore *= csatShare;
      bonusScore += 100 + gradePoints * (studentRecordMaxScore / 200);
      appliedComponents.push("학생부 교과평균등급 환산(수능 80% + 교과 20%)");
    }
  }

  baseScore *= finalMultiplier;
  baseScore += admission.fixedBaseScore ?? 0;
  if (!admission.gradeAdjustmentsAfterFinalMultiplier) bonusScore *= finalMultiplier;
  const preViolenceTotalScore = baseScore + bonusScore + postMultiplierBonus;
  const uncappedTotalScore = schoolViolencePenaltyRate > 0
    ? admission.schoolViolencePenaltyBaseScore != null
      ? Math.max(0, preViolenceTotalScore)
      : Math.max(0, preViolenceTotalScore * (1 - schoolViolencePenaltyRate))
    : preViolenceTotalScore;
  const totalScore = admission.finalScoreCap != null
    ? Math.min(uncappedTotalScore, admission.finalScoreCap)
    : uncappedTotalScore;
  const formulaVerified = admission.calculationVerified === true;
  const calculationVerified =
    formulaVerified &&
    missingRules.length === 0 &&
    Number.isFinite(totalScore);

  return {
    admissionId: admission.id,
    baseScore,
    bonus: bonusScore + postMultiplierBonus,
    totalScore,
    metric: admission.scoreMetric,
    formulaVerified,
    calculationVerified,
    disqualified,
    missingRules,
    appliedComponents,
  };
}

export function normalizeScoreForComparison(score: number, metric: ScoreMetric) {
  if (metric === "백분위" || metric === "등급") return clamp(score, 0, 100);
  return Math.max(0, score);
}
