import { getRegularAdmissions, getRegularAdmissionSourceAudit } from "@/lib/regular/repository";

const TARGET_REGIONS = ["서울", "경기", "인천", "서울·경기"] as const;
const GROUPS = ["가", "나", "다"] as const;

export async function GET() {
  const admissions = getRegularAdmissions();
  const sourceAudit = getRegularAdmissionSourceAudit();
  const byRegion = Object.fromEntries(
    TARGET_REGIONS.map((region) => [region, admissions.filter((item) => item.region === region).length]),
  );
  const byGroup = Object.fromEntries(
    GROUPS.map((group) => [group, admissions.filter((item) => item.group === group).length]),
  );

  const missingSource = admissions.filter((item) => !item.sourceUrl?.trim());
  // Use raw source rows so malformed values are still visible even when excluded from recommendations.
  const invalidRecruitmentCount = sourceAudit.invalidRecruitmentRows;

  const invalidWeights = admissions.filter((item) => {
    const weights = [item.koreanWeight, item.mathWeight, item.englishWeight, item.inquiryWeight];
    return weights.some((weight) => !Number.isFinite(weight) || weight < 0) ||
      (item.inquiryWeightedAreaBonusRate != null &&
        (!Number.isFinite(item.inquiryWeightedAreaBonusRate) || item.inquiryWeightedAreaBonusRate < 0 || item.inquiryWeightedAreaBonusRate > 1)) ||
      (item.alternateWeighting != null &&
        [item.alternateWeighting.koreanWeight, item.alternateWeighting.mathWeight,
          item.alternateWeighting.englishWeight, item.alternateWeighting.inquiryWeight]
          .some((weight) => !Number.isFinite(weight) || weight < 0)) ||
      (item.topAreaWeights != null &&
        (!Number.isInteger(item.topAreaWeights.count) || item.topAreaWeights.count < 1 ||
          item.topAreaWeights.count > item.topAreaWeights.areas.length ||
          !Number.isFinite(item.topAreaWeights.weight) || item.topAreaWeights.weight < 0 ||
          (item.topAreaWeights.fixedAreas ?? []).some((fixed) => !Number.isFinite(fixed.weight) || fixed.weight < 0) ||
          new Set([...item.topAreaWeights.areas, ...(item.topAreaWeights.fixedAreas ?? []).map((fixed) => fixed.area)]).size !==
            item.topAreaWeights.areas.length + (item.topAreaWeights.fixedAreas ?? []).length)) ||
      (item.rankedAreaWeights != null &&
        (item.rankedAreaWeights.some((weight) => !Number.isFinite(weight) || weight < 0) ||
          item.rankedAreaWeights.length === 0 ||
          item.rankedAreaWeights.length > 4 ||
          Math.abs(item.rankedAreaWeights.reduce((sum, weight) => sum + weight, 0) - 100) > 0.1 ||
          (item.rankedAreaRequired?.length ?? 0) > item.rankedAreaWeights.length ||
          new Set(item.rankedAreaRequired ?? []).size !== (item.rankedAreaRequired ?? []).length)) ||
      (item.fixedAreaRankedWeights != null &&
        (item.fixedAreaRankedWeights.fixedAreas.length === 0 ||
          item.fixedAreaRankedWeights.rankedAreas.length === 0 ||
          item.fixedAreaRankedWeights.rankedAreas.length !== item.fixedAreaRankedWeights.rankedWeights.length ||
          [...item.fixedAreaRankedWeights.fixedAreas.map((area) => area.weight), ...item.fixedAreaRankedWeights.rankedWeights]
            .some((weight) => !Number.isFinite(weight) || weight < 0) ||
          Math.abs(
            item.fixedAreaRankedWeights.fixedAreas.reduce((sum, area) => sum + area.weight, 0) +
            item.fixedAreaRankedWeights.rankedWeights.reduce((sum, weight) => sum + weight, 0) - 100
          ) > 0.1 ||
          new Set([
            ...item.fixedAreaRankedWeights.fixedAreas.map((area) => area.area),
            ...item.fixedAreaRankedWeights.rankedAreas,
          ]).size !== item.fixedAreaRankedWeights.fixedAreas.length + item.fixedAreaRankedWeights.rankedAreas.length));
  });
  const invalidWeightTotals = admissions.filter((item) => {
    // Weighted-sum formulas use raw score weights (e.g. 100/120/80), not percentages.
    // Only percentage-based modes must total 100 across subject areas.
    const mode = item.calculationMode ?? "weighted-average";
    if (mode === "weighted-sum-with-additive-bonuses") return false;
    // Practical-only admissions may intentionally have no CSAT subject weights.
    // Their practical/school-record components are audited separately; zero CSAT share is not a 100% weight error.
    if (item.practicalEvaluationRequired === true &&
        [item.koreanWeight, item.mathWeight, item.englishWeight, item.inquiryWeight].every((weight) => weight === 0)) return false;
    // Ranked-area formulas replace the ordinary four-area weights entirely.
    // Validate the active ranked weights, not the unused fallback weight fields.
    if (item.rankedAreaWeights != null) {
      const total = item.rankedAreaWeights.reduce((sum, weight) => sum + weight, 0);
      return item.rankedAreaWeights.length === 0 ||
        Math.abs(total - 100) > 0.1;
    }
    // topAreaWeights replaces only the selected areas. Preserve ordinary
    // weights for every non-selected area, plus any explicitly fixed areas.
    if (item.topAreaWeights) {
      const config = item.topAreaWeights;
      const fixedAreas = config.fixedAreas ?? [];
      // Object.entries() exposes keys as strings; use string sets for lookup.
      const selected: Set<string> = new Set(config.areas);
      const fixedNames: Set<string> = new Set(fixedAreas.map((fixed) => fixed.area));
      const ordinaryWeights = {
        korean: item.koreanWeight,
        math: item.mathWeight,
        english: item.englishWeight,
        inquiry: item.inquiryWeight,
      };
      const remainingAreaTotal = Object.entries(ordinaryWeights)
        .filter(([area]) => !selected.has(area) && !fixedNames.has(area))
        .reduce((sum, [, weight]) => sum + weight, 0);
      const effectiveTotal = fixedAreas.reduce((sum, fixed) => sum + fixed.weight, 0)
        + config.count * config.weight
        + remainingAreaTotal;
      return Number.isFinite(effectiveTotal) && Math.abs(effectiveTotal - 100) > 0.1;
    }
    const groups = [
      [item.koreanWeight, item.mathWeight, item.englishWeight, item.inquiryWeight],
      item.alternateWeighting
        ? [item.alternateWeighting.koreanWeight, item.alternateWeighting.mathWeight,
            item.alternateWeighting.englishWeight, item.alternateWeighting.inquiryWeight]
        : null,
    ].filter((weights): weights is number[] => weights != null);
    return groups.some((weights) =>
      weights.every((weight) => Number.isFinite(weight)) &&
      Math.abs(weights.reduce((sum, weight) => sum + weight, 0) - 100) > 0.1,
    );
  });
  const invalidSubjectContributionRounding = admissions.filter((item) =>
    item.subjectContributionRoundingDecimals != null && (
      !Number.isInteger(item.subjectContributionRoundingDecimals) ||
      item.subjectContributionRoundingDecimals < 0 ||
      item.subjectContributionRoundingDecimals > 6 ||
      (item.calculationMode ?? "weighted-average") !== "normalized-standard-sum"
    ),
  );
  const invalidMultipliers = admissions.filter((item) =>
    [item.subjectScoreMultiplier, item.finalScoreMultiplier].some((value) =>
      value != null && (!Number.isFinite(value) || value <= 0),
    ),
  );
  const invalidFinalScoreBounds = admissions.filter((item) =>
    (item.finalScoreCap != null && (!Number.isFinite(item.finalScoreCap) || item.finalScoreCap <= 0)) ||
    (item.fixedBaseScore != null && !Number.isFinite(item.fixedBaseScore)),
  );
  const invalidBonusRules = admissions.filter((item) => {
    const validRateMap = (map: Record<string, number> | undefined, allowedKeys: string[]) =>
      map != null && Object.entries(map).some(([key, rate]) =>
        !allowedKeys.includes(key) || typeof rate !== "number" ||
        !Number.isFinite(rate) || rate < 0 || rate > 1,
      );
    const validPointMap = (map: Record<string, number> | undefined, allowedKeys: string[]) =>
      map != null && Object.entries(map).some(([key, points]) =>
        !allowedKeys.includes(key) || typeof points !== "number" || !Number.isFinite(points),
      );
    const inquiryTypes = ["사탐", "과탐", "직탐"];
    const mathChoices = ["미적분", "기하", "확률과통계"];
    return (item.mathChoiceBonusRate != null && validRateMap(item.mathChoiceBonusRate, mathChoices)) ||
      (item.inquiryTypeBonusRate != null && validRateMap(item.inquiryTypeBonusRate, inquiryTypes)) ||
      (item.inquiryPercentileBonusRate != null && validRateMap(item.inquiryPercentileBonusRate, inquiryTypes)) ||
      (item.alternateInquiryTypeBonusRate != null && validRateMap(item.alternateInquiryTypeBonusRate, inquiryTypes)) ||
      (item.inquiryTypeBonusPoints != null && validPointMap(item.inquiryTypeBonusPoints, ["사탐", "과탐", "혼합"])) ||
      (item.inquiryTypeBonusPerSubject != null && validPointMap(item.inquiryTypeBonusPerSubject, inquiryTypes)) ||
      (item.mathScoreBonusRate != null && (!Number.isFinite(item.mathScoreBonusRate) || item.mathScoreBonusRate < 0 || item.mathScoreBonusRate > 1)) ||
      (item.inquiryTopSubjectBonusRate != null && (!Number.isFinite(item.inquiryTopSubjectBonusRate) || item.inquiryTopSubjectBonusRate < 0 || item.inquiryTopSubjectBonusRate > 1)) ||
      (item.scienceInquiryBonusRatesByCount != null &&
        [item.scienceInquiryBonusRatesByCount.oneScience, item.scienceInquiryBonusRatesByCount.twoScience]
          .some((rate) => !Number.isFinite(rate) || rate < 0 || rate > 1));
  });
  // Type-specific inquiry maxima must agree with the 100th-percentile value
  // of the corresponding official table; otherwise normalization silently shifts every score.
  const invalidInquiryConversionMaxima = admissions.filter((item) => {
    if (!item.inquiryConversionTablesByType) return false;
    if (!item.inquiryConversionMaximaByType) return true;
    const maximumTypes = Object.keys(item.inquiryConversionMaximaByType);
    const hasOrphanMaximum = maximumTypes.some((type) =>
      !Object.hasOwn(item.inquiryConversionTablesByType ?? {}, type),
    );
    return hasOrphanMaximum || Object.entries(item.inquiryConversionTablesByType).some(([type, table]) => {
      const maximum = item.inquiryConversionMaximaByType?.[type as keyof typeof item.inquiryConversionMaximaByType];
      const tableMaximum = table?.["100"];
      return typeof maximum !== "number" || !Number.isFinite(maximum) || maximum <= 0 ||
        typeof tableMaximum !== "number" || !Number.isFinite(tableMaximum) ||
        Math.abs(maximum - tableMaximum) > 1e-9;
    });
  });
  const invalidConversionTables = admissions.filter((item) => {
    const inquiryTables = [
      item.inquiryConversionTable,
      ...(item.inquiryConversionTablesByType ? Object.values(item.inquiryConversionTablesByType) : []),
    ].filter((table): table is Record<string, number> => table != null);
    const gradeTables = [item.englishGradeTable, item.koreanHistoryGradePoints];
    const hasInvalidGradeValue = gradeTables.some((table) => table != null &&
      Object.values(table).some((value) => !Number.isFinite(value)));
    const hasInvalidInquiryTable = inquiryTables.some((table) => {
      const entries = Object.entries(table);
      if (entries.length !== 101) return true;
      const values = Array.from({ length: 101 }, (_, percentile) => table[String(percentile)]);
      if (values.some((value) => typeof value !== "number" || !Number.isFinite(value))) return true;
      // Percentile rises from 0 to 100, so an official converted score must never fall.
      return values.some((value, index) => index > 0 && value < values[index - 1]);
    });
    return hasInvalidGradeValue || hasInvalidInquiryTable;
  });
  // Validate raw eligible rows so duplicate IDs and conditional zero-seat rows cannot hide bad provenance.
  const invalidSourceMetadata = sourceAudit.invalidSourceMetadataRows;
  // A university homepage is not a precise source for 2027 regular admissions data.
  const genericSourceUrl = admissions.filter((item) => {
    if (!item.sourceUrl?.trim()) return false;
    try {
      const url = new URL(item.sourceUrl);
      return url.protocol.startsWith("http") && url.pathname === "/" && !url.search;
    } catch {
      return false;
    }
  });
  const genericSourceUniversitySummary = [...new Map(genericSourceUrl.map((item) => [item.universityId, item.universityName])).entries()]
    .map(([universityId, universityName]) => {
      const rows = genericSourceUrl.filter((item) => item.universityId === universityId);
      return {
        universityId,
        universityName,
        region: rows[0]?.region ?? "",
        count: rows.length,
        sourceUrl: rows[0]?.sourceUrl ?? "",
        departments: [...new Set(rows.map((item) => item.department))],
      };
    })
    .sort((a, b) => b.count - a.count || a.universityName.localeCompare(b.universityName, "ko"));
  // University admissions sources should resolve to a university-controlled academic domain.
  // Third-party mirrors may help discovery, but are not accepted as the primary source of record.
  const nonUniversitySourceDomain = admissions.filter((item) => {
    if (!item.sourceUrl?.trim()) return false;
    try {
      const hostname = new URL(item.sourceUrl).hostname.toLowerCase();
      return !hostname.endsWith(".ac.kr") && !hostname.endsWith(".edu");
    } catch {
      return false;
    }
  });
  const missingRecruitment = admissions.filter((item) => item.recruitmentCount == null);
  const zeroRecruitment = sourceAudit.zeroRecruitmentRows;
  const missingEnglishTable = admissions.filter(
    (item) => item.englishWeight > 0 && !item.englishGradeTable && item.englishConversionPending !== true,
  );
  const pendingEnglishTable = admissions.filter(
    (item) => item.englishWeight > 0 && !item.englishGradeTable && item.englishConversionPending === true,
  );
  const missingHistoryTable = admissions.filter(
    (item) => item.koreanHistoryRequired && !item.koreanHistoryGradePoints,
  );
  const missingInquiryConversion = admissions.filter(
    (item) => item.inquiryConversionRequired && !item.inquiryConversionTable && !item.inquiryConversionTablesByType && item.inquiryConversionPending !== true,
  );
  const pendingInquiryConversion = admissions.filter(
    (item) => item.inquiryConversionRequired && !item.inquiryConversionTable && !item.inquiryConversionTablesByType && item.inquiryConversionPending === true,
  );
  const maximumScoresNeeded = admissions.filter((item) => {
    if ((item.calculationMode ?? "weighted-average") !== "normalized-standard-sum") return false;
    const metrics = item.subjectMetrics;
    const maxima = item.subjectMaximumScores;
    const koreanAreaUsed = item.koreanWeight > 0 ||
      Boolean(item.topAreaWeights?.areas.includes("korean")) ||
      Boolean(item.topAreaWeights?.fixedAreas?.some((area) => area.area === "korean")) ||
      Boolean(item.rankedAreaWeights?.length) ||
      Boolean(item.fixedAreaRankedWeights?.rankedAreas.includes("korean")) ||
      Boolean(item.fixedAreaRankedWeights?.fixedAreas.some((area) => area.area === "korean")) ||
      (item.languageMathBestSubjectOnly && item.mathWeight > 0) ||
      (item.languageMathMode === "고득점 우선" && item.mathWeight > 0);
    const mathAreaUsed = item.mathWeight > 0 ||
      Boolean(item.topAreaWeights?.areas.includes("math")) ||
      Boolean(item.topAreaWeights?.fixedAreas?.some((area) => area.area === "math")) ||
      Boolean(item.rankedAreaWeights?.length) ||
      Boolean(item.fixedAreaRankedWeights?.rankedAreas.includes("math")) ||
      Boolean(item.fixedAreaRankedWeights?.fixedAreas.some((area) => area.area === "math")) ||
      (item.languageMathBestSubjectOnly && item.koreanWeight > 0) ||
      (item.languageMathMode === "고득점 우선" && item.koreanWeight > 0);
    const koreanNeedsMaximum = koreanAreaUsed && (metrics?.korean ?? item.scoreMetric) === "표준점수";
    const mathNeedsMaximum = mathAreaUsed && (metrics?.math ?? item.scoreMetric) === "표준점수";
    const inquiryRankedAreaUsed = Boolean(item.rankedAreaWeights?.length) ||
      Boolean(item.fixedAreaRankedWeights?.rankedAreas.includes("inquiry")) ||
      Boolean(item.fixedAreaRankedWeights?.fixedAreas.some((area) => area.area === "inquiry")) ||
      Boolean(item.topAreaWeights?.areas.includes("inquiry")) ||
      Boolean(item.topAreaWeights?.fixedAreas?.some((area) => area.area === "inquiry"));
    const inquiryNeedsMaximum = (item.inquiryWeight > 0 || inquiryRankedAreaUsed) &&
      (item.inquiryConversionRequired || item.inquiryConversionTable || item.inquiryConversionTablesByType);
    return (koreanNeedsMaximum && !(maxima?.korean && maxima.korean > 0)) ||
      (mathNeedsMaximum && !(maxima?.math && maxima.math > 0)) ||
      (inquiryNeedsMaximum && !(maxima?.inquiry && maxima.inquiry > 0));
  });
  // 2027 수능 성적 통지일: 2026-12-11. 그 전에는 당해 연도 최고점이 공식 확정되지 않는다.
  const scoreResultsReleased = Date.now() >= Date.parse("2026-12-11T00:00:00+09:00");
  const pendingMaximumScores = scoreResultsReleased ? [] : maximumScoresNeeded;
  const missingMaximumScores = scoreResultsReleased ? maximumScoresNeeded : [];
  const benchmarkComparisonScale = (item: typeof admissions[number]) => {
    if (item.calculationMode === "weighted-sum-with-additive-bonuses") return undefined;
    const scale = item.finalScoreCap ?? item.finalScoreMultiplier;
    return typeof scale === "number" && Number.isFinite(scale) && scale > 1 ? scale : undefined;
  };
  const invalidBenchmarkMetadata = admissions.filter((item) => {
    if (item.benchmarkComparable !== true) return false;
    const cutlines = [item.benchmarkCutline70, item.benchmarkCutline95, item.expectedCutline, item.expectedCutline70, item.expectedCutline95]
      .filter((value): value is number => typeof value === "number");
    const total = item.benchmarkTotalScore;
    const currentScale = benchmarkComparisonScale(item);
    return !Number.isInteger(item.benchmarkYear) || !item.benchmarkSourceUrl?.trim() ||
      !/^https?:\/\//i.test(item.benchmarkSourceUrl) ||
      !(typeof total === "number" && Number.isFinite(total) && total > 0) ||
      currentScale == null || (typeof total === "number" && Math.abs(total - currentScale) > 1e-9) ||
      cutlines.length === 0 ||
      cutlines.some((value) => !Number.isFinite(value) || value < 0 || value > (total ?? 0));
  });
  // A 70% cutoff is required for the current tier thresholds. 95% cutoffs remain visible as source data,
  // but are never treated as equivalent and cannot increase comparable-benchmark coverage.
  // The prior-year maximum must exactly match the current normalized scoring scale.
  const hasComparableBenchmark70 = (item: typeof admissions[number]) => {
    const cutline = item.benchmarkCutline70 ?? item.expectedCutline70 ?? item.expectedCutline;
    const total = item.benchmarkTotalScore;
    const currentScale = benchmarkComparisonScale(item);
    return item.benchmarkComparable === true &&
      item.calculationVerified === true &&
      Number.isInteger(item.benchmarkYear) &&
      Boolean(item.benchmarkSourceUrl?.trim()) &&
      /^https?:\/\//i.test(item.benchmarkSourceUrl ?? "") &&
      typeof total === "number" && Number.isFinite(total) && total > 0 &&
      currentScale != null && Math.abs(total - currentScale) <= 1e-9 &&
      typeof cutline === "number" && Number.isFinite(cutline) && cutline >= 0 && cutline <= total;
  };
  const missingBenchmark = admissions.filter((item) => !hasComparableBenchmark70(item));
  const unverifiedCalculation = admissions.filter((item) => item.calculationVerified !== true);
  // Every 2027 admission row must explicitly record whether school-violence rules apply.
  // "false" is an explicit reviewed decision; undefined is an unreviewed policy state.
  const untrackedSchoolViolencePolicy = admissions.filter((item) => item.schoolViolencePenaltyRequired == null);
  const invalidSchoolViolencePenaltyCaps = admissions.filter((item) =>
    item.schoolViolencePenaltyCap != null &&
    (!Number.isFinite(item.schoolViolencePenaltyCap) || item.schoolViolencePenaltyCap < 0),
  );
  const invalidSchoolViolencePenaltyRates = admissions.filter((item) =>
    item.schoolViolencePenaltyRateByLevel != null && (
      (item.schoolViolencePenaltyBaseScore != null &&
        (!Number.isFinite(item.schoolViolencePenaltyBaseScore) || item.schoolViolencePenaltyBaseScore <= 0)) ||
      Object.entries(item.schoolViolencePenaltyRateByLevel).some(([level, rate]) =>
        !/^[1-9]$/.test(level) || typeof rate !== "number" || !Number.isFinite(rate) || rate < 0 || rate > 1,
      )
    ),
  );
  const invalidSchoolViolencePenaltyPoints = admissions.filter((item) =>
    item.schoolViolencePenaltyByLevel != null &&
    Object.entries(item.schoolViolencePenaltyByLevel).some(([level, points]) =>
      !/^[1-9]$/.test(level) || typeof points !== "number" || !Number.isFinite(points) || points < 0,
    ),
  );
  const invalidSchoolViolenceDisqualificationLevels = admissions.filter((item) =>
    item.schoolViolenceDisqualificationLevels != null && (
      item.schoolViolenceDisqualificationLevels.some((level) =>
        !Number.isInteger(level) || level < 1 || level > 9,
      ) ||
      new Set(item.schoolViolenceDisqualificationLevels).size !== item.schoolViolenceDisqualificationLevels.length
    ),
  );
  const missingMethodNotes = admissions.filter((item) => !item.note?.trim());
  const placeholderDepartments = admissions.filter((item) => /대표/.test(item.department));
  // Check raw source rows, not the deduplicated recommendation repository.
  const duplicateIds = sourceAudit.duplicateIds;

  const summarize = (items: typeof admissions) => items.map((item) => ({
    id: item.id,
    university: item.universityName,
    region: item.region,
    department: item.department,
    group: item.group,
    sourceUrl: item.sourceUrl,
    verifiedAt: item.verifiedAt,
  }));

  const integrityErrors = admissions.filter((item) =>
    !item.id || !item.universityId || !item.universityName || !item.department ||
    !TARGET_REGIONS.includes(item.region as (typeof TARGET_REGIONS)[number]) ||
    !GROUPS.includes(item.group),
  );

  const recruitmentTotalsByRegion = Object.fromEntries(
    TARGET_REGIONS.map((region) => [region, admissions
      .filter((item) => item.region === region)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0)]),
  );
  const recruitmentTotalsByGroup = Object.fromEntries(
    GROUPS.map((group) => [group, admissions
      .filter((item) => item.group === group)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0)]),
  );
  const recruitmentTotal = admissions.reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0);
  // Evaluation categories are independent flags, not mutually exclusive buckets.
  // Keep them separate so practical/interview recruitment is visible without
  // double-counting it into a fabricated exclusive total.
  const recruitmentByEvaluation = {
    practical: admissions.filter((item) => item.practicalEvaluationRequired === true)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
    interview: admissions.filter((item) => item.interviewEvaluationRequired === true)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
    studentRecord: admissions.filter((item) => item.studentRecordEvaluationRequired === true)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
    additionalEligibility: admissions.filter((item) => item.additionalEligibilityRequired === true)
      .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
  };
  const universityCoverage = [...new Map(admissions.map((item) => [item.universityId, item.universityName])).entries()]
    .map(([universityId, universityName]) => {
      const rows = admissions.filter((item) => item.universityId === universityId);
      const recruitmentByGroup = Object.fromEntries(
        GROUPS.map((group) => [group, rows
          .filter((item) => item.group === group)
          .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0)]),
      );
      const recruitmentByEvaluation = {
        practical: rows.filter((item) => item.practicalEvaluationRequired === true)
          .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
        interview: rows.filter((item) => item.interviewEvaluationRequired === true)
          .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
        studentRecord: rows.filter((item) => item.studentRecordEvaluationRequired === true)
          .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
        additionalEligibility: rows.filter((item) => item.additionalEligibilityRequired === true)
          .reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
      };
      return {
        universityId, universityName, region: rows[0]?.region ?? "", admissions: rows.length,
        departments: new Set(rows.map((item) => item.department)).size,
        withRecruitmentCount: rows.filter((item) => item.recruitmentCount != null).length,
        missingRecruitmentCount: rows.filter((item) => item.recruitmentCount == null).length,
        sourceCoverage: {
          missing: rows.filter((item) => !item.sourceUrl?.trim()).length,
          generic: rows.filter((item) => genericSourceUrl.some((source) => source.id === item.id)).length,
          externalDomain: rows.filter((item) => nonUniversitySourceDomain.some((source) => source.id === item.id)).length,
        },
        formulaCoverage: {
          missingEnglishTable: rows.filter((item) => item.englishWeight > 0 && !item.englishGradeTable && item.englishConversionPending !== true).length,
          pendingEnglishTable: rows.filter((item) => item.englishWeight > 0 && !item.englishGradeTable && item.englishConversionPending === true).length,
          missingHistoryTable: rows.filter((item) => item.koreanHistoryRequired && !item.koreanHistoryGradePoints).length,
          missingInquiryConversion: rows.filter((item) => item.inquiryConversionRequired && !item.inquiryConversionTable && !item.inquiryConversionTablesByType && item.inquiryConversionPending !== true).length,
          pendingInquiryConversion: rows.filter((item) => item.inquiryConversionRequired && !item.inquiryConversionTable && !item.inquiryConversionTablesByType && item.inquiryConversionPending === true).length,
          pendingMaximumScores: rows.filter((item) => pendingMaximumScores.includes(item)).length,
          untrackedSchoolViolence: rows.filter((item) => item.schoolViolencePenaltyRequired == null).length,
          missingBenchmark: rows.filter((item) => !hasComparableBenchmark70(item)).length,
        },
        recruitmentTotal: rows.reduce((sum, item) => sum + (item.recruitmentCount ?? 0), 0),
        recruitmentByGroup,
        recruitmentByEvaluation,
        calculationVerified: rows.filter((item) => item.calculationVerified === true).length,
        benchmarkComparable: rows.filter(hasComparableBenchmark70).length,
      };
    })
    .sort((a, b) => a.region.localeCompare(b.region, "ko") || a.universityName.localeCompare(b.universityName, "ko"));

  return Response.json({
    generatedAt: new Date().toISOString(),
    scope: "2027 일반고 정시 / 서울·경기·인천",
    totals: {
      admissions: admissions.length,
      sourceRows: sourceAudit.sourceRows,
      uniqueSourceIds: sourceAudit.uniqueIds,
      universities: new Set(admissions.map((item) => item.universityId)).size,
      byRegion,
      byGroup,
      recruitmentTotal,
      recruitmentTotalsByGroup,
      recruitmentTotalsByRegion,
      recruitmentByEvaluation,
    },
    universityCoverage,
    genericSourceUniversitySummary,
    quality: {
      calculationVerified: admissions.length - unverifiedCalculation.length,
      calculationUnverified: unverifiedCalculation.length,
      benchmarkComparable: admissions.filter(hasComparableBenchmark70).length,
      withRecruitmentCount: admissions.length - missingRecruitment.length,
      withSource: admissions.length - missingSource.length,
      requiresPracticalEvaluation: admissions.filter((item) => item.practicalEvaluationRequired === true).length,
      requiresInterviewEvaluation: admissions.filter((item) => item.interviewEvaluationRequired === true).length,
      requiresStudentRecordEvaluation: admissions.filter((item) => item.studentRecordEvaluationRequired === true).length,
      requiresSchoolViolenceInput: admissions.filter((item) => item.schoolViolencePenaltyRequired === true).length,
      requiresAdditionalEligibilityInput: admissions.filter((item) => item.additionalEligibilityRequired === true).length,
    },
    issueCounts: {
      calculationUnverified: unverifiedCalculation.length,
      missingSource: missingSource.length,
      missingRecruitmentCount: missingRecruitment.length,
      zeroRecruitmentCount: zeroRecruitment.length,
      invalidRecruitmentCount: invalidRecruitmentCount.length,
      invalidWeights: invalidWeights.length,
      invalidWeightTotals: invalidWeightTotals.length,
      invalidMultipliers: invalidMultipliers.length,
      invalidFinalScoreBounds: invalidFinalScoreBounds.length,
      invalidBonusRules: invalidBonusRules.length,
      invalidSubjectContributionRounding: invalidSubjectContributionRounding.length,
      invalidConversionTables: invalidConversionTables.length,
      invalidInquiryConversionMaxima: invalidInquiryConversionMaxima.length,
      invalidSourceMetadata: invalidSourceMetadata.length,
      genericSourceUrl: genericSourceUrl.length,
      nonUniversitySourceDomain: nonUniversitySourceDomain.length,
      invalidBenchmarkMetadata: invalidBenchmarkMetadata.length,
      missingEnglishGradeTable: missingEnglishTable.length,
      pendingEnglishGradeTable: pendingEnglishTable.length,
      missingKoreanHistoryTable: missingHistoryTable.length,
      missingInquiryConversionTable: missingInquiryConversion.length,
      pendingInquiryConversionTable: pendingInquiryConversion.length,
      missingSubjectMaximumScores: missingMaximumScores.length,
      pendingSubjectMaximumScores: pendingMaximumScores.length,
      missingComparableBenchmark: missingBenchmark.length,
      untrackedSchoolViolencePolicy: untrackedSchoolViolencePolicy.length,
      invalidSchoolViolencePenaltyCaps: invalidSchoolViolencePenaltyCaps.length,
      invalidSchoolViolencePenaltyRates: invalidSchoolViolencePenaltyRates.length,
      missingMethodNotes: missingMethodNotes.length,
      placeholderDepartments: placeholderDepartments.length,
      duplicateIds: duplicateIds.length,
      integrityErrors: integrityErrors.length,
      requiresStudentRecordEvaluation: admissions.filter((item) => item.studentRecordEvaluationRequired === true).length,
    },
    issues: {
      calculationUnverified: summarize(unverifiedCalculation),
      missingSource: summarize(missingSource),
      missingRecruitmentCount: summarize(missingRecruitment),
      zeroRecruitmentCount: summarize(zeroRecruitment),
      invalidRecruitmentCount: summarize(invalidRecruitmentCount),
      invalidWeights: summarize(invalidWeights),
      invalidWeightTotals: summarize(invalidWeightTotals),
      invalidMultipliers: summarize(invalidMultipliers),
      invalidFinalScoreBounds: summarize(invalidFinalScoreBounds),
      invalidBonusRules: summarize(invalidBonusRules),
      invalidSubjectContributionRounding: summarize(invalidSubjectContributionRounding),
      invalidConversionTables: summarize(invalidConversionTables),
      invalidInquiryConversionMaxima: summarize(invalidInquiryConversionMaxima),
      invalidSourceMetadata: summarize(invalidSourceMetadata),
      genericSourceUrl: genericSourceUrl.map((item) => ({ ...summarize([item])[0], sourceUrl: item.sourceUrl })),
      nonUniversitySourceDomain: nonUniversitySourceDomain.map((item) => ({ ...summarize([item])[0], sourceUrl: item.sourceUrl })),
      invalidBenchmarkMetadata: summarize(invalidBenchmarkMetadata),
      missingEnglishGradeTable: summarize(missingEnglishTable),
      pendingEnglishGradeTable: summarize(pendingEnglishTable),
      missingKoreanHistoryTable: summarize(missingHistoryTable),
      missingInquiryConversionTable: summarize(missingInquiryConversion),
      pendingInquiryConversionTable: summarize(pendingInquiryConversion),
      missingSubjectMaximumScores: summarize(missingMaximumScores),
      pendingSubjectMaximumScores: summarize(pendingMaximumScores),
      missingComparableBenchmark: summarize(missingBenchmark),
      untrackedSchoolViolencePolicy: summarize(untrackedSchoolViolencePolicy),
      invalidSchoolViolencePenaltyCaps: summarize(invalidSchoolViolencePenaltyCaps),
      invalidSchoolViolencePenaltyRates: summarize(invalidSchoolViolencePenaltyRates),
      missingMethodNotes: summarize(missingMethodNotes),
      placeholderDepartments: summarize(placeholderDepartments),
      duplicateIds,
      integrityErrors: summarize(integrityErrors),
      requiresStudentRecordEvaluation: summarize(admissions.filter((item) => item.studentRecordEvaluationRequired === true)),
    },
  });
}
