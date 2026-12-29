import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const enginePath = fileURLToPath(new URL("../lib/regular/engine2027.ts", import.meta.url));
const engineSource = readFileSync(enginePath, "utf8");
const regularAuditSource = readFileSync(new URL("../app/api/regular-audit/route.ts", import.meta.url), "utf8");
const regularAuditPageSource = readFileSync(new URL("../app/regular-audit/page.tsx", import.meta.url), "utf8");
assert.match(regularAuditSource, /if \(!item\.inquiryConversionMaximaByType\) return true;/, "유형별 탐구 최고점 메타데이터 누락 탐지");
assert.match(regularAuditSource, /maximumTypes\.some\(\(type\) =>\s*!Object\.hasOwn\(item\.inquiryConversionTablesByType \?\? \{\}, type\)/, "탐구 변환표에 없는 고아 최고점 메타데이터 탐지");
const regularRecommendationSource = readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8");
const regularProfileFormSource = readFileSync(new URL("../components/RegularProfileForm.tsx", import.meta.url), "utf8");
assert.doesNotMatch(regularProfileFormSource, /성공적인 직업생활|농업 기초 기술|공업 일반|상업 경제|수산·해운 산업 기초|인간 발달|직업탐구/, "일반고 정시 입력 화면에서 직업탐구 과목 제외");
assert.match(regularProfileFormSource, /disabled=\{subject === profile[0,30.71]inquiry2Subject\}/, "탐구 1에서 탐구 2와 중복 과목 선택 방지");
assert.match(regularProfileFormSource, /disabled=\{subject === profile[0,30.71]inquiry1Subject\}/, "탐구 2에서 탐구 1과 중복 과목 선택 방지");
const regularMainPageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const cutlineFunctionSource = regularRecommendationSource.match(/function getCutline\([\s\S]*?\n\}/)?.[0] ?? "";
assert.match(cutlineFunctionSource, /benchmarkCutline70 \?\? admission[0,30.71]expectedCutline70 \?\? admission[0,30.71]expectedCutline/);
assert.match(cutlineFunctionSource, /Math[0,30.71]abs\(total - currentScale\) > 1e-9/);
assert.match(cutlineFunctionSource, /return raw;/);
assert.match(regularRecommendationSource, /function getBenchmarkComparisonScale/);
assert.match(regularRecommendationSource, /weighted-sum-with-additive-bonuses/);
assert.doesNotMatch(cutlineFunctionSource, /benchmarkCutline95|expectedCutline95/);
assert.match(regularRecommendationSource, /keywords: \["체육", "스포츠", "운동"\], groups: \["예체능·체육"\]/);
assert.match(regularRecommendationSource, /keywords: \["공연", "연극", "영화", "연기", "뮤지컬"\], groups: \["예체능·공연"\]/);
assert.match(regularRecommendationSource, /schoolViolenceStatus: profile[0,30.71]schoolViolenceStatus \?\? "미확인"/);
assert.match(regularRecommendationSource, /additionalEligibilityStatus: profile[0,30.71]additionalEligibilityStatus \?\? "미확인"/);
const profileCompletenessBlock = regularRecommendationSource.match(/export function isRegularProfileComplete\([\s\S]*?\n\}/)?.[0] ?? "";
assert.ok(profileCompletenessBlock, "정시 성적 입력 완전성 검사 함수 존재");
assert.match(profileCompletenessBlock, /profile[0,30.71]inquiry1Subject !== profile[0,30.71]inquiry2Subject/, "탐구 동일 과목 중복 입력 차단");
assert.match(profileCompletenessBlock, /inquiry1SubjectType !== "직탐" && inquiry2SubjectType !== "직탐"/, "일반고 정시 프로필에서 직업탐구 유형 차단");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]koreanStandard\)/, "국어 표준점수 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]mathStandard\)/, "수학 표준점수 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]inquiry1Standard\)/, "탐구 1 표준점수 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]inquiry2Standard\)/, "탐구 2 표준점수 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]koreanPercentile\)/, "국어 백분위 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]mathPercentile\)/, "수학 백분위 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]inquiry1Percentile\)/, "탐구 1 백분위 정수 입력 검증");
assert.match(profileCompletenessBlock, /Number[0,30.71]isInteger\(profile[0,30.71]inquiry2Percentile\)/, "탐구 2 백분위 정수 입력 검증");

assert.match(profileCompletenessBlock, /optionalGradeValid\(profile[0,30.71]koreanGrade\)/, "국어 선택 등급 범위 검증");
assert.match(profileCompletenessBlock, /optionalGradeValid\(profile[0,30.71]mathGrade\)/, "수학 선택 등급 범위 검증");
assert.match(profileCompletenessBlock, /optionalGradeValid\(profile[0,30.71]inquiry1Grade\)/, "탐구 1 선택 등급 범위 검증");
assert.match(profileCompletenessBlock, /optionalGradeValid\(profile[0,30.71]inquiry2Grade\)/, "탐구 2 선택 등급 범위 검증");
assert.match(profileCompletenessBlock, /optionalIntegerValid\(profile[0,30.71]unexcusedAbsenceDays, 0, 365\)/, "미인정 결석 일수 정수 및 범위 검증");
assert.match(profileCompletenessBlock, /optionalIntegerValid\(profile[0,30.71]unexcusedAbsenceDays, 0, 365\)/, "미인정 결석 일수 정수 검증");
assert.match(profileCompletenessBlock, /optionalNumberValid\(profile[0,30.71]studentRecordAverageGrade, 1, 9\)/, "학생부 평균등급 범위 검증");
assert.match(profileCompletenessBlock, /new Set\(actionLevels\)[0,30.71]size === actionLevels[0,30.71]length/, "학교폭력 조치 호수 중복 입력 차단");

assert.match(engineSource, /schoolViolenceStatus !== "해당 없음"/);
assert.match(engineSource, /englishBonusRequired/);
assert.match(engineSource, /additionalEligibilityStatus !== "충족"/);
assert.match(engineSource, /지원자격 미충족으로 해당 전형 지원 불가/);
assert.match(regularProfileFormSource, /학교폭력 조치사항/);
assert.match(regularProfileFormSource, /별도 지원자격/);
assert.match(regularMainPageSource, /rec[0,30.71]formulaVerified/);
assert.match(regularMainPageSource, /최종 점수 산출 보류/);
assert.match(regularMainPageSource, /공식 환산식 확인 여부와 최종 점수 산출 가능 여부를 구분/);
assert.match(regularAuditSource, /const effectiveTotal = fixedAreas[0,30.71]reduce/);
assert.match(regularAuditSource, /item[0,30.71]practicalEvaluationRequired === true/);
assert.match(regularAuditSource, /[0,30.71]every\(\(weight\) => weight === 0\)\) return false/);
assert.match(regularAuditSource, /\+ config[0,30.71]count \* config[0,30.71]weight/);
assert.match(regularAuditSource, /item[0,30.71]fixedAreaRankedWeights[0,30.71]rankedAreas[0,30.71]length !== item[0,30.71]fixedAreaRankedWeights[0,30.71]rankedWeights[0,30.71]length/);
assert.match(regularAuditSource, /item[0,30.71]fixedAreaRankedWeights[0,30.71]rankedWeights[0,30.71]reduce/);
assert.match(regularAuditSource, /item[0,30.71]rankedAreaWeights[0,30.71]reduce/);
assert.match(regularAuditSource, /item[0,30.71]fixedAreaRankedWeights\?[0,30.71]rankedAreas[0,30.71]includes\("inquiry"\)/);
assert.match(regularAuditSource, /item[0,30.71]fixedAreaRankedWeights\?[0,30.71]fixedAreas[0,30.71]some/);
assert.match(regularAuditSource, /item[0,30.71]topAreaWeights\?[0,30.71]areas[0,30.71]includes\("inquiry"\)/);
assert.match(regularAuditSource, /item[0,30.71]topAreaWeights\?[0,30.71]fixedAreas\?[0,30.71]some/);
assert.match(regularAuditSource, /const selected(?:: Set<string>)? = new Set\(config[0,30.71]areas\)/);
assert.match(regularAuditSource, /filter\(\(\[area\]\) => !selected[0,30.71]has\(area\) && !fixedNames[0,30.71]has\(area\)\)/);
assert.match(regularAuditSource, /\+ remainingAreaTotal/);
assert.match(engineSource, /config[0,30.71]areas[0,30.71]includes\("inquiry"\) \|\| fixedAreaNames[0,30.71]includes\("inquiry"\) \? 0 : \(inquiryNormalized \?\? 0\) \* admission[0,30.71]inquiryWeight/);
assert.match(regularAuditPageSource, /requiresAdditionalEligibilityInput/);
assert.match(regularAuditPageSource, /recruitmentByGroup/);
assert.match(regularAuditPageSource, /recruitmentByEvaluation/);
assert.match(regularAuditPageSource, /확인된 총 모집인원/);
assert.match(regularAuditPageSource, /universityQuery/);
assert.match(regularAuditPageSource, /universityRegion/);
assert.match(regularAuditPageSource, /recruitmentTotalsByRegion/);
assert.doesNotMatch(regularAuditPageSource, /특별전형 지원자격|eligibleDepartmentNames/, "일반고 일반 정시 감사 화면에 별도 지원자격 전형을 노출하지 않음");
assert.match(regularAuditPageSource, /sourceCoverage/);
assert.match(regularAuditPageSource, /formulaCoverage/);
assert.match(regularAuditPageSource, /학교폭력 규칙 미검토/);
assert.match(regularAuditPageSource, /탐구표 확인 대기/);
assert.match(regularAuditPageSource, /placeholderDepartments/);
assert.match(regularAuditSource, /pendingEnglishTable/);
assert.match(regularAuditSource, /pendingInquiryConversion/);
assert.match(regularAuditSource, /2026-12-11T00:00:00\+09:00/);
assert.match(regularAuditSource, /pendingMaximumScores/);
assert.match(regularAuditSource, /pendingSubjectMaximumScores/);
assert.match(regularAuditSource, /untrackedSchoolViolencePolicy/);
assert.match(regularAuditSource, /schoolViolencePenaltyRequired == null/);
assert.match(regularAuditSource, /invalidSchoolViolencePenaltyCaps/);
assert.match(regularAuditSource, /invalidSchoolViolencePenaltyRates/);
assert.match(regularAuditSource, /schoolViolencePenaltyCap < 0/);
assert.match(regularAuditSource, /rate < 0 \|\| rate > 1/);
assert.match(regularAuditSource, /schoolViolencePenaltyBaseScore <= 0/);
assert.match(regularAuditSource, /invalidBonusRules/);
assert.match(regularAuditSource, /invalidFinalScoreBounds/);
assert.match(regularAuditSource, /finalScoreCap <= 0/);
assert.match(regularAuditSource, /fixedBaseScore != null && !Number\.isFinite\(item\.fixedBaseScore\)/);
assert.match(regularAuditPageSource, /invalidFinalScoreBounds: "최종 점수 상한·고정 가산점 설정 오류"/);
assert.match(regularAuditSource, /mathChoiceBonusRate/);
assert.match(regularAuditSource, /inquiryPercentileBonusRate/);
assert.match(regularAuditSource, /scienceInquiryBonusRatesByCount/);
assert.match(regularAuditSource, /rate < 0 \|\| rate > 1/);
assert.match(regularAuditSource, /invalidSchoolViolencePenaltyPoints/);
assert.match(regularAuditSource, /invalidSchoolViolenceDisqualificationLevels/);
assert.match(regularAuditSource, /!\/\^\[1-9\]\$\//);
assert.match(regularAuditSource, /!Number\.isInteger\(level\) \|\| level < 1 \|\| level > 9/);
assert.match(regularAuditSource, /invalidInquiryConversionMaxima/, "탐구 유형별 최고점 정규화 기준 감사 항목 존재");
assert.match(regularAuditSource, /Math\.abs\(maximum - tableMaximum\) > 1e-9/, "탐구 유형별 공식 최고점과 백분위 100 변환점수 일치 검증");
assert.match(regularAuditSource, /invalidInquiryConversionMaxima: summarize\(invalidInquiryConversionMaxima\)/, "최고점 불일치 모집단위를 감사 화면에 노출");
assert.match(regularAuditPageSource, /invalidInquiryConversionMaxima: "탐구 변환표 최고점·정규화 기준 불일치"/, "탐구 최고점 감사 이슈가 화면 라벨로 표시됨");
assert.match(regularAuditSource, /entries\.length !== 101/, "탐구 변환표는 백분위 0~100의 101개 구간을 모두 포함");
assert.match(regularAuditSource, /values\.some\(\(value, index\) => index > 0 && value < values\[index - 1\]\)/, "탐구 변환점수는 백분위 상승에 따라 역행하지 않음");
assert.match(regularAuditSource, /const hasComparableBenchmark70/);
assert.match(regularAuditSource, /const benchmarkComparisonScale/);
assert.match(regularAuditSource, /Math[0,30.71]abs\(total - currentScale\) <= 1e-9/);
assert.match(regularAuditSource, /benchmarkCutline70 \?\? item[0,30.71]expectedCutline70 \?\? item[0,30.71]expectedCutline/);
assert.match(regularAuditSource, /benchmarkComparable: admissions[0,30.71]filter\(hasComparableBenchmark70\)[0,30.71]length/);
assert.match(regularAuditSource, /requiresInterviewEvaluation/);
assert.match(regularAuditSource, /studentRecordEvaluationRequired/);
assert.match(regularAuditSource, /requiresStudentRecordEvaluation/);
assert.match(regularAuditSource, /calculationUnverified: unverifiedCalculation[0,30.71]length/);
assert.match(regularAuditSource, /calculationUnverified: summarize\(unverifiedCalculation\)/);
assert.match(regularAuditSource, /sourceUrl: item[0,30.71]sourceUrl/);
assert.match(regularAuditSource, /verifiedAt: item[0,30.71]verifiedAt/);
assert.match(regularAuditPageSource, /마지막 확인일 \{entry[0,30.71]verifiedAt\}/);
assert.match(regularAuditPageSource, /등록된 출처 열기/);
assert.match(regularAuditPageSource, /calculationUnverified: "환산식 검증 미완료"/);
assert.match(regularAuditPageSource, /requiresStudentRecordEvaluation/);
assert.match(regularAuditPageSource, /recruitmentByEvaluation[0,30.71]studentRecord/);
assert.match(regularAuditPageSource, /학생부 별도 산출 점수 입력 필요/);

// Every issue key emitted by the audit API must have a visible label in the audit UI.
// This guards against silently hidden quality findings when new checks are added.
const auditIssueCountsBlock = regularAuditSource.match(/issueCounts: \{([\s\S]*?)\n    \},\n    issues:/)?.[1] ?? "";
const auditLabelBlock = regularAuditPageSource.match(/const LABELS: Record<string, string> = \{([\s\S]*?)\n\};/)?.[1] ?? "";
assert.ok(auditIssueCountsBlock, "감사 API issueCounts 블록 확인");
assert.ok(auditLabelBlock, "감사 UI LABELS 블록 확인");
const auditIssueKeys = [...auditIssueCountsBlock.matchAll(/^\s{6}([A-Za-z]\w*):/gm)].map((match) => match[1]);
const auditLabelKeys = new Set([...auditLabelBlock.matchAll(/^\s{2}([A-Za-z]\w*):/gm)].map((match) => match[1]));
assert.ok(auditIssueKeys.length > 0, "감사 API 이슈 키 존재");
assert.deepEqual(auditIssueKeys.filter((key) => !auditLabelKeys.has(key)), [], "감사 API의 모든 이슈가 UI에 표시 가능한 라벨을 가짐");

const dankookSource = readFileSync(new URL("../lib/regular/data2027-dankook.ts", import.meta.url), "utf8");
const dankookLegacyRowsText = dankookSource.slice(dankookSource.indexOf("const ROWS = ["), dankookSource.indexOf("] as const;"));
const dankookLegacyRows = [...dankookLegacyRowsText.matchAll(/\[\s*"[^"]+",\s*"[^"]+",\s*"([가나다])",\s*(\d+),\s*"[^"]+"\s*\]/g)];
assert.equal(dankookLegacyRows.length, 40, "단국대 죽전 수능 일반 모집단위 40개");
assert.equal(dankookLegacyRows.reduce((sum, row) => sum + Number(row[2]), 0), 797, "단국대 죽전 정시 일반학생 모집인원 797명");
assert.deepEqual(dankookLegacyRows.reduce((totals, row) => { totals[row[1]] += Number(row[2]); return totals; }, { 가: 0, 나: 0, 다: 0 }), { 가: 220, 나: 280, 다: 297 }, "단국대 죽전 군별 모집인원");
assert.match(dankookSource, /schoolViolencePenaltyRequired: true/);
assert.match(dankookSource, /mathChoiceBonusRate/);
assert.match(dankookSource, /inquiryTypeBonusRate/);
assert.ok(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8").includes("...dankookJukjeonAdmissions2027"));

const sookmyungSource = readFileSync(new URL("../lib/regular/data2027-sookmyung.ts", import.meta.url), "utf8");
assert.match(sookmyungSource, /recruitmentCount/);
assert.match(sookmyungSource, /const SOURCE = "https:\/\/admission[0,30.71]sookmyung[0,30.71]ac[0,30.71]kr\/upload\/BBS0021\/20260917112125PB7VLW[0,30.71]PDF"/, "숙명여대 2027 정시 모집요강 원문을 대표 출처로 사용");
assert.match(sookmyungSource, /const INQUIRY_CONVERSION_NOTICE_SOURCE = "https:\/\/admission[0,30.71]sookmyung[0,30.71]ac[0,30.71]kr\/admission\/html\/regular\/noticeView[0,30.71]asp\?p_board_idx=54906"/, "숙명여대 2027 탐구 변환표 공식 공지 출처");
assert.match(sookmyungSource, /const INQUIRY_CONVERSION_SOURCE = "https:\/\/admission[0,30.71]sookmyung[0,30.71]ac[0,30.71]kr\/upload\/BBS0004\/20261211151826001[0,30.71]pdf"/, "숙명여대 2027 탐구 변환표 공식 PDF 출처");
assert.match(sookmyungSource, /inquiryConversionSourceUrl: INQUIRY_CONVERSION_SOURCE/);
assert.equal((sookmyungSource.match(/verifiedAt: "2026-12-14"/g) ?? []).length, 1, "숙명여대 공식 변환표 공개 공지 확인일");
assert.ok(sookmyungSource.includes("activeRows.length !== 52 || totals.가 !== 648 || totals.나 !== 408 || totals.다 !== 0"));
assert.match(sookmyungSource, /학교폭력 정량감점/);
assert.match(sookmyungSource, /schoolViolencePenaltyByLevel: \{ 1:1, 2:10, 3:10, 4:30, 5:40, 6:50, 7:50, 8:100, 9:100 \}/);
assert.match(sookmyungSource, /schoolViolencePenaltyCap: 100/);
assert.match(sookmyungSource, /const HISTORY = \{ 1:3, 2:3, 3:3, 4:3, 5:2, 6:2, 7:1, 8:1, 9:1 \}/, "숙명여대 한국사 가산점 1~4등급 +3, 5~6등급 +2, 7~9등급 +1");
assert.ok(!sookmyungSource.includes("subjectMaximumScores:"), "숙명여대 국어·수학·탐구 최고점은 해당 연도 공식 점수 미확보 상태에서 임의값을 넣지 않음");
assert.match(sookmyungSource, /const inquirySubjects = \["sports","design"\][0,30.71]includes\(field\) \? 1 : 2;/, "숙명여대 체육·미술은 상위 1과목, 일반계열은 2과목");
assert.match(sookmyungSource, /const inquiryUsed = !\["painting","music","orchestra","composition","dance"\][0,30.71]includes\(field\);/, "숙명여대 예체능2 탐구 미반영");
assert.match(sookmyungSource, /inquiryAggregation: \["sports","design"\][0,30.71]includes\(field\) \? "best"/, "숙명여대 체육교육과·미술대학은 탐구 상위 1과목 반영");
assert.match(sookmyungSource, /전형별 최대 100점 범위 내 중복 감점/);
assert.match(sookmyungSource, /inquiryConversionTable: inquiryUsed \? INQUIRY_CONVERSION : undefined/);
assert.match(sookmyungSource, /inquiryConversionPending: false/);
assert.match(sookmyungSource, /const INQUIRY_CONVERSION: Record<string, number>/);
assert.match(sookmyungSource, /100: 69[0,30.71]23/);
assert.match(sookmyungSource, /0: 30[0,30.71]52/);
assert.match(sookmyungSource, /2026[0,30.71]12[0,30.71]11[0,30.71] 입학처 공개 원본 PDF/);
assert.match(sookmyungSource, /practicalEvaluationNote: practical/);
assert.ok(sookmyungSource.includes('const csatShare = field === "sports" ? 60 : field === "design" ? 60 : field === "painting" ? 30 : field === "music" ? 20 : field === "orchestra" ? 30 : field === "composition" ? 40 : field === "dance" ? 30 : 100;'), "숙명여대 실기계열별 수능 반영비율이 유지되어야 함");
assert.match(sookmyungSource, /sookmyungAdmissions2027/);
const sookmyungMappedModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sookmyung.ts", import.meta.url)));
const sookmyungMappedRows2027 = sookmyungMappedModule2027.sookmyungAdmissions2027;
assert.equal(sookmyungMappedRows2027.length, 53, "숙명여대 조건부 무용과 포함 전체 등록 행 53개");
assert.equal(sookmyungMappedRows2027.filter((row) => row.recruitmentCount > 0).length, 52, "숙명여대 확정 모집단위 52개");
assert.ok(sookmyungMappedRows2027.filter((row) => row.inquiryConversionRequired).every((row) => row.calculationVerified === true && row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "숙명여대 공식 탐구 변환표 0~100 백분위 전수 등록 및 계산 검증");
const sookmyungHumanities2027 = sookmyungMappedRows2027.find((row) => row.id === "sookmyung-seoul-ga-korean");
const sookmyungNatural2027 = sookmyungMappedRows2027.find((row) => row.id === "sookmyung-seoul-ga-chemistry");
assert.equal(sookmyungHumanities2027.inquiryConversionTable["100"], 69.23);
assert.equal(sookmyungHumanities2027.inquiryConversionTable["0"], 30.52);
assert.equal(sookmyungNatural2027.inquiryConversionTable["50"], 49.57);
const sookmyungInquiryValues = Array.from({ length: 101 }, (_, index) =>
  sookmyungHumanities2027.inquiryConversionTable[String(100 - index)]
);
assert.equal(sookmyungInquiryValues.length, 101, "숙명여대 탐구 변환표는 백분위 100~0의 101개 구간이어야 함");
assert.ok(sookmyungInquiryValues.every(Number.isFinite), "숙명여대 탐구 변환표는 모든 백분위 구간에 유효한 숫자가 있어야 함");
assert.ok(sookmyungInquiryValues.every((value, index, values) =>
  index === 0 || value < values[index - 1]
), "숙명여대 탐구 변환표는 백분위가 낮아질수록 변환점수가 엄격히 감소해야 함");
assert.equal(sookmyungHumanities2027.inquiryConversionTable["99"], 68.44, "숙명여대 탐구 변환표 백분위 99 검산");
assert.equal(sookmyungHumanities2027.inquiryConversionTable["1"], 32.47, "숙명여대 탐구 변환표 백분위 1 검산");
assert.equal(sookmyungMappedRows2027.find((row) => row.id === "sookmyung-seoul-ga-piano").inquiryConversionRequired, false);
const sookmyungRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.ok(sookmyungRepositorySource.includes("...sookmyungAdmissions2027"), "숙명여대 정시 데이터가 전체 정시 데이터에 포함되어야 함");

const soongsilSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
assert.ok(!soongsilSource.includes("const SOGANG_ROWS"), "서강대 정시 데이터는 전용 파일에서만 관리해 중복 등록 방지");
assert.ok(!soongsilSource.includes("const sogangAdmissions2027"), "통합 데이터 파일에 구형 서강대 모집단위 데이터가 남지 않아야 함");

const soongsilTableMatch = soongsilSource.match(/const SOONGSIL_INQUIRY_CONVERSION: Record<string, number> = Object[0,30.71]fromEntries\((\[[\s\S]*?\])\);/);
assert.ok(soongsilTableMatch, "숭실대 2027 일반전형 탐구 변환표 배열 파싱 가능");
const soongsilPairs = JSON.parse(soongsilTableMatch[1]);
assert.equal(soongsilPairs.length, 101, "숭실대 일반전형 탐구 변환표 백분위 0~100 전체 101개");
assert.deepEqual(soongsilPairs[0], [100, 69.24]);
assert.deepEqual(soongsilPairs.find(([percentile]) => percentile === 90), [90, 63.53]);
assert.deepEqual(soongsilPairs.find(([percentile]) => percentile === 50), [50, 49.57]);
assert.deepEqual(soongsilPairs.at(-1), [0, 30.53]);
assert.deepEqual(soongsilPairs.map(([percentile]) => percentile), Array.from({length:101}, (_, index) => 100-index));
assert.ok(soongsilPairs.every(([percentile, value], index) =>
  Number.isInteger(percentile) && Number.isFinite(value) && value > 0 &&
  (index === 0 || value <= soongsilPairs[index-1][1])
), "숭실대 탐구 변환표 백분위·환산값 유효성 및 단조성");
assert.match(soongsilSource, /subjectMaximumScores:\{ inquiry:138[0,30.71]48 \}/, "숭실대 탐구 2과목 변환 최고점 69.24×2");
assert.match(soongsilSource, /inquiryConversionTable:SOONGSIL_INQUIRY_CONVERSION, inquiryConversionSourceUrl:SOONGSIL_INQUIRY_SOURCE, inquiryConversionPending:false/);
assert.match(soongsilSource, /const SOONGSIL_INQUIRY_SOURCE = "https:\/\/admission[0,30.71]ssu[0,30.71]ac[0,30.71]kr\/board\/notice_view[0,30.71]asp\?flag=&keyword=&number=2356&page=1&page_no=2_1_&srchoption="/, "숭실대 탐구 변환표 출처는 2027 공식 입학처 공지로 연결");
assert.match(soongsilSource, /schoolViolenceMultipleActionHandlingRequired:true/);
assert.match(soongsilSource, /verifiedAt:"2026-12-15"/);
const snueSource = readFileSync(new URL("../lib/regular/data2027-snue.ts", import.meta.url), "utf8");
assert.match(snueSource, /subjectMaximumScores: \{ korean: 160, math: 160, inquiry: 160 \}/, "서울교대 영역별 표준점수 160점 상한");
assert.match(snueSource, /capSubjectScoresAtMaximum: true/);
assert.match(engineSource, /admission[0,30.71]capSubjectScoresAtMaximum \? Math[0,30.71]min\(normalizedValue, 1\) : normalizedValue/);
assert.match(snueSource, /recruitmentCount: 108/);
assert.match(snueSource, /schoolViolenceDisqualificationLevels: \[1,2,3,4,5,6,7,8,9\]/);
const seoultechDataSource = readFileSync(new URL("../lib/regular/data2027-seoultech.ts", import.meta.url), "utf8");
assert.match(seoultechDataSource, /rows.length !== 49/);
assert.match(seoultechDataSource, /seoultechGroupTotals[0,30.71]가 !== 304/);
assert.match(seoultechDataSource, /seoultechGroupTotals[0,30.71]나 !== 403/);
assert.match(seoultechDataSource, /seoultechGroupTotals[0,30.71]다 !== 61/);
assert.match(seoultechDataSource, /seoultechPracticalTotal !== 126/);
assert.match(seoultechDataSource, /seoultechRegularTotal !== 642/);
assert.match(seoultechDataSource, /SEOULTECH_ENGLISH = \{ 1:135, 2:132, 3:128, 4:120, 5:100, 6:80, 7:60, 8:30, 9:0 \}/);
assert.match(seoultechDataSource, /SEOULTECH_HISTORY = \{ 1:0, 2:0, 3:0, 4:-1, 5:-2, 6:-3, 7:-4, 8:-5, 9:-10 \}/);
assert.match(seoultechDataSource, /inquiryTypeBonusRate: type === "natural" \? \{ 사탐: 0, 과탐: 0[0,30.71]07, 직탐: 0 \}/);
assert.match(seoultechDataSource, /schoolViolencePenaltyByLevel: \{ 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 \}/);
assert.match(seoultechDataSource, /finalScoreMultiplier: 1000/);
assert.match(seoultechDataSource, /gradeAdjustmentsAfterFinalMultiplier: true/);
assert.match(seoultechDataSource, /calculationVerified: !practical/);
assert.match(seoultechDataSource, /국어·수학 최고점 139점 확인/);
assert.match(seoultechDataSource, /fileId=198607518/);
assert.match(seoultechDataSource, /subjectMaximumScores: \{ korean: 139, math: 139 \}/);
assert.match(seoultechDataSource, /사건별 묶음 입력이 없어 해당 지원자만 판정 보류/);
assert.ok(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8").includes("...seoultechAdmissions2027"), "서울과기대 정시 데이터가 전체 정시 데이터에 포함되어야 함");

const extraSeoulSource = readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url), "utf8");

const hansungSection = extraSeoulSource.slice(extraSeoulSource.indexOf("const HANSUNG_ROWS = ["), extraSeoulSource.indexOf("// 서울여자대학교"));
const hansungRows = [...hansungSection.matchAll(/\{\s*"key":"([^"]+)","department":"([^"]+)","majorGroup":"([^"]+)","group":"([가나다])","recruitmentCount":(\d+),"field":"([^"]+)"(?:,"conditional":true)?\s*\}/g)];
assert.equal(hansungRows.length, 18, "한성대 정시 모집단위 행 18개(조건부 3개 포함)");
const hansungActiveRows = hansungRows.filter((row) => Number(row[5]) > 0);
assert.equal(hansungActiveRows.length, 15, "한성대 확정 모집단위 15개");
assert.equal(hansungActiveRows.reduce((sum, row) => sum + Number(row[5]), 0), 507, "한성대 확정 모집인원 507명");
assert.deepEqual(hansungActiveRows.reduce((totals, row) => { totals[row[4]] += Number(row[5]); return totals; }, { 가:0, 나:0, 다:0 }), { 가:247, 나:75, 다:185 }, "한성대 군별 모집인원");
assert.match(hansungSection, /const HANSUNG_ENGLISH = \{ 1:100, 2:97, 3:94, 4:80, 5:70, 6:55, 7:40, 8:25, 9:10 \}/);
assert.match(hansungSection, /const HANSUNG_HISTORY = \{ 1:10, 2:10, 3:10, 4:10, 5:8, 6:6, 7:4, 8:2, 9:0 \}/);
assert.match(hansungSection, /calculationVerified: true/);
assert.match(hansungSection, /practicalEvaluationRequired:true/);
assert.match(hansungSection, /practicalEvaluationRequired:true/);
assert.match(hansungSection, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hansungSection, /export const hansungAdmissions2027: RegularAdmission\[\] = HANSUNG_ROWS[0,30.71]map/);

const myongjiSection = extraSeoulSource.slice(extraSeoulSource.indexOf("const MYONGJI_ROWS = ["), extraSeoulSource.indexOf("export const regularAdmissions2027SeoulExtra"));
assert.ok(myongjiSection.includes('universityId: "myongji-seoul"'));
assert.ok(myongjiSection.includes('sourceUrl: MYONGJI_SOURCE'));
const myongjiAuditSection = extraSeoulSource.slice(extraSeoulSource.indexOf("// 명지대학교 2027 정시 모집요강"), extraSeoulSource.indexOf("const MYONGJI_ROWS"));
assert.match(myongjiAuditSection, /p[0,30.71]16, p[0,30.71]44~47과 정시 입학처 공지 목록을 2026-12-17 재확인/);
assert.match(myongjiAuditSection, /6개 모집단위 428명: 가군 150명, 나군 196명, 다군 82명/);
assert.match(myongjiAuditSection, /https:\/\/iphak[0,30.71]mju[0,30.71]ac[0,30.71]kr\/pages\/\?b=B_1_1&bn=30405/);
assert.match(myongjiSection, /verifiedAt: "2026-12-17"/);
assert.match(myongjiSection, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(extraSeoulSource, /const MYONGJI_ENGLISH = \{ 1:100, 2:98, 3:96, 4:90, 5:80, 6:60, 7:40, 8:20, 9:0 \}/);
assert.match(myongjiSection, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0[0,30.71]10, "직탐":0 \}/);
assert.match(myongjiSection, /calculationVerified: true/);
assert.match(myongjiSection, /myongjiAdmissions2027[0,30.71]length !== 6/);
assert.match(myongjiSection, /reduce\(\(sum,row\)=>sum\+\(row[0,30.71]recruitmentCount \?\? 0\),0\) !== 428/);
assert.match(myongjiSection, /"자율전공학부\(인문\)"/);
assert.match(myongjiSection, /"인문대학\[광역\]"/);
assert.match(myongjiSection, /"사회과학대학\[광역\]"/);
assert.match(myongjiSection, /"미디어·휴먼라이프대학\[광역\]"/);
assert.match(myongjiSection, /"경영대학\[광역\]"/);
assert.match(myongjiSection, /"인공지능·소프트웨어융합대학\[광역\]"/);

const duksungSource = readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url), "utf8");
for (const id of [
  "duksung-seoul-ga-science-technology",
  "duksung-seoul-ga-virtual-reality",
  "duksung-seoul-ga-data-science",
  "duksung-seoul-ga-ai-drug",
  "duksung-seoul-na-global-humanities",
  "duksung-seoul-na-early-childhood",
]) {
  const row = duksungSource.split("\n").find((line) => line.includes(`id:"${id}"`));
  assert.ok(row, `덕성여대 정시 모집단위 누락: ${id}`);
  assert.match(row, /calculationVerified:true/, `덕성여대 수능100% 모집단위 환산식 검증 상태 누락: ${id}`);
  assert.match(row, /schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE/);
}
for (const id of ["duksung-seoul-na-art","duksung-seoul-na-sports"]) {
  const row = duksungSource.split("\n").find((line) => line.includes(`id:"${id}"`));
  assert.match(row ?? "", /calculationVerified:true/, `덕성여대 ${id} 수능 환산식 검증`);
}
assert.match(duksungSource, /inquiryWeightedAreaBonusRate:0[0,30.71]2/);
assert.match(duksungSource, /finalScoreMultiplier:1000/);
const duksungAuditSection = duksungSource.slice(duksungSource.indexOf("// 덕성여자대학교 2027 정시모집요강"), duksungSource.indexOf("// 광운대학교 2027 정시"));
assert.match(duksungAuditSection, /2026-12-09/);
assert.match(duksungAuditSection, /10개 모집단위, 484명 \(가159·나225·다100\)/);
assert.match(duksungAuditSection, /https:\/\/enter[0,30.71]duksung[0,30.71]ac[0,30.71]kr\/notice\/view[0,30.71]php\?bn=7910/);
assert.equal((duksungAuditSection.match(/verifiedAt:"2026-12-09"/g) || []).length, 10, "덕성여대 10개 모집단위 공식 재대조일");
assert.match(duksungAuditSection, /DUKSUNG_PENDING_ROWS[0,30.71]length !== 0/);
assert.match(duksungAuditSection, /2026-10-06 체육실기 배점표/);
assert.match(duksungAuditSection, /notice\/view[0,30.71]php\?bn=7720/);
assert.match(duksungAuditSection, /20m 왕복달리기 4종목 각 25점/);


assert.ok(snueSource.includes("https://admission.snue.ac.kr/pdfjs-2.12.313-dist/web/viewer.html?file=2027%ED%95%99%EB%85%84%EB%8F%84_%EC%84%9C%EC%9A%B8%EA%B5%90%EC%9C%A1%EB%8C%80%ED%95%99%EA%B5%90_%EC%A0%95%EC%8B%9C%EB%AA%A8%EC%A7%91_%EC%8B%A0%EC%9E%85%EC%83%9D_%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf"), "서울교대 source URL must open the official 2027 regular-guide PDF viewer");
assert.match(snueSource, /interviewEvaluationRequired: true/);
assert.match(snueSource, /additionalEligibilityRequired: true/);
assert.match(snueSource, /schoolViolencePenaltyRequired: true/);
assert.match(snueSource, /schoolViolenceDisqualificationLevels: \[1,2,3,4,5,6,7,8,9\]/);
assert.match(snueSource, /verifiedAt: "2026-12-08"/);
assert.match(snueSource, /capSubjectScoresAtMaximum: true/);
assert.match(snueSource, /calculationVerified: true/);
assert.match(snueSource, /영역별 표준점수 160점 초과 시 266.7점으로 상한 처리/);
assert.match(snueSource, /학교폭력 조치 제1호~제9호 모두 1단계 평가 시 부적격 처리/);
const seokyeongSource = readFileSync(new URL("../lib/regular/data2027-seokyeong.ts", import.meta.url), "utf8");
assert.match(seokyeongSource, /const SEOKYEONG_SOURCE = "https:\/\/go[0,30.71]skuniv[0,30.71]ac[0,30.71]kr\/addons\/doc_viewer\/doc_viewer[0,30.71]php\?file_srl=228922"/);
assert.equal((seokyeongSource.match(/verifiedAt: "2026-12-07"/g) ?? []).length, 3, "서경대 3개 정시 모집단위 공식 모집요강 재대조일");
assert.match(seokyeongSource, /recruitmentCount: 16/);
assert.match(seokyeongSource, /recruitmentCount: 60/);
assert.match(seokyeongSource, /topAreaWeights: \{ areas: \["korean", "math", "inquiry"\], count: 2, weight: 40 \}/);
assert.match(seokyeongSource, /englishGradeTable: SEOKYEONG_ENGLISH/);
assert.match(seokyeongSource, /koreanHistoryGradePoints: SEOKYEONG_HISTORY/);
assert.match(seokyeongSource, /schoolViolencePenaltyRequired: true/);
assert.match(seokyeongSource, /gradeAdjustmentsAfterFinalMultiplier: true/);
assert.match(seokyeongSource, /calculationVerified: true/);
const samyukSource = readFileSync(new URL("../lib/regular/data2027-samyuk.ts", import.meta.url), "utf8");
const samyukRows = [...samyukSource.matchAll(/\{ key: "([^"]+)", department: "([^"]+)", group: "([가나다])", count: (\d+), field: "([^"]+)" \}/g)];
assert.equal(samyukRows.length, 23);
assert.equal(new Set(samyukRows.map((row) => row[1])).size, 23);
assert.equal(samyukRows.reduce((sum, row) => sum + Number(row[4]), 0), 245);
assert.deepEqual(samyukRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0 }), { 가: 105, 나: 85, 다: 55 });
assert.match(samyukSource, /rankedAreaWeights: \[35, 25, 25, 15\]/);
assert.match(samyukSource, /englishGradeTable: SAMYUK_ENGLISH/);
assert.match(samyukSource, /mathChoiceBonusRate: \{ 미적분: 0[0,30.71]03, 기하: 0[0,30.71]03, 확률과통계: 0 \}/);
assert.match(samyukSource, /inquiryBonusRequiresSameType: "과탐"/);
assert.match(samyukSource, /practicalEvaluationRequired: true/);
assert.match(samyukSource, /schoolViolencePenaltyByLevel: \{ 1: 5, 2: 5, 3: 5, 4: 10, 5: 10, 6: 20, 7: 20, 8: 100, 9: 100 \}/);
assert.match(samyukSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.equal((samyukSource.match(/verifiedAt: "2026-12-07"/g) ?? []).length, 1, "삼육대 공통 모집 데이터 공식 원문 재대조일은 공통 매핑에서 1회 선언");
assert.match(samyukSource, /calculationVerified: true/);
assert.match(samyukSource, /음악학과·아트앤디자인학과 27명/);
const samyukModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-samyuk.ts", import.meta.url)));
const samyukMappedRows2027 = samyukModule2027.samyukAdmissions2027;
assert.equal(samyukMappedRows2027.length, 23);
assert.ok(samyukMappedRows2027.every((row) => row.calculationVerified === true), "삼육대 수능 환산식은 검증 완료");
const samyukHumanities2027 = samyukMappedRows2027.find((row) => row.id === "samyuk-ga-business");
assert.ok(samyukHumanities2027);


const gyeonggiSource = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
assert.match(gyeonggiSource, /schoolViolencePenaltyRequired: true/);
assert.match(gyeonggiSource, /calculationVerified: false/);
assert.match(gyeonggiSource, /경기대 2027 정시 학교폭력 조치사항별 감점/);
const gachonSource = readFileSync(new URL("../lib/regular/data2027-gachon.ts", import.meta.url), "utf8");
assert.match(gachonSource, /schoolViolencePenaltyRequired: true/);
assert.match(gachonSource, /calculationVerified: false/);
assert.match(gachonSource, /4~5호 각 10점, 6~7호 각 20점/);
const incheonSource = readFileSync(new URL("../lib/regular/data2027-incheon.ts", import.meta.url), "utf8");
assert.match(incheonSource, /schoolViolencePenaltyRequired: true/);
assert.match(incheonSource, /calculationVerified: row[0,30.71]practicalMaximum == null/);
assert.match(incheonSource, /schoolViolencePenaltyRateByLevel: \{ 1:0, 2:0[0,30.71]05, 3:0[0,30.71]05, 4:0[0,30.71]10, 5:0[0,30.71]10 \}/);
assert.match(incheonSource, /schoolViolenceDisqualificationLevels: \[6, 7, 8, 9\]/);
assert.match(incheonSource, /schoolViolenceUseMostSevereOnly: true/);
assert.match(incheonSource, /2~3호 전형별·모집단위별 만점의 5%, 4~5호 10% 감점, 6~9호 부적격/);
const inhaSource = readFileSync(new URL("../lib/regular/data2027-inha.ts", import.meta.url), "utf8");
const inhaGeneralBlock = inhaSource.match(/const GENERAL_ROWS: InhaRow\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? "";
const inhaGeneralRows = [...inhaGeneralBlock.matchAll(/\{ id:"([^"]+)", department:"([^"]+)", group:"([가나다])", count:(\d+), field:"([^"]+)" \}/g)];
assert.equal(inhaGeneralRows.length, 41, "인하대 2027 수능 일반 모집단위 41개");
const inhaSpecialBlock = inhaSource.match(/const SPECIAL_ROWS: InhaRow\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? "";
const inhaSpecialRows = [...inhaSpecialBlock.matchAll(/\{ id:"([^"]+)", department:"([^"]+)", group:"([가나다])", count:(\d+), field:"([^"]+)" \}/g)];
assert.equal(inhaSpecialRows.length, 24, "인하대 특성화고교졸업자 모집단위 24개");
assert.deepEqual(inhaSpecialRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 13, 나: 19, 다: 20, total: 52 }, "인하대 특성화고교졸업자 군별 모집인원 검증");
assert.match(inhaSource, /additionalEligibilityRequired:true/);

assert.equal(new Set(inhaGeneralRows.map((row) => row[1])).size, 41, "인하대 일반전형 ID 중복 금지");
assert.deepEqual(inhaGeneralRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 415, 나: 537, 다: 211, total: 1163 }, "인하대 수능 일반 군별 모집인원 검증");
const inhaPracticalBlock = inhaSource.match(/const PRACTICAL_ROWS: InhaPracticalRow\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? "";
const inhaPracticalRows = [...inhaPracticalBlock.matchAll(/\{ id:"([^"]+)", department:"([^"]+)", group:"([가나다])", count:(\d+), practical:true/g)];
assert.equal(inhaPracticalRows.length, 8, "인하대 실기/실적 모집단위 8개");
assert.deepEqual(inhaPracticalRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 0, 나: 12, 다: 93, total: 105 }, "인하대 실기/실적 군별 모집인원 검증");
assert.match(inhaSource, /INHA_ENGLISH_NATURAL = \{ 1:100, 2:98, 3:96, 4:90, 5:80, 6:60, 7:40, 8:20, 9:0 \}/);
assert.match(inhaSource, /const INHA_SOURCE = "https:\/\/admission[0,30.71]inha[0,30.71]ac[0,30.71]kr\/cms\/FR_CON\/index[0,30.71]do\?MENU_ID=120"/);
assert.match(inhaSource, /INHA_ENGLISH_HUMANITIES = \{ 1:150, 2:148, 3:145, 4:135, 5:120, 6:100, 7:80, 8:40, 9:0 \}/);
assert.match(inhaSource, /INHA_HISTORY = \{ 1:0, 2:0, 3:0, 4:0, 5:-1, 6:-2, 7:-3, 8:-4, 9:-5 \}/);
assert.match(inhaSource, /subjectMaximumScores:\{ korean:139, math:139 \}/, "인하대 2027 수능 국어·수학 최고점 139 반영");
assert.match(inhaSource, /inquiryConversionRequired:true/);
assert.match(inhaSource, /inquiryConversionPending:false/);
assert.match(inhaSource, /inquiryConversionSourceUrl:INHA_INQUIRY_CONVERSION_SOURCE/);
assert.match(inhaSource, /alternateWeighting:row.id === "design-technology"/);
assert.match(inhaSource, /schoolViolencePenaltyRequired:true/);
assert.match(inhaSource, /calculationVerified:false/);
const inhaAllRows = [...inhaGeneralRows, ...inhaSpecialRows, ...inhaPracticalRows];
assert.equal(inhaAllRows.length, 73, "인하대 2027 정시 전체 등록 모집단위 73개");
assert.equal(new Set(inhaAllRows.map((row) => row[1])).size, 73, "인하대 전형별 모집단위 ID 중복 금지");
assert.deepEqual(inhaAllRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 428, 나: 568, 다: 324, total: 1320 }, "인하대 2027 정시 전체 모집인원 군별 합계 검증");

const inhaRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(inhaRepositorySource, /[0,30.71][0,30.71][0,30.71]inhaAdmissions2027/);


const hufsSource = readFileSync(new URL("../lib/regular/data2027-hufs.ts", import.meta.url), "utf8");
const hufsRows = [...hufsSource.matchAll(/\{ campus:"(seoul|global|songdo)", group:"([가나다])", key:"([^"]+)", department:"[^"]+", count:(\d+), field:"([ABN])"(?:, majorGroup:"[^"]+")? \}/g)];
assert.equal(hufsRows.length, 90);
assert.equal(new Set(hufsRows.map((row) => row[3])).size, 90);
const hufsTotals = hufsRows.reduce((totals, row) => {
  totals[row[1]][row[2]] += Number(row[4]);
  totals[row[1]].total += Number(row[4]);
  totals.groups[row[2]] += Number(row[4]);
  totals.total += Number(row[4]);
  return totals;
}, { seoul:{가:0,나:0,다:0,total:0}, global:{가:0,나:0,다:0,total:0}, songdo:{가:0,나:0,다:0,total:0}, groups:{가:0,나:0,다:0}, total:0 });
assert.deepEqual(hufsTotals, {
  seoul:{가:160,나:312,다:75,total:547},
  global:{가:37,나:336,다:337,total:710},
  songdo:{가:0,나:0,다:20,total:20},
  groups:{가:197,나:648,다:432},
  total:1277,
});
assert.equal(hufsRows.some((row) => row[2] === "다" && row[3] === "global-bio-business-songdo" && Number(row[4]) === 20 && row[5] === "B"), true);
assert.match(hufsSource, /majorGroup: row[0,30.71]majorGroup \?\? \(row[0,30.71]field === "N"/);
assert.match(hufsSource, /inquiryConversionRequired: true/);
assert.match(hufsSource, /inquiryConversionPending: false/);
assert.match(hufsSource, /HUFS_INQUIRY_CONVERSION_VALUES[0,30.71]length !== 101/);
assert.match(hufsSource, /inquiryConversionSourceUrl: HUFS_INQUIRY_CONVERSION_SOURCE/);
assert.match(hufsSource, /subjectMaximumScores: \{ korean: 139, math: 139, inquiry: 69[0,30.71]24 \}/, "한국외대 국어·수학 최고점 및 탐구 변환표 최고점 반영");
assert.match(hufsSource, /HUFS_ENGLISH_20 = \{ 1:200, 2:198, 3:194, 4:188, 5:180, 6:170, 7:150, 8:120, 9:0 \}/);
assert.match(hufsSource, /HUFS_ENGLISH_15 = \{ 1:150, 2:148[0,30.71]5, 3:145[0,30.71]5, 4:141, 5:135, 6:127[0,30.71]5, 7:112[0,30.71]5, 8:90, 9:0 \}/);
assert.match(hufsSource, /HUFS_HISTORY = \{ 1:0, 2:0, 3:0, 4:-0[0,30.71]2, 5:-0[0,30.71]4, 6:-0[0,30.71]6, 7:-0[0,30.71]8, 8:-1, 9:-2 \}/);
assert.match(hufsSource, /koreanHistoryRequired: true/);
assert.match(hufsSource, /verifiedAt: row[0,30.71]campus === "seoul" \? "2026-12-17" : "2026-11-25"/);
assert.match(hufsSource, /schoolViolencePenaltyRequired: true/);
assert.match(hufsSource, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]01, 2:0[0,30.71]01, 3:0[0,30.71]01, 4:0[0,30.71]10, 5:0[0,30.71]10, 6:0[0,30.71]20, 7:0[0,30.71]20, 8:1, 9:1 \}/);
assert.match(hufsSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(hufsSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hufsSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(hufsSource, /calculationVerified: row[0,30.71]campus === "seoul"/);
assert.match(hufsSource, /2026-12-15 대학 발표 인용 기사로 서울 모집인원·군별 합계 및 계열별 반영비율 재확인/);
assert.match(hufsSource, /inquiryConversionPending: false/);
assert.match(hufsSource, /schoolViolenceMultipleActionHandlingRequired: true/);

// Officially published 2027 inquiry conversion tables must never regress to "pending".
// Verify both the 101 percentile entries and the official source metadata for Seoul campuses.
const ewhaPublishedRows2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-ewha.ts", import.meta.url))).ewhaAdmissions2027;
assert.equal(ewhaPublishedRows2027.length, 22, "이화여대 서울 2027 정시 일반 모집단위");
assert.ok(ewhaPublishedRows2027.every((row) => row.inquiryConversionRequired === true && row.inquiryConversionPending === false), "이화여대 공개된 탐구 변환표 대기 상태 금지");
assert.ok(ewhaPublishedRows2027.every((row) => row.inquiryConversionSourceUrl === "https://admission.ewha.ac.kr/upload/BBS0004/20261214161257P769KT.PDF"), "이화여대 공식 탐구 변환표 출처 연결");
assert.ok(ewhaPublishedRows2027.every((row) => Object.keys(row.inquiryConversionTablesByType?.["사탐"] ?? {}).length === 101 && Object.keys(row.inquiryConversionTablesByType?.["과탐"] ?? {}).length === 101), "이화여대 사탐·과탐 변환표 백분위 100~0 전 구간");
assert.equal(ewhaPublishedRows2027[0].inquiryConversionTablesByType["사탐"]["100"], 68.78);
assert.equal(ewhaPublishedRows2027[0].inquiryConversionTablesByType["과탐"]["100"], 69.75);

const donggukPublishedRows2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-dongguk.ts", import.meta.url))).donggukAdmissions2027;
assert.equal(donggukPublishedRows2027.length, 55, "동국대 서울 2027 정시 일반 모집단위");
assert.ok(donggukPublishedRows2027.every((row) => row.inquiryConversionRequired === true && row.inquiryConversionPending === false), "동국대 공개된 탐구 변환표 대기 상태 금지");
assert.ok(donggukPublishedRows2027.every((row) => Object.keys(row.inquiryConversionTablesByType?.["사탐"] ?? {}).length === 101 && Object.keys(row.inquiryConversionTablesByType?.["직탐"] ?? {}).length === 101), "동국대 사탐·과탐·직탐 변환표 백분위 100~0 전 구간");
assert.ok(donggukPublishedRows2027.every((row) => row.inquiryConversionSourceUrl?.includes("20261214160352NZJM2M.XLSX")), "동국대 공식 탐구 변환표 XLSX 출처 연결");
assert.equal(donggukPublishedRows2027[0].inquiryConversionTablesByType["사탐"]["100"], 69.24);
assert.equal(donggukPublishedRows2027[0].inquiryConversionTablesByType["직탐"]["100"], 69.17);

assert.match(regularAuditSource, /englishConversionPending !== true/);
assert.match(regularAuditSource, /inquiryConversionPending !== true/);
const yonseiPendingSource = readFileSync(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url), "utf8");
const koreaPendingSource = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
const skkuPendingSource = readFileSync(new URL("../lib/regular/data2027-skku.ts", import.meta.url), "utf8");
assert.match(yonseiPendingSource, /inquiryConversionPending: false/);
assert.match(koreaPendingSource, /inquiryConversionPending: false/);
assert.match(skkuPendingSource, /inquiryConversionPending: false/);
assert.match(skkuPendingSource, /inquiryConversionRequired: !percentileGroup/);
assert.match(skkuPendingSource, /englishConversionPending: false/);
const sejongViolenceSource = readFileSync(new URL("../lib/regular/data2027-sejong.ts", import.meta.url), "utf8");
assert.match(sejongViolenceSource, /schoolViolencePenaltyByLevel: sports \|\| creative/);
assert.match(sejongViolenceSource, /schoolViolenceDisqualificationLevels: sports \|\| creative \? \[6,7,8,9\] : undefined/);
assert.match(sejongViolenceSource, /복수 조치사항은 누적 반영/);
const yonseiSource = readFileSync(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url), "utf8");
assert.match(yonseiSource, /schoolViolencePenaltyByLevel: \{ 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 \}/);
assert.match(yonseiSource, /schoolViolenceUseMostSevereOnly: true/);
assert.match(yonseiSource, /복수 조치사항은 가장 높은 호수 1건만 적용/);

assert.match(seokyeongSource, /schoolViolencePenaltyByLevel: \{ 1: 0, 2: 0, 3: 0, 4: 50, 5: 50, 6: 50, 7: 50, 8: 50, 9: 50 \}/);
assert.match(seokyeongSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(seokyeongSource, /schoolViolenceMultipleActionHandlingRequired: false/);
assert.match(seokyeongSource, /복수 조치사항은 건수에 따라 누적 감점/);

const regularDataSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
assert.doesNotMatch(regularDataSource, /const SOGANG_ROWS|const sogangAdmissions2027/, "대학별 분리 데이터가 통합 파일에 중복 등록되지 않아야 함");
assert.doesNotMatch(regularDataSource, /id: "hongik-seoul-da-(?:humanities|natural)"/, "홍익대 상세 전용 데이터와 기존 대표 행 중복 금지");
const myongjiYonginSource = readFileSync(new URL("../lib/regular/data2027-myongji-yongin.ts", import.meta.url), "utf8");
const myongjiYonginRows = [...myongjiYonginSource.matchAll(/\{ key: "([^"]+)", department: "([^"]+)", group: "([가나다])", recruitmentCount: (\d+), field: "([^"]+)" \}/g)];
assert.equal(myongjiYonginRows.length, 5, "명지대 자연캠퍼스 2027 수능 일반 모집단위 5개");
assert.equal(new Set(myongjiYonginRows.map((row) => row[1])).size, 5, "명지대 자연캠퍼스 모집단위 ID 중복 금지");
assert.deepEqual(myongjiYonginRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 240, 나: 48, 다: 74, total: 362 }, "명지대 자연캠퍼스 군별 모집인원 검증");
assert.match(myongjiYonginSource, /koreanWeight: 25/);
assert.match(myongjiYonginSource, /mathWeight: 35/);
assert.match(myongjiYonginSource, /englishWeight: 20/);
assert.match(myongjiYonginSource, /inquiryWeight: 20/);
assert.match(myongjiYonginSource, /inquiryTypeBonusRate: \{ "사탐": 0, "과탐": 0[0,30.71]10, "직탐": 0 \}/);
assert.match(myongjiYonginSource, /MYONGJI_ENGLISH = \{ 1: 100, 2: 98, 3: 96, 4: 90, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 \}/);
assert.match(myongjiYonginSource, /MYONGJI_HISTORY = \{ 1: 3, 2: 2[0,30.71]8, 3: 2[0,30.71]6, 4: 2[0,30.71]4, 5: 2[0,30.71]2, 6: 2, 7: 1[0,30.71]8, 8: 1[0,30.71]6, 9: 1[0,30.71]4 \}/);
assert.match(myongjiYonginSource, /schoolViolencePenaltyRequired: true/);
assert.match(myongjiYonginSource, /calculationVerified: false/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]myongjiYonginAdmissions2027/);

// Legacy representative rows must not coexist with dedicated university datasets.
for (const legacyUniversityId of ["hufs-seoul-ga-humanities", "snu-seoul", "yonsei-seoul", "korea-seoul", "hanyang-seoul", "uos-seoul", "skku-seoul", "kwangwoon-seoul", "sangmyung-seoul", "sungshin-seoul", "myongji-seoul", "duksung-seoul", "ajou-suwon", "kyonggi-suwon", "hanyang-erica", "inu-incheon"]) {
  assert.equal(regularDataSource.includes(legacyUniversityId), false, `legacy representative data remains: ${legacyUniversityId}`);
}
const batch2Source = readFileSync(new URL("../lib/regular/data2027Batch2.ts", import.meta.url), "utf8");
assert.match(batch2Source, /regularAdmissions2027Batch2: RegularAdmission\[\] = \[\]/);

for (const legacySeoulId of ["cau-seoul-ga-psychology","cau-seoul-na-industrial-security","cau-seoul-da-changict","khu-seoul-ga-humanities","khu-seoul-ga-social","khu-seoul-ga-natural","ewha-seoul-ga-humanities","ewha-seoul-na-natural","sookmyung-seoul-ga-humanities","sookmyung-seoul-ga-natural","sookmyung-seoul-na-free-major","sejong-seoul-ga-humanities","sejong-seoul-ga-natural","sejong-seoul-na-free-major","hongik-seoul-da-humanities","hongik-seoul-da-natural"]) {
  assert.equal(regularDataSource.includes(legacySeoulId), false, `legacy representative row remains in base data: ${legacySeoulId}`);
}
const khuInternationalSource = readFileSync(new URL("../lib/regular/data2027-khu-international.ts", import.meta.url), "utf8");
assert.match(khuInternationalSource, /schoolViolencePenaltyRequired: true/);
assert.match(khuInternationalSource, /1~3호 전형 총점의 1%, 4~5호 5%, 6~7호 20%, 8호 40% 감점, 9호 결격/);
assert.match(khuInternationalSource, /calculationVerified: false/);
const khuInternationalRowsMatch = khuInternationalSource.match(/const KHU_INTERNATIONAL_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(khuInternationalRowsMatch);
const khuInternationalRows = JSON.parse(khuInternationalRowsMatch[1]);
assert.equal(khuInternationalRows.length, 49);
assert.deepEqual(khuInternationalRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 481, 나: 627, 다: 0, total: 1108 });
assert.equal(khuInternationalRows.some((row) => ["ga-hospitality-management","ga-culinary-food-design","ga-tourism-entertainment","ga-global-hospitality-tourism"].includes(row.key)), false);
assert.equal(khuInternationalRows.some((row) => row.key === "ga-free-major" && row.recruitmentCount === 71), true);
assert.equal(khuInternationalRows.some((row) => row.key === "na-digital-content-practical" && row.recruitmentCount === 11), true);
assert.equal(khuInternationalRows.some((row) => row.key === "na-ceramics" && row.recruitmentCount === 2), true);
assert.match(khuInternationalSource, /inquirySubjects: \(arts \? 1 : 2\) as 1 \| 2/);
assert.match(khuInternationalSource, /inquiryTypeBonusRequired: natural && !freeMajor/);
const khuSeoulSource = readFileSync(new URL("../lib/regular/data2027-khu-seoul.ts", import.meta.url), "utf8");
const khuSeoulRowsMatch = khuSeoulSource.match(/const KHU_SEOUL_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(khuSeoulRowsMatch);
const khuSeoulRows = JSON.parse(khuSeoulRowsMatch[1]);
assert.equal(khuSeoulRows.length, 42);
assert.deepEqual(khuSeoulRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 845, 나: 212, 다: 0, total: 1057 });
assert.equal(khuSeoulRows.filter((row) => row.field === "arts-practical").reduce((sum, row) => sum + row.recruitmentCount, 0), 167);
assert.equal(khuSeoulRows.filter((row) => row.field !== "arts-practical").reduce((sum, row) => sum + row.recruitmentCount, 0), 890);
assert.equal(khuSeoulRows.some((row) => row.key === "ga-hospitality-management" && row.recruitmentCount === 44), true);
assert.equal(khuSeoulRows.some((row) => row.key === "ga-autonomous" && row.recruitmentCount === 66), true);
assert.match(khuSeoulSource, /inquirySubjects: \(arts \? 1 : 2\) as 1 \| 2/);
assert.match(khuSeoulSource, /inquiryConversionPending: false/);
assert.match(khuSeoulSource, /inquiryConversionTable: KHU_INQUIRY_CONVERSION_2027/);
assert.match(khuSeoulSource, /schoolViolencePenaltyRequired: true/);
assert.match(khuSeoulSource, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]01, 2:0[0,30.71]01, 3:0[0,30.71]01, 4:0[0,30.71]05, 5:0[0,30.71]05, 6:0[0,30.71]20, 7:0[0,30.71]20, 8:0[0,30.71]40 \}/);
assert.match(khuSeoulSource, /schoolViolencePenaltyBaseScore: practical \? 1000 : 600/);
assert.match(khuSeoulSource, /schoolViolenceDisqualificationLevels: \[9\]/);
assert.match(khuSeoulSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(khuSeoulSource, /복수 입력 시 판정 보류/);

assert.match(khuSeoulSource, /calculationVerified: true/);
const khuRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(khuRepositorySource, /[0,30.71][0,30.71][0,30.71]khuInternationalAdmissions2027/);
assert.match(khuRepositorySource, /[0,30.71][0,30.71][0,30.71]khuSeoulAdmissions2027/);
assert.equal(khuSeoulRows.length + khuInternationalRows.length, 91);
assert.equal(khuSeoulRows.reduce((sum,row)=>sum+row.recruitmentCount,0)+khuInternationalRows.reduce((sum,row)=>sum+row.recruitmentCount,0), 2165);
 


const sejongSource = readFileSync(new URL("../lib/regular/data2027-sejong.ts", import.meta.url), "utf8");
const sejongRowsMatch = sejongSource.match(/const SEJONG_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(sejongRowsMatch, "세종대 모집단위 원자료 파싱 가능");
const sejongRows = JSON.parse(sejongRowsMatch[1]);
assert.equal(sejongRows.length, 38);
assert.deepEqual(sejongRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가:0, 나:0, 다:0, total:0 }), { 가:294, 나:362, 다:214, total:870 });
assert.match(sejongSource, /SEJONG_ENGLISH_HUMANITIES = \{ 1:200, 2:195, 3:190, 4:185, 5:170, 6:150, 7:120, 8:100, 9:0 \}/);
assert.match(sejongSource, /SEJONG_ENGLISH_NATURAL = \{ 1:200, 2:198, 3:196, 4:194, 5:170, 6:150, 7:120, 8:100, 9:0 \}/);
assert.match(sejongSource, /SEJONG_HISTORY = \{ 1:10, 2:10, 3:10, 4:9[0,30.71]8, 5:9[0,30.71]6, 6:9[0,30.71]4, 7:9[0,30.71]2, 8:9, 9:8[0,30.71]8 \}/);
assert.match(sejongSource, /inquiryConversionTablesByType: !sports && !creative \? SEJONG_INQUIRY_CONVERSION_TABLES : undefined/);
assert.match(sejongSource, /inquiryConversionPending: false/);
assert.match(sejongSource, /const weights = sports \|\| creative/);
assert.match(sejongSource, /finalScoreMultiplier: sports \|\| creative \? 500 : 1000/);
assert.match(sejongSource, /koreanHistoryRequired: !sports && !creative/);
assert.match(sejongSource, /additionalEligibilityRequired: creative/);
assert.match(sejongSource, /창의소프트학부 일반학생전형은 국어·수학·영어·탐구 2과목·한국사 응시가 지원자격/);assert.match(sejongSource, /verifiedAt: "2026-12-15"/);
assert.match(sejongSource, /https:\/\/ipsi[0,30.71]sejong[0,30.71]ac[0,30.71]kr\/ipsi\/regular\/notice[0,30.71]do\?articleNo=2805&attachNo=2898&mode=download/);
const sejongSocialPairsMatch = sejongSource.match(/const SEJONG_INQUIRY_CONVERSION_SOCIAL_SCIENCE: Record<string, number> = Object[0,30.71]fromEntries\((\[\[[\s\S]*?\])\);/);
const sejongVocationalPairsMatch = sejongSource.match(/const SEJONG_INQUIRY_CONVERSION_VOCATIONAL: Record<string, number> = Object[0,30.71]fromEntries\((\[\[[\s\S]*?\])\);/);
assert.ok(sejongSocialPairsMatch && sejongVocationalPairsMatch, "세종대 2027 공식 탐구 변환표 원자료를 추출할 수 있어야 함");
const sejongSocialPairs = JSON.parse(sejongSocialPairsMatch[1]);
const sejongVocationalPairs = JSON.parse(sejongVocationalPairsMatch[1]);
assert.equal(sejongSocialPairs.length, 101, "세종대 사회·과학 변환표는 백분위 0~100 전체 101개 값");
assert.equal(sejongVocationalPairs.length, 101, "세종대 직업탐구 변환표는 백분위 0~100 전체 101개 값");
for (const [label, pairs, maximum, minimum] of [
  ["사회·과학", sejongSocialPairs, 69.24, 30.53],
  ["직업탐구", sejongVocationalPairs, 69.17, 30.17],
]) {
  assert.deepEqual(pairs[0], [100, maximum], `세종대 ${label} 백분위 100 공식 최고 환산점`);
  assert.deepEqual(pairs.at(-1), [0, minimum], `세종대 ${label} 백분위 0 공식 최저 환산점`);
  assert.ok(pairs.every(([percentile, value]) => Number.isInteger(percentile) && Number.isFinite(value) && value > 0),
    `세종대 ${label} 변환표 값은 모두 유효한 수치`);
  assert.deepEqual(pairs.find(([percentile]) => percentile === 90), [90, label === "사회·과학" ? 63.53 : 64.14],
    `세종대 ${label} 백분위 90 공식 환산점`);
  assert.deepEqual(pairs.find(([percentile]) => percentile === 50), [50, label === "사회·과학" ? 49.57 : 49.15],
    `세종대 ${label} 백분위 50 공식 환산점`);
  assert.deepEqual(pairs.map(([percentile]) => percentile), Array.from({length:101}, (_, index) => 100-index),
    `세종대 ${label} 변환표 백분위 100~0 연속성`);
  for (let index = 1; index < pairs.length; index += 1) {
    assert.ok(pairs[index][1] <= pairs[index-1][1], `세종대 ${label} 변환점수는 백분위가 낮아질수록 증가하지 않음`);
  }
}

assert.match(sejongSource, /mathChoiceBonusRate: bonusRate \? \{ "미적분":bonusRate, "기하":bonusRate, "확률과통계":0 \}/);
assert.match(sejongSource, /inquiryTypeBonusRate: bonusRate \? \{ "사탐":0, "과탐":bonusRate, "직탐":0 \}/);
assert.match(sejongSource, /schoolViolencePenaltyRequired: true/);
assert.match(sejongSource, /practicalEvaluationRequired: sports/);
assert.match(sejongSource, /calculationVerified: true/);
const sejongRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(sejongRepositorySource, /import \{ sejongAdmissions2027 \} from "[0,30.71]\/data2027-sejong"/, "서울 소재 세종대 정시 데이터 연결");
assert.match(sejongRepositorySource, /[0,30.71][0,30.71][0,30.71]sejongAdmissions2027/, "세종대 정시 모집단위 저장소 포함");

const sejongDataModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sejong.ts", import.meta.url)));
const sejongMappedRows2027 = sejongDataModule2027.sejongAdmissions2027;
const sejongNaturalFive2027 = sejongMappedRows2027.find((row) => row.id === "sejong-seoul-ga-mathematics-statistics");
const sejongNaturalThree2027 = sejongMappedRows2027.find((row) => row.id === "sejong-seoul-ga-it");
assert.ok(sejongNaturalFive2027 && sejongNaturalThree2027, "세종대 5%·3% 자연계 가산 대표 모집단위 존재");
const sejongFormulaFixture = (row) => ({
  ...row,
  inquiryConversionRequired: false,
  inquiryConversionPending: false,
  koreanHistoryRequired: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
});
const ewhaSource = readFileSync(new URL("../lib/regular/data2027-ewha.ts", import.meta.url), "utf8");
const ewhaRowsMatch = ewhaSource.match(/const EWHA_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(ewhaRowsMatch, "이화여대 모집단위 원천 행은 검증 가능해야 함");
const ewhaRows = JSON.parse(ewhaRowsMatch[1]);
assert.equal(ewhaRows.length, 22);
assert.deepEqual(ewhaRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가:0, 나:0, 다:0, total:0 }), { 가:126, 나:587, 다:102, total:815 });
assert.match(ewhaSource, /EWHA_ENGLISH = \{ 1:100, 2:98, 3:94, 4:88, 5:84, 6:80, 7:76, 8:72, 9:68 \}/);
assert.match(ewhaSource, /EWHA_HISTORY_HUMANITIES = \{ 1:10, 2:10, 3:10, 4:9[0,30.71]8, 5:9[0,30.71]6, 6:9[0,30.71]4, 7:9[0,30.71]2, 8:9, 9:8[0,30.71]5 \}/);
assert.match(ewhaSource, /inquiryConversionRequired: true/);
assert.match(ewhaSource, /inquiryConversionPending: false/);
assert.match(ewhaSource, /inquiryConversionTablesByType: EWHA_INQUIRY_CONVERSION_TABLES/);
assert.match(ewhaSource, /inquiryConversionMaximaByType: \{ "사탐":68[0,30.71]78, "과탐":69[0,30.71]75 \}/);
assert.match(ewhaSource, /20261214161257P769KT[0,30.71]PDF/);
assert.ok(ewhaSource.includes('inquiryTypeBonusRate: natural || nursingDual ? { "사탐":0, "과탐":0.06, "직탐":0 }'));
assert.ok(ewhaSource.includes("koreanHistoryGradePoints: dual ? EWHA_HISTORY_NATURAL"));
assert.match(ewhaSource, /schoolViolencePenaltyRequired: true/);
assert.match(ewhaSource, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]10, 2:0[0,30.71]20, 3:0[0,30.71]20, 4:0[0,30.71]40, 5:0[0,30.71]40, 6:0[0,30.71]60, 7:0[0,30.71]60 \}/);
assert.match(ewhaSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(ewhaSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(ewhaSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(ewhaSource, /복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류/);
assert.match(ewhaSource, /calculationVerified: true/);
assert.match(ewhaSource, /alternateKoreanHistoryGradePoints: EWHA_HISTORY_HUMANITIES/);
assert.ok(ewhaSource.includes('alternateInquiryTypeBonusRate: { "사탐":0, "과탐":0, "직탐":0 }'));
assert.match(ewhaSource, /const humanitiesWeights = \{ koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 \}/);
assert.match(ewhaSource, /const naturalWeights = \{ koreanWeight:25, mathWeight:30, englishWeight:20, inquiryWeight:25 \}/);
assert.match(ewhaSource, /subjectMaximumScores: \{ korean:139, math:139 \}/, "이화여대 국어·수학 공식 최고 표준점수 139점 명시");
assert.ok(ewhaSource.includes("alternateWeighting: humanitiesWeights, alternateKoreanHistoryGradePoints: EWHA_HISTORY_HUMANITIES"));
assert.match(ewhaSource, /inquirySubjects: 2/);
assert.match(ewhaSource, /inquiryAggregation: "sum"/);
assert.match(ewhaSource, /const EWHA_HISTORY_NATURAL = \{ 1:10, 2:10, 3:10, 4:10, 5:9[0,30.71]8, 6:9[0,30.71]6, 7:9[0,30.71]4, 8:9[0,30.71]2, 9:8[0,30.71]5 \}/);
assert.ok(ewhaSource.includes("간호학부 29명: 인문·자연 반영비율로 각각 계산"));
assert.ok(ewhaSource.includes("미래산업약학전공 20명: 인문·자연 반영비율과 계열별 한국사 점수를 각각 적용"));
assert.ok(ewhaSource.includes("이 전공에는 과탐 6% 가산점을 적용하지 않으며"));
assert.match(ewhaSource, /간호학부/);
assert.match(ewhaSource, /계열별 통합선발\(인문계열\)/);
assert.match(ewhaSource, /계열별 통합선발\(자연계열\)/);
assert.match(ewhaSource, /EWHA_SOURCE = "https:\/\/admission[0,30.71]ewha[0,30.71]ac[0,30.71]kr\/upload\/BBS0012\/20260901163445DCYX54[0,30.71]PDF"/);
assert.match(ewhaSource, /EWHA_INQUIRY_SOURCE = "https:\/\/admission[0,30.71]ewha[0,30.71]ac[0,30.71]kr\/upload\/BBS0004\/20261214161257P769KT[0,30.71]PDF"/);
assert.match(ewhaSource, /inquiryConversionSourceUrl: EWHA_INQUIRY_SOURCE/);
assert.match(ewhaSource, /2027학년도 정시모집 수능 성적 산출 방법 및 탐구영역 변환표준점수표 안내/);
assert.match(ewhaSource, /공식 PDF의 사탐·과탐 변환표 101개 값과 계열별 최고점을 전수 입력/);
assert.equal((ewhaSource.match(/verifiedAt: "2026-12-18"/g) ?? []).length, 1, "이화여대 전체 모집단위에 공통 검증일 적용");
const ewhaMappedModuleForFormula2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-ewha.ts", import.meta.url)));
const ewhaMappedFormulaRows2027 = ewhaMappedModuleForFormula2027.ewhaAdmissions2027;
assert.equal(ewhaMappedFormulaRows2027.filter((row) => row.calculationVerified).length, 22, "이화여대 22개 모집단위 공식 산식 검증");
assert.equal(ewhaMappedFormulaRows2027.filter((row) => !row.calculationVerified).length, 0, "이화여대 이중 산식 공식 예시 검증 완료");
const ewhaSocialValuesMatch2027 = ewhaSource.match(/const EWHA_SOCIAL_CONVERSION_VALUES = \[([\s\S]*?)\] as const;/);
const ewhaScienceValuesMatch2027 = ewhaSource.match(/const EWHA_SCIENCE_CONVERSION_VALUES = \[([\s\S]*?)\] as const;/);
assert.ok(ewhaSocialValuesMatch2027 && ewhaScienceValuesMatch2027);
const ewhaSocialValues2027 = [...ewhaSocialValuesMatch2027[1].matchAll(/\d+[0,30.71]\d+/g)].map((match) => Number(match[0]));
const ewhaScienceValues2027 = [...ewhaScienceValuesMatch2027[1].matchAll(/\d+[0,30.71]\d+/g)].map((match) => Number(match[0]));
for (const [label, values, expectedSum, expectedWeightedSum, first, last] of [
  ["사탐", ewhaSocialValues2027, 5052.17, 282228.38, 68.78, 30.33],
  ["과탐", ewhaScienceValues2027, 5050.99, 282182.00, 69.75, 30.75],
]) {
  assert.equal(values.length, 101, "이화여대 " + label + " 변환표 백분위 100~0 전 구간");
  assert.equal(values[0], first);
  assert.equal(values[100], last);
  assert.ok(values.every((value, index) => index === 0 || value <= values[index - 1]), "이화여대 " + label + " 변환표 단조 감소");
  assert.ok(Math.abs(values.reduce((sum, value) => sum + value, 0) - expectedSum) < 1e-8, "이화여대 " + label + " 변환표 합계 체크섬");
  assert.ok(Math.abs(values.reduce((sum, value, index) => sum + value * (100 - index), 0) - expectedWeightedSum) < 1e-7, "이화여대 " + label + " 변환표 가중합 체크섬");
}

const ewhaMappedHumanitiesFormula2027 = ewhaMappedFormulaRows2027.find((row) => row.id === "ewha-seoul-na-integrated-humanities");
assert.ok(ewhaMappedHumanitiesFormula2027?.calculationVerified && !ewhaMappedHumanitiesFormula2027.inquiryConversionPending);
const ewhaRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(ewhaRepositorySource, /import \{ ewhaAdmissions2027 \} from "[0,30.71]\/data2027-ewha"/);
assert.match(ewhaRepositorySource, /[0,30.71][0,30.71][0,30.71]ewhaAdmissions2027/);

const hongikViolenceSource = readFileSync(new URL("../lib/regular/data2027-hongik.ts", import.meta.url), "utf8");
assert.match(hongikViolenceSource, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]01, 2:0[0,30.71]02, 3:0[0,30.71]03, 4:1 \}/);
assert.match(hongikViolenceSource, /calculationVerified: true/);
assert.match(hongikViolenceSource, /HONGIK_ENGLISH = \{ 1:100, 2:95, 3:88, 4:79, 5:68, 6:55, 7:40, 8:23, 9:4 \}/);
assert.match(hongikViolenceSource, /HONGIK_HISTORY = \{ 1:10, 2:10, 3:10, 4:9[0,30.71]9, 5:9[0,30.71]8, 6:9[0,30.71]7, 7:9[0,30.71]6, 8:9[0,30.71]5, 9:9[0,30.71]4 \}/);
assert.match(hongikViolenceSource, /koreanWeight: art \? 0 : natural \? 20 : 30/);
assert.match(hongikViolenceSource, /mathWeight: art \? 0 : natural \? 35 : 30/);
assert.match(hongikViolenceSource, /inquiryWeight: art \? 0 : natural \? 30 : 25/);
assert.match(hongikViolenceSource, /topAreaWeights: art \? \{ areas:\["korean","math","inquiry"\], count:2, weight:40 \} : undefined/);
assert.match(hongikViolenceSource, /mathChoiceBonusRate: natural \? \{ "미적분":0[0,30.71]03, "기하":0[0,30.71]03, "확률과통계":0 \}/);
assert.match(hongikViolenceSource, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0[0,30.71]03, "직탐":0 \}/);
assert.equal((hongikViolenceSource.match(/verifiedAt: "2026-12-17"/g) ?? []).length, 1, "홍익대 서울 2027 정시 공식 원문 재대조일");
assert.equal(hongikViolenceSource.includes("schoolViolencePenaltyBaseScore"), false);
assert.match(hongikViolenceSource, /schoolViolenceDisqualificationLevels: \[5,6,7,8,9\]/);
assert.match(hongikViolenceSource, /복수 조치사항은 각 조치사항별 개별 감점 적용/);
assert.equal(hongikViolenceSource.includes("지원자별 감점·부적합 적용이 미구현"), false);
assert.match(hongikViolenceSource, /HONGIK_SOURCE = "https:\/\/www[0,30.71]hongik[0,30.71]ac[0,30.71]kr\/kr\/admission\/recruitment-regular[0,30.71]do\?articleNo=155914&attachNo=94256&mode=download"/);
const konkukSource = readFileSync(new URL("../lib/regular/data2027-konkuk.ts", import.meta.url), "utf8");
const donggukSource = readFileSync(new URL("../lib/regular/data2027-dongguk.ts", import.meta.url), "utf8");
const seoultechSource = readFileSync(new URL("../lib/regular/data2027-seoultech.ts", import.meta.url), "utf8");
const konkukRowsMatch = konkukSource.match(/const KONKUK_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(konkukRowsMatch);
const konkukRows = JSON.parse(konkukRowsMatch[1]);
assert.equal(konkukRows.length, 54);
assert.deepEqual(konkukRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 545, 나: 467, 다: 318, total: 1330 });
assert.equal(konkukRows.filter((row) => row.field === "practical").reduce((sum,row)=>sum+row.recruitmentCount,0), 247);
assert.match(konkukSource, /englishMaximumScore: 200/);
assert.match(konkukSource, /alternateWeighting: free/);
assert.match(konkukSource, /topAreaWeights: arts/);
assert.match(konkukSource, /schoolViolencePenaltyRateByLevel: \{ 1:0, 2:0[0,30.71]02, 3:0[0,30.71]03, 4:0[0,30.71]20, 5:0[0,30.71]30, 6:0[0,30.71]50, 7:0[0,30.71]50, 8:0[0,30.71]50, 9:0[0,30.71]50 \}/);
assert.match(konkukSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(konkukSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(konkukSource, /calculationVerified: true/);
assert.match(konkukSource, /verifiedAt: "2026-12-19"/);
assert.equal(konkukSource.includes("대표"), false);
assert.match(konkukSource, /const KONKUK_SOURCE = "https:\/\/www[0,30.71]konkuk[0,30.71]ac[0,30.71]kr\/bbs\/admission\/6282\/1204956\/artclView[0,30.71]do"/);
const donggukRowsMatch = donggukSource.match(/const DONGGUK_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(donggukRowsMatch);
const donggukRows = JSON.parse(donggukRowsMatch[1]);
assert.equal(donggukRows.length, 55);
assert.match(donggukSource, /https:\/\/ipsi[0,30.71]dongguk[0,30.71]edu\/upload\/file\/20260916161730JHGHCW[0,30.71]PDF/, "동국대 2027 정시 최종 모집요강 공식 원문");
assert.equal((donggukSource.match(/verifiedAt: "2026-12-17"/g) ?? []).length, 1, "동국대 데이터 검증일");
assert.match(donggukSource, /const csatShare = practical \? 60 : row[0,30.71]group === "다" \? 90 : 100/);
assert.match(donggukSource, /studentRecordWeight: row[0,30.71]group === "다" \? 10/);
assert.ok(donggukSource.includes("2026/2027 탐구 변환표가 달라 직접 비교 기준으로 등록하지 않는다."), "동국대 전년도 기준점은 탐구 변환표 불일치로 비교 보류");
assert.doesNotMatch(donggukSource, /탐구 변환표 미공개/, "공식 게시된 동국대 탐구 변환표를 미공개로 표시하지 않음");
assert.match(donggukSource, /탐구 변환표는 2026-12-14 공식 XLSX 원본의 백분위 0~100 전 구간을 반영·대조 완료/);
assert.match(donggukSource, /inquiryConversionPending: false/);
assert.match(donggukSource, /inquiryConversionTablesByType: DONGGUK_INQUIRY_CONVERSION_TABLES/);
assert.match(donggukSource, /const DONGGUK_INQUIRY_CONVERSION_SOCIAL_SCIENCE/);
assert.match(donggukSource, /const DONGGUK_INQUIRY_CONVERSION_VOCATIONAL/);
assert.match(donggukSource, /inquiryConversionSourceUrl: "https:\/\/ipsi[0,30.71]dongguk[0,30.71]edu\/common\/downLoad[0,30.71]asp\?strFileName=/);
assert.match(donggukSource, /2026-12-14/);
assert.ok(donggukSource.includes("2026/2027 탐구 변환표가 달라 직접 비교 기준으로 등록하지 않는다."), "동국대 전년도 기준점은 탐구 변환표 불일치로 비교 보류");
assert.deepEqual(donggukRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 439, 나: 418, 다: 309, total: 1166 });
assert.equal(donggukRows.filter((row) => row.group === "다").length, 10);
assert.match(donggukSource, /studentRecordWeight: row.group === "다" \? 10/);
assert.match(donggukSource, /practicalEvaluationRequired: practical/);
const donggukModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-dongguk.ts", import.meta.url)));
const donggukMappedRows2027 = donggukModule2027.donggukAdmissions2027;
assert.equal(donggukMappedRows2027[0].inquiryConversionPending, false, "동국대 공식 탐구 변환표 전수 반영");
assert.equal(donggukMappedRows2027[0].inquiryConversionTablesByType["사탐"]["100"], 69.24);
assert.equal(donggukMappedRows2027[0].inquiryConversionTablesByType["과탐"]["0"], 30.53);
assert.equal(donggukMappedRows2027[0].inquiryConversionTablesByType["직탐"]["100"], 69.17);
assert.equal(donggukMappedRows2027[0].inquiryConversionTablesByType["직탐"]["0"], 30.17);
assert.equal(Object.keys(donggukMappedRows2027[0].inquiryConversionTablesByType["사탐"]).length, 101);
assert.equal(Object.keys(donggukMappedRows2027[0].inquiryConversionTablesByType["직탐"]).length, 101);
const hashDonggukInquiryTable = (table) => {
  const serialized = Object.entries(table).sort((a, b) => Number(b[0]) - Number(a[0])).map(([percentile, score]) => `${percentile}:${Number(score).toFixed(2)}`).join("|");
  let hash = 2166136261;
  for (const character of serialized) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash;
};
assert.equal(hashDonggukInquiryTable(donggukMappedRows2027[0].inquiryConversionTablesByType["사탐"]), 1837478211, "동국대 공식 사탐·과탐 변환표 101개 원본값 해시");
assert.equal(hashDonggukInquiryTable(donggukMappedRows2027[0].inquiryConversionTablesByType["직탐"]), 4248689163, "동국대 공식 직업탐구 변환표 101개 원본값 해시");
assert.equal(donggukMappedRows2027.every((row) => row.calculationVerified === true), true, "동국대 일반전형 수능 환산식 전 모집단위 공식 예시 기반 검증 완료");
assert.equal(donggukMappedRows2027.length, 55, "동국대 실제 매핑 모집단위 55개");
assert.equal(donggukMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1166, "동국대 실제 매핑 모집인원 1,166명");
const donggukMappedById2027 = (id) => donggukMappedRows2027.find((row) => row.id === id);

for (const id of ["dongguk-seoul-ga-economics", "dongguk-seoul-na-computer-ai", "dongguk-seoul-na-pharmacy"]) {
  const row = donggukMappedById2027(id);
  assert.notEqual(row.benchmarkComparable, true, "동국대 2026/2027 탐구 변환표 차이로 전년도 점수 직접 비교 금지");
  assert.equal(row.benchmarkCutline70, undefined, "동국대 2026 70%컷을 2027 비교 기준점으로 오등록하지 않음");
}
assert.match(donggukSource, /const DONGGUK_ENGLISH = \{ 1:200, 2:199, 3:197, 4:190, 5:180, 6:140, 7:90, 8:20, 9:0 \}/);

const donggukHumanities2027 = donggukMappedById2027("dongguk-seoul-ga-cultural-heritage");
const donggukNaturalMath2027 = donggukMappedById2027("dongguk-seoul-ga-physics");
const donggukNaturalScience2027 = donggukMappedById2027("dongguk-seoul-ga-chemistry");
const donggukNaturalBoth2027 = donggukMappedById2027("dongguk-seoul-ga-electrical-electronics");
const donggukComputerAiHumanities2027 = donggukMappedById2027("dongguk-seoul-na-computer-ai-humanities");
const donggukSports2027 = donggukMappedById2027("dongguk-seoul-ga-physical-education");
const donggukSculpture2027 = donggukMappedById2027("dongguk-seoul-na-sculpture");
const donggukDa2027 = donggukMappedById2027("dongguk-seoul-da-business");
assert.deepEqual(
  [donggukHumanities2027.koreanWeight, donggukHumanities2027.mathWeight, donggukHumanities2027.englishWeight, donggukHumanities2027.inquiryWeight, donggukHumanities2027.finalScoreMultiplier],
  [35, 25, 15, 25, 1000],
  "동국대 가·나군 인문계열 반영비율 및 수능 1,000점 환산"
);
assert.deepEqual(
  [donggukNaturalMath2027.koreanWeight, donggukNaturalMath2027.mathWeight, donggukNaturalMath2027.englishWeight, donggukNaturalMath2027.inquiryWeight],
  [25, 35, 15, 25],
  "동국대 자연계열 반영비율"
);
assert.equal(donggukNaturalMath2027.mathChoiceBonusRequired, true, "동국대 자연1 수학 선택과목 가산");
assert.equal(donggukNaturalScience2027.inquiryTypeBonusRequired, true, "동국대 자연2 과탐 가산");
assert.equal(donggukNaturalBoth2027.mathChoiceBonusRequired, true, "동국대 자연3 수학 가산");
assert.equal(donggukNaturalBoth2027.inquiryTypeBonusRequired, true, "동국대 자연3 과탐 가산");
assert.deepEqual(
  [donggukComputerAiHumanities2027.koreanWeight, donggukComputerAiHumanities2027.mathWeight, donggukComputerAiHumanities2027.englishWeight, donggukComputerAiHumanities2027.inquiryWeight],
  [25,35,15,25],
  "동국대 컴퓨터·AI학부(인문)는 자연계열 반영비율 적용"
);
assert.equal(donggukComputerAiHumanities2027.inquiryTypeBonusRate["사탐"], 0.03, "동국대 컴퓨터·AI학부(인문) 사탐 과목별 3% 가산");
assert.equal(donggukComputerAiHumanities2027.inquiryTypeBonusRate["과탐"], 0, "동국대 컴퓨터·AI학부(인문) 과탐 가산 미적용");
assert.deepEqual(
  [donggukSports2027.koreanWeight, donggukSports2027.mathWeight, donggukSports2027.englishWeight, donggukSports2027.inquiryWeight, donggukSports2027.finalScoreMultiplier],
  [35, 25, 15, 25, 600],
  "동국대 체육교육과 수능 60% 반영"
);
assert.deepEqual(
  [donggukSculpture2027.koreanWeight, donggukSculpture2027.mathWeight, donggukSculpture2027.englishWeight, donggukSculpture2027.inquiryWeight, donggukSculpture2027.finalScoreMultiplier],
  [45, 0, 15, 40, 600],
  "동국대 조소전공 수능 60% 반영"
);
assert.deepEqual(
  [donggukDa2027.finalScoreMultiplier, donggukDa2027.studentRecordWeight, donggukDa2027.curriculumEvaluationRequired],
  [900, 10, true],
  "동국대 다군 수능 90% 및 학생부평가 10%"
);
assert.ok(donggukMappedRows2027.every((row) => row.inquiryConversionPending === false),
  "동국대 공식 XLSX 탐구 변환표 101개 백분위 전수 반영 완료");
assert.ok(donggukMappedRows2027.every((row) => row.calculationVerified === true && row.subjectContributionRoundingDecimals === 3),
  "동국대 과목별 소수점 4자리 반올림 산식 검증 완료; 학생부·실기 입력 대기는 별도 처리");
assert.equal(donggukMappedRows2027.filter((row) => row.practicalEvaluationRequired).reduce((sum, row) => sum + row.recruitmentCount, 0), 26,
  "동국대 체육교육과·조소전공 실기 모집인원 26명");
assert.ok(donggukMappedRows2027.every((row) => row.schoolViolenceUseMostSevereOnly === true),
  "동국대 복수 학교폭력 조치는 최상위 조치 적용");

assert.match(donggukSource, /inquiryConversionRequired: true/);
assert.match(donggukSource, /20261214160352NZJM2M[0,30.71]XLSX/, "동국대 공식 변환표 XLSX 원본 링크 연결");
assert.match(donggukSource, /schoolViolencePenaltyByLevel: \{ 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 \}/);
assert.match(donggukSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(donggukSource, /schoolViolenceUseMostSevereOnly: true/);
assert.match(donggukSource, /복수 조치사항은 상위 조치사항 적용/);
assert.equal(donggukSource.includes("대표"), false);
assert.match(seoultechSource, /서울과학기술대학교/);
assert.match(seoultechSource, /const SEOULTECH_SOURCE = "https:\/\/admission[0,30.71]seoultech[0,30.71]ac[0,30.71]kr\/cms\/FR_BBS_CON\/BoardView[0,30.71]do\?MENU_ID=380&CONTENTS_NO=5&SITE_NO=2&BOARD_SEQ=3&BBS_SEQ=534"/);
assert.match(seoultechSource, /SEOULTECH_ENGLISH = \{ 1:135, 2:132, 3:128, 4:120, 5:100, 6:80, 7:60, 8:30, 9:0 \}/);
assert.match(seoultechSource, /SEOULTECH_HISTORY = \{ 1:0, 2:0, 3:0, 4:-1, 5:-2, 6:-3, 7:-4, 8:-5, 9:-10 \}/);
assert.match(seoultechSource, /subjectMaximumScores: \{ korean: 139, math: 139 \}/, "서울과기대 2027 수능 국어·수학 최고점 139 반영");
assert.match(seoultechSource, /englishMaximumScore: 135/);
assert.match(seoultechSource, /schoolViolencePenaltyByLevel: \{ 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 \}/);
assert.match(seoultechSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(seoultechSource, /사건별 최고 감점을 건별 누적/);
assert.match(seoultechSource, /koreanHistoryGradePoints: SEOULTECH_HISTORY/);
assert.match(seoultechSource, /finalScoreMultiplier: 1000/);
assert.match(seoultechSource, /gradeAdjustmentsAfterFinalMultiplier: true/);
assert.match(seoultechSource, /calculationVerified: !practical/);
assert.match(seoultechSource, /practicalEvaluationRequired: practical/);
assert.ok(seoultechSource.includes("2단계는 1단계 성적 80%+실기 20%"), "스포츠과학 실기 반영비율 80:20 누락");
assert.ok(seoultechSource.includes("2단계는 1단계 성적 50%+실기 50%"), "도예·조형예술 실기 반영비율 50:50 누락");
assert.ok(seoultechSource.includes("2단계는 1단계 성적 60%+실기 40%"), "산업·시각·금속공예디자인 실기 반영비율 60:40 누락");
assert.match(seoultechSource, /schoolViolencePenaltyByLevel: \{ 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 \}/);
assert.match(seoultechSource, /복수 기록은 사건별 최고 감점을 건별 누적/);
const seoultechRows = [...seoultechSource.matchAll(/\[\s*"(?:ga|na|da)-[^"]+",\s*"[^"]+",\s*"([가나다])",\s*(\d+),\s*"([^"]+)"\s*\]/g)];
assert.equal(seoultechRows.length, 49);
const seoultechPracticalRows = seoultechRows.filter((row) => row[3].endsWith("Practical"));
assert.equal(seoultechPracticalRows.length, 6);
assert.deepEqual(seoultechPracticalRows.reduce((totals, row) => {
  totals[row[3]] += Number(row[2]);
  return totals;
}, { sportsPractical: 0, artsPractical: 0 }), { sportsPractical: 14, artsPractical: 112 });
assert.ok(seoultechSource.includes('type === "sportsPractical"'), "스포츠 실기 트랙 누락");
assert.ok(seoultechSource.includes("2단계는 1단계 성적 80%+실기 20%"), "스포츠과학 80:20 반영비율 누락");
assert.ok(seoultechSource.includes('department === "도예학과" || department === "조형예술학과"'), "도예·조형예술 학과별 조건 누락");
assert.ok(seoultechSource.includes("2단계는 1단계 성적 50%+실기 50%"), "도예·조형예술 50:50 반영비율 누락");
assert.ok(seoultechSource.includes("2단계는 1단계 성적 60%+실기 40%"), "디자인 실기 60:40 반영비율 누락");
const seoultechTotals = seoultechRows.reduce((totals, row) => {
  const group = row[1];
  const count = Number(row[2]);
  const type = row[3];
  if (type.endsWith("Practical")) totals.practical += count;
  else totals[group] += count;
  return totals;
}, { 가: 0, 나: 0, 다: 0, practical: 0 });
assert.deepEqual(seoultechTotals, { 가: 304, 나: 277, 다: 61, practical: 126 });
assert.equal(seoultechRows.filter((row) => row[3] === "natural").reduce((sum, row) => sum + Number(row[2]), 0), 565, "서울과기대 자연계열 모집인원 교차검증");
assert.match(seoultechSource, /koreanHistoryRequired: true/);
assert.ok(seoultechSource.includes('if (type === "humanities") return [30,25,20,25] as const;'), "서울과기대 인문계열 반영비율");
assert.ok(seoultechSource.includes('if (type === "tech") return [25,30,20,25] as const;'), "서울과기대 기술경영계열 반영비율");
assert.ok(seoultechSource.includes('if (type === "industrialDesign") return [30,25,25,20] as const;'), "서울과기대 산업디자인 반영비율");
assert.ok(seoultechSource.includes('if (type === "sports") return [30,20,25,25] as const;'), "서울과기대 스포츠계열 반영비율");
assert.ok(seoultechSource.includes('if (type === "arts" || type === "artsPractical") return [40,0,25,35] as const;'), "서울과기대 미술계열 반영비율");
assert.ok(seoultechSource.includes('if (type === "sportsPractical") return [30,20,25,25] as const;'), "서울과기대 스포츠 실기계열 반영비율");
assert.ok(seoultechSource.includes('return [20,35,20,25] as const;'), "서울과기대 자연계열 기본 반영비율");
assert.match(seoultechSource, /inquiryTypeBonusRequired: type === "natural"/);
assert.match(seoultechSource, /inquiryTypeBonusRate: type === "natural" \? \{ 사탐: 0, 과탐: 0[0,30.71]07, 직탐: 0 \} : undefined/);
const seoulExtraSource = readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url), "utf8");
const sangmyungRowsMatch = seoulExtraSource.match(/const SANGMYUNG_ROWS = (\[[\s\S]*?\]) as const;/);
const sungshinRowsMatch = seoulExtraSource.match(/const SUNGSHIN_ROWS = (\[[\s\S]*?\]) as const;/);
const dongdukRowsMatch = seoulExtraSource.match(/const DONGDUK_ROWS = (\[[\s\S]*?\]) as const;/);
const myongjiRowsMatch = seoulExtraSource.match(/const MYONGJI_ROWS = (\[[\s\S]*?\]) as const;/);
const regularHomeSource = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
assert.match(regularHomeSource, /regular-admission-profile-2027/, "수능 성적 입력값 브라우저 자동 저장 키");
assert.match(regularHomeSource, /localStorage[0,30.71]setItem\(REGULAR_PROFILE_STORAGE_KEY, JSON[0,30.71]stringify\(profile\)\)/, "수능 성적 입력값 자동 저장");
assert.match(regularHomeSource, /localStorage[0,30.71]removeItem\(REGULAR_PROFILE_STORAGE_KEY\)/, "수능 성적 입력값 초기화");
const sogangSource = readFileSync(new URL("../lib/regular/data2027-sogang.ts", import.meta.url), "utf8");
const sogangModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sogang.ts", import.meta.url)));
const sogangAdmissionsRows2027 = sogangModule.sogangAdmissions2027;
assert.equal(sogangAdmissionsRows2027.length, 23, "서강대 전용 데이터 23개 모집단위");
assert.deepEqual(sogangAdmissionsRows2027.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 0, 나: 513, 다: 110, total: 623 });
assert.ok(sogangSource.includes('SOGANG_SOURCE = "https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf"'), "서강대 2027 정시 공식 모집요강 출처");
assert.ok(sogangAdmissionsRows2027.every((row) => row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101 && row.calculationVerified === false), "서강대 공식 탐구 변환표 101개 등록, 기타 검증 미완료로 최종 환산은 별도 보류");
assert.ok(myongjiRowsMatch);
const myongjiRows = JSON.parse(myongjiRowsMatch[1]);
assert.equal(myongjiRows.length, 6);
assert.deepEqual(myongjiRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 150, 나: 196, 다: 82, total: 428 });
assert.equal(myongjiRows.some((row) => /대표/.test(row.department)), false);
assert.match(seoulExtraSource, /MYONGJI_ENGLISH = \{ 1:100, 2:98, 3:96, 4:90, 5:80, 6:60, 7:40, 8:20, 9:0 \}/);
assert.ok(seoulExtraSource.includes("schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:150, 5:150, 6:300, 7:300 }"));
assert.ok(seoulExtraSource.includes("schoolViolenceDisqualificationLevels: [8,9]"));

assert.ok(dongdukRowsMatch);
const dongdukRows = JSON.parse(dongdukRowsMatch[1]);
assert.equal(dongdukRows.length, 7);
assert.deepEqual(dongdukRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 160, 나: 168, 다: 0, total: 328 });
assert.equal(dongdukRows.find((row) => row.field === "pharmacy").recruitmentCount, 20);
assert.match(seoulExtraSource, /DONGDUK_ENGLISH = \{ 1:100, 2:99, 3:96, 4:85, 5:70, 6:55, 7:40, 8:20, 9:0 \}/);
assert.ok(seoulExtraSource.includes("schoolViolencePenaltyByLevel: { 1:10, 2:10, 3:10, 4:30, 5:30, 6:100, 7:100, 8:200, 9:400 }"));
const dongdukAuditSection = seoulExtraSource.slice(seoulExtraSource.indexOf("// 동덕여자대학교 2027 정시"), seoulExtraSource.indexOf("// 2027학년도 명지대학교"));
assert.match(dongdukAuditSection, /최종 모집요강 p[0,30.71]8, p[0,30.71]25~26/);
assert.match(dongdukAuditSection, /2026-12-07/);
assert.match(dongdukAuditSection, /https:\/\/ipsi[0,30.71]dongduk[0,30.71]ac[0,30.71]kr\/ipsi\/contents\/admhelper-notice[0,30.71]do\?id=92278/);
assert.match(dongdukAuditSection, /verifiedAt: "2026-12-15"/);
assert.match(dongdukAuditSection, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(dongdukAuditSection, /calculationVerified: true/);

assert.ok(sungshinRowsMatch);
const sungshinRows = JSON.parse(sungshinRowsMatch[1]);
assert.equal(sungshinRows.length, 51);
const sungshinTotals = sungshinRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  if (row.field.startsWith("p")) totals.practical += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0, practical: 0 });
assert.deepEqual(sungshinTotals, { 가: 411, 나: 274, 다: 36, total: 721, practical: 182 });
assert.equal(sungshinRows.some((row) => /대표/.test(row.department)), false);
const sungshinAuditBlock = seoulExtraSource.slice(seoulExtraSource.indexOf("// 성신여자대학교 2027"), seoulExtraSource.indexOf("// 동덕여자대학교 2027 정시"));
assert.match(sungshinAuditBlock, /최종 모집요강 p[0,30.71]6, p[0,30.71]18~19, p[0,30.71]42~43, p[0,30.71]48 공식 원문 재대조 \(2026-12-07\)/);
assert.match(sungshinAuditBlock, /verifiedAt: "2026-12-08"/);
assert.match(sungshinAuditBlock, /SUNGSHIN_SOURCE = "https:\/\/ipsi[0,30.71]sungshin[0,30.71]ac[0,30.71]kr\/bbs\/fileview[0,30.71]php\?bbsid=guideline&file_seq=2989"/);
assert.match(seoulExtraSource, /SUNGSHIN_ENGLISH = \{ 1:100, 2:97, 3:94, 4:85, 5:60, 6:40, 7:25, 8:10, 9:0 \}/);
assert.match(seoulExtraSource, /실기평가 점수 미입력\(수능/);
assert.match(seoulExtraSource, /schoolViolencePenaltyByLevel: \{ 1:3, 2:6, 3:9, 4:12, 5:15, 6:20 \}/);
assert.match(seoulExtraSource, /schoolViolenceDisqualificationLevels: \[7,8,9\]/);
assert.match(seoulExtraSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(seoulExtraSource, /calculationVerified: true/);
assert.match(seoulExtraSource, /requiredInquiryTypeCombinations: row[0,30.71]key === "ga-nursing-human"/);
assert.match(seoulExtraSource, /간호학과.*인문은 사탐 2과목 또는 사탐·과탐 각 1과목, 자연은 과탐 2과목 필수/);
assert.match(seoulExtraSource, /복수 조치 시 7~9호 결격이 없으면 공식 처리 기준 미명시로 판정 보류/);
assert.match(seoulExtraSource, /허용 조합을 엔진에서 검증하며 미입력·비허용 조합은 판정 보류 또는 지원 불가 처리/);
assert.match(seoulExtraSource, /자연·AI·공학계열은 과탐 최상위 1과목 백분위의 10%를 환산 후 가산/);
assert.ok(sangmyungRowsMatch);
const sangmyungRows = JSON.parse(sangmyungRowsMatch[1]);
assert.equal(sangmyungRows.length, 29, "상명대 조건부 국가안보학과 행 포함 전체 29개");
assert.equal(sangmyungRows.filter((row) => row.recruitmentCount > 0).length, 28, "상명대 확정 모집단위 28개");
assert.equal(sangmyungRows.find((row) => row.key === "national-security-conditional").recruitmentCount, 0, "상명대 국가안보학과는 이월인원 미확정");
assert.equal(sangmyungRows.reduce((sum, row) => sum + row.recruitmentCount, 0), 489);
assert.equal(sangmyungRows.every((row) => row.group === "나"), true);
assert.equal(sangmyungRows.some((row) => /대표/.test(row.department)), false);
assert.match(seoulExtraSource, /SANGMYUNG_ENGLISH = \{ 1:100, 2:98, 3:96, 4:94, 5:90, 6:80, 7:60, 8:40, 9:0 \}/);
const kwangwoonRowsMatch = seoulExtraSource.match(/const KWANGWOON_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(kwangwoonRowsMatch, "Kwangwoon source rows must be present as a literal audit-friendly table");
const kwangwoonRows = JSON.parse(kwangwoonRowsMatch[1]);
assert.equal(kwangwoonRows.length, 31);
const kwangwoonTotals = kwangwoonRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0 });
assert.deepEqual(kwangwoonTotals, { 가: 164, 나: 111, 다: 425 });
assert.equal(kwangwoonRows.some((row) => /대표/.test(row.department)), false);
assert.equal(kwangwoonRows.reduce((sum,row)=>sum+row.recruitmentCount,0),700,"광운대 2027 일반학생전형 700명");
assert.equal(kwangwoonRows.find(row=>row.key==="da-sports").recruitmentCount,22,"광운대 스포츠융합과학과 다군 22명");
assert.equal(kwangwoonRows.find(row=>row.key==="da-autonomous-natural").recruitmentCount+kwangwoonRows.find(row=>row.key==="da-autonomous-humanities").recruitmentCount,403,"광운대 자율전공학부 다군 403명");
const kwangwoonAuditSection = seoulExtraSource.slice(seoulExtraSource.indexOf("// 광운대학교 2027 정시 최종"), seoulExtraSource.indexOf("// 2027학년도 상명대학교"));
assert.match(kwangwoonAuditSection, /2026-12-21/);
assert.match(kwangwoonAuditSection, /KWANGWOON_INQUIRY_SOURCE = "https:\/\/iphak[0,30.71]kw[0,30.71]ac[0,30.71]kr\/help\/notice_view[0,30.71]php\?bn=45044"/);
assert.match(kwangwoonAuditSection, /31개 모집단위, 700명/);
assert.match(kwangwoonAuditSection, /https:\/\/iphak[0,30.71]kw[0,30.71]ac[0,30.71]kr\/mojib\/mojib[0,30.71]php\?m_type=JEONGSI&m_year=2027/);
assert.match(kwangwoonAuditSection, /verifiedAt: "2026-12-21"/);
assert.match(kwangwoonAuditSection, /inquiryConversionSourceUrl: KWANGWOON_INQUIRY_SOURCE/);
assert.match(kwangwoonAuditSection, /inquiryConversionPending: false/);
const kwangwoonTableMatch = kwangwoonAuditSection.match(/const KWANGWOON_INQUIRY_VALUES = \[([\s\S]*?)\] as const;/);
assert.ok(kwangwoonTableMatch, "광운대 2027 일반학생전형 공식 탐구 변환표 배열 파싱 가능");
const kwangwoonInquiryValues = JSON.parse(`[${kwangwoonTableMatch[1]}]`);
assert.equal(kwangwoonInquiryValues.length, 101, "광운대 일반학생전형 탐구 변환표 백분위 0~100 전체 101개");
assert.ok(kwangwoonInquiryValues.every(Number.isFinite), "광운대 탐구 변환표 모든 값은 유효한 숫자여야 함");
assert.ok(kwangwoonInquiryValues.every((value, index, values) =>
  index === 0 || value < values[index - 1]
), "광운대 탐구 변환표는 백분위 100부터 0까지 엄격히 감소해야 함");
assert.equal(kwangwoonInquiryValues[0], 69.24, "광운대 탐구 변환표 백분위 100");
assert.equal(kwangwoonInquiryValues[10], 63.53, "광운대 탐구 변환표 백분위 90");
assert.equal(kwangwoonInquiryValues[50], 49.57, "광운대 탐구 변환표 백분위 50");
assert.equal(kwangwoonInquiryValues[100], 30.71, "광운대 탐구 변환표 백분위 0");
const kwangwoonOfficialPdfValues = [69.24,68.44,67.43,66.78,66.25,65.72,65.27,64.82,64.35,63.90,63.53,63.13,62.76,62.44,62.13,61.82,61.50,61.18,60.85,60.57,60.27,59.97,59.68,59.39,59.12,58.82,58.52,58.18,57.81,57.45,57.10,56.75,56.43,56.08,55.73,55.37,55.01,54.66,54.28,53.90,53.53,53.13,52.75,52.30,51.90,51.48,51.07,50.69,50.31,49.93,49.57,49.16,48.80,48.44,48.09,47.76,47.40,47.04,46.68,46.31,45.94,45.57,45.25,44.94,44.62,44.30,43.98,43.65,43.34,43.05,42.76,42.47,42.19,41.89,41.56,41.25,40.94,40.65,40.37,40.11,39.83,39.56,39.31,39.05,38.80,38.55,38.27,37.98,37.70,37.41,37.09,36.79,36.45,36.10,35.72,35.29,34.84,34.20,33.50,32.41,30.71];
assert.deepEqual(kwangwoonInquiryValues, kwangwoonOfficialPdfValues, "광운대 사용자 제공 2027 공식 PDF 일반학생전형 101개 값 전수 일치");
assert.match(kwangwoonAuditSection, /calculationVerified: true/);
assert.match(seoulExtraSource, /KWANGWOON_ENGLISH = \{ 1:200, 2:198, 3:195, 4:190, 5:182, 6:170, 7:158, 8:146, 9:0 \}/);
assert.match(seoulExtraSource, /englishMaximumScore: 200/);
assert.match(seoulExtraSource, /schoolViolencePenaltyRequired: true/);
assert.match(seoulExtraSource, /schoolViolencePenaltyByLevel: \{ 1:3, 2:3, 3:3, 4:30, 5:30, 6:50, 7:50 \}/);
assert.match(seoulExtraSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(seoulExtraSource, /복수 조치사항은 누적 감점/);
assert.doesNotMatch(seoulExtraSource, /calculationVerified:\s*false/);
assert.equal(seoulExtraSource.includes('department:"자연·공학계열 대표"'), false);
assert.equal(seoulExtraSource.includes('서울과학기술대학교", region:"서울", department:"자연·공학계열 대표"'), false);

const ericaRowsMatch = gyeonggiSource.match(/const HANYANG_ERICA_ROWS = (\[[\s\S]*?\n\]) as const;/);
assert.ok(ericaRowsMatch, "Hanyang ERICA 2027 regular rows must be a literal audit-friendly table");
const ericaRows = JSON.parse(ericaRowsMatch[1].replace(/,\s*\]$/, "]"));
assert.equal(ericaRows.length, 34);
assert.deepEqual(ericaRows.reduce((totals, row) => {
  totals[row[3]] += row[4];
  totals.total += row[4];
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 404, 나: 319, 다: 0, total: 723 });
assert.equal(ericaRows.some((row) => /대표/.test(row[1])), false);
assert.equal(ericaRows.some((row) => row[0] === "business-na" && row[4] === 40), true);
assert.equal(ericaRows.some((row) => row[0] === "lions-free-major-na" && row[4] === 94), true);
assert.match(gyeonggiSource, /HANYANG_ERICA_ENGLISH = \{ 1: 100, 2: 99, 3: 96, 4: 91, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 \}/);
assert.ok(gyeonggiSource.includes("HANYANG_ERICA_HISTORY = { 1: 10, 2: 9.9, 3: 9.8, 4: 9.7, 5: 9.6, 6: 9.0"));
assert.match(gyeonggiSource, /HANYANG_ERICA_INQUIRY_CONVERSION: Record<number, number>/);
assert.ok(gyeonggiSource.includes("[100,69.24]"));
assert.ok(gyeonggiSource.includes("[0,30.71]"));
assert.match(gyeonggiSource, /inquiryConversionTable: HANYANG_ERICA_INQUIRY_CONVERSION/);
assert.ok(gyeonggiSource.includes("subjectMaximumScores: { inquiry: 138.48 }"));
assert.match(gyeonggiSource, /inquiryConversionRequired: true/);
assert.match(gyeonggiSource, /calculationVerified: false/);
assert.match(gyeonggiSource, /학교폭력 조치사항은 총점 1,000점에서 감점/);

const repositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(repositorySource, /invalidRecruitmentRows/);
assert.match(repositorySource, /zeroRecruitmentRows/);
assert.match(regularAuditSource, /sourceAudit[0,30.71]invalidRecruitmentRows/);
assert.match(regularAuditSource, /sourceAudit[0,30.71]zeroRecruitmentRows/);
assert.match(regularAuditSource, /sourceAudit[0,30.71]invalidSourceMetadataRows/, "감사 API는 중복 제거 전 원시 행의 출처 메타데이터 오류를 표시");
assert.match(repositorySource, /getRegularAdmissionSourceAudit/);
assert.match(repositorySource, /sourceRows[0,30.71]length/);
assert.match(repositorySource, /duplicateIds: Object[0,30.71]entries\(counts\)/);
assert.match(regularAuditSource, /getRegularAdmissionSourceAudit/);
const recommendationSource = readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8");
assert.match(recommendationSource, /전년도 환산식 변경으로 기준점 비교 불가/);
assert.match(recommendationSource, /seenUniversitiesAcrossGroups/);
assert.match(recommendationSource, /seenPortfolioUniversities/);
const portfolioSource = readFileSync(new URL("../lib/regular/portfolio.ts", import.meta.url), "utf8");
assert.match(portfolioSource, /comparableUniversitiesByGroup[0,30.71]every\(\(count\) => count >= 3\)/);
assert.match(regularAuditSource, /mode === "weighted-sum-with-additive-bonuses"\) return false/);
assert.match(regularAuditSource, /invalidBenchmarkMetadata/);
assert.match(regularAuditSource, /invalidSubjectContributionRounding/);
assert.match(regularAuditSource, /subjectContributionRoundingDecimals > 6/);
assert.match(regularAuditPageSource, /invalidSubjectContributionRounding: "과목별 반올림 규칙 오류"/);
assert.match(regularAuditSource, /genericSourceUrl/);
assert.match(regularAuditPageSource, /genericSourceUrl/);
assert.match(regularAuditSource, /nonUniversitySourceDomain/);
assert.match(regularAuditPageSource, /nonUniversitySourceDomain/);
assert.match(regularAuditSource, /placeholderDepartments/);
assert.match(regularAuditSource, /\/대표\//);
const source = readFileSync(enginePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const sandbox = { exports: {}, require };
vm.runInNewContext(compiled, sandbox, { filename: "engine2027.cjs" });
const { calculateRegularAdmission } = sandbox.exports;

const skkuMappedRows2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-skku.ts", import.meta.url))).skkuAdmissions2027;
const skkuFreeMajorPending2027 = skkuMappedRows2027.find((row) => row.id === "skku-seoul-가-free-major");
assert.ok(skkuFreeMajorPending2027, "성균관대 가군 자유전공계열 회귀검증 행 존재");
assert.equal(skkuFreeMajorPending2027.calculationVerified, true, "성균관대 공식 반영 구조 검토 상태 유지");
assert.equal(skkuFreeMajorPending2027.region, "서울·경기", "성균관대 자유전공계열은 서울·수원 통합 캠퍼스");
assert.equal(skkuMappedRows2027.filter((row) => row.region === "서울").length, 12, "성균관대 서울 캠퍼스 모집단위 12개");
assert.equal(skkuMappedRows2027.filter((row) => row.region === "서울").reduce((sum, row) => sum + row.recruitmentCount, 0), 653, "성균관대 서울 캠퍼스 모집인원 653명");
assert.equal(skkuMappedRows2027.filter((row) => row.region === "경기").length, 17, "성균관대 수원 캠퍼스 모집단위 17개");
assert.equal(skkuMappedRows2027.filter((row) => row.region === "경기").reduce((sum, row) => sum + row.recruitmentCount, 0), 700, "성균관대 수원 캠퍼스 모집인원 700명");
assert.equal(skkuMappedRows2027.filter((row) => row.region === "서울·경기").reduce((sum, row) => sum + row.recruitmentCount, 0), 110, "성균관대 통합 캠퍼스 모집인원 110명");

assert.equal(skkuFreeMajorPending2027.englishConversionPending, false, "성균관대 12/28 공식 영어 변환표 반영");
assert.equal(skkuFreeMajorPending2027.inquiryConversionPending, false, "성균관대 12/28 공식 탐구 변환표 반영");
assert.equal(skkuFreeMajorPending2027.englishGradeTable[2], 127.5, "성균관대 가·다군 영어 2등급 공식 변환표");
assert.equal(skkuFreeMajorPending2027.inquiryConversionTablesByType["사탐"]["100"], 67.90, "성균관대 가군 고정 탐구표 백분위 100");
assert.equal(skkuFreeMajorPending2027.inquiryConversionTablesByType["과탐"]["100"], 69.94, "성균관대 가군 고정 과탐 3% 가산표 백분위 100");
assert.equal(Object.keys(skkuFreeMajorPending2027.inquiryConversionTablesByType["사탐"]).length, 101, "성균관대 가군 탐구표 101개 구간");
const skkuVariableRow2027 = skkuMappedRows2027.find((row) => row.id === "skku-seoul-가-natural-science");
const skkuDaRow2027 = skkuMappedRows2027.find((row) => row.id === "skku-seoul-다-global-economics");
const skkuNaRow2027 = skkuMappedRows2027.find((row) => row.id === "skku-seoul-나-engineering");
assert.equal(skkuVariableRow2027.inquiryConversionTablesByType["사탐"]["100"], 70.00, "성균관대 가군 가변 탐구표 백분위 100");
assert.equal(skkuDaRow2027.inquiryConversionTablesByType["사탐"]["100"], 69.24, "성균관대 다군 탐구표 백분위 100");
assert.equal(skkuNaRow2027.inquiryAggregation, "weighted-70-30", "성균관대 나군 탐구 7:3 반영");
assert.equal(skkuNaRow2027.englishGradeTable[2], 99, "성균관대 나군 영어 변환백분위 2등급");

const skkuPendingCalculation2027 = calculateRegularAdmission(skkuFreeMajorPending2027, {
  korean: 120, koreanChoice: "화법과 작문", math: 125, englishGrade: 2,
  inquiry1: 60, inquiry1Percentile: 90, inquiry1Type: "과탐",
  inquiry2: 58, inquiry2Percentile: 85, inquiry2Type: "과탐",
  koreanHistoryGrade: 2, mathType: "미적분",
  schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
  additionalEligibilityStatus: "충족",
});
assert.equal(skkuPendingCalculation2027.formulaVerified, true, "성균관대 반영 구조 검토와 실제 점수 산출 가능 여부 분리");
assert.equal(skkuPendingCalculation2027.calculationVerified, true, "성균관대 공식 변환표 및 필수 입력 완료 시 최종 환산 가능");
assert.ok(!skkuPendingCalculation2027.missingRules.includes("대학별 영어 등급 환산표 미등록"), "성균관대 공식 영어 변환표 누락 없음");
assert.ok(!skkuPendingCalculation2027.missingRules.some((rule) => rule.includes("탐구 변환표")), "성균관대 공식 탐구 변환표 누락 없음");
const skkuInquiryOnlyAdmission2027 = {
  ...skkuFreeMajorPending2027,
  // Test-only English fixture isolates the separate inquiry-table guard; this value is never written to production data.
  englishGradeTable: { 1:100, 2:98, 3:94, 4:88, 5:80, 6:70, 7:58, 8:44, 9:28 },
};
const skkuInquiryOnlyCalculation2027 = calculateRegularAdmission(skkuInquiryOnlyAdmission2027, {
  korean: 120, koreanChoice: "화법과 작문", math: 125, englishGrade: 2,
  inquiry1: 60, inquiry1Percentile: 90, inquiry1Type: "과탐",
  inquiry2: 58, inquiry2Percentile: 85, inquiry2Type: "과탐",
  koreanHistoryGrade: 2, mathType: "미적분",
  schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
  additionalEligibilityStatus: "충족",
});
assert.equal(skkuInquiryOnlyCalculation2027.calculationVerified, true, "성균관대 공식 탐구표 등록 후 최종 환산 가능");
assert.ok(!skkuInquiryOnlyCalculation2027.missingRules.some((rule) => rule.includes("탐구 변환표")), "성균관대 공식 탐구 변환표 누락 사유 없음");


const ewhaMappedHumanitiesOfficialExample2027 = calculateRegularAdmission(
  ewhaMappedFormulaRows2027.find((row) => row.id === "ewha-seoul-na-integrated-humanities"),
  {
    korean:119, math:129, inquiry1:0, inquiry2:0,
    inquiry1Percentile:86, inquiry2Percentile:92,
    inquiry1Type:"사탐", inquiry2Type:"과탐", englishGrade:2, koreanHistoryGrade:2,
    schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
  },
);
assert.ok(Math.abs(ewhaMappedHumanitiesOfficialExample2027.totalScore - 924.03742) < 1e-5, "이화여대 인문계열 공식 산출 예시 924.03742점 재현");
const ewhaMappedNaturalOfficialExample2027 = calculateRegularAdmission(
  ewhaMappedFormulaRows2027.find((row) => row.id === "ewha-seoul-na-integrated-natural"),
  {
    korean:119, math:129, inquiry1:0, inquiry2:0,
    inquiry1Percentile:86, inquiry2Percentile:92,
    inquiry1Type:"과탐", inquiry2Type:"과탐", englishGrade:2, koreanHistoryGrade:2,
    schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
  },
);
assert.ok(Math.abs(ewhaMappedNaturalOfficialExample2027.totalScore - 939.92848) < 1e-5, "이화여대 자연계열 공식 산출 예시 939.92848점 재현");

const euljiGeneral1Natural = {
  id: "eulji-g1-science-bonus-regression",
  universityName: "을지대학교",
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 0,
  mathWeight: 40,
  englishWeight: 30,
  inquiryWeight: 30,
  inquirySubjects: 2,
  inquiryAggregation: "mean",
  calculationMode: "normalized-standard-sum",
  fixedAreaRankedWeights: {
    fixedAreas: [{ area: "math", weight: 40 }, { area: "english", weight: 30 }],
    rankedAreas: ["korean", "inquiry"],
    rankedWeights: [30],
  },
  finalScoreMultiplier: 8.1,
  fixedBaseScore: 90,
  scienceInquiryBonusRatesByCount: { oneScience: 0.03, twoScience: 0.05 },
  inquiryTypeBonusRequired: true,
  curriculumEvaluationRequired: false,
  calculationVerified: false,
};
const euljiScoreFixture = {
  korean: 70, koreanPercentile: 70,
  math: 95, mathPercentile: 95,
  englishGrade: 1,
  inquiry1: 99, inquiry1Percentile: 99,
  inquiry2: 96, inquiry2Percentile: 96,
};
const euljiCalc = (type1, type2) => calculateRegularAdmission(euljiGeneral1Natural, {
  ...euljiScoreFixture, inquiry1Type: type1, inquiry2Type: type2,
});
const euljiBase = euljiCalc("사탐", "사탐");
const euljiOneScience = euljiCalc("과탐", "사탐");
const euljiTwoScience = euljiCalc("과탐", "과탐");
const euljiOneScienceDelta = euljiOneScience.totalScore - euljiBase.totalScore;
const euljiTwoScienceDelta = euljiTwoScience.totalScore - euljiBase.totalScore;
assert.ok(euljiOneScienceDelta > 0,
  "을지대 과탐 1과목은 해당 과탐 과목에 3% 가산");
assert.ok(euljiTwoScienceDelta > euljiOneScienceDelta,
  "을지대 과탐 2과목은 두 과목 각각 5% 가산으로 1과목보다 큰 점수 증가");
assert.ok(Math.abs(euljiTwoScienceDelta / euljiOneScienceDelta - (4.875 / 1.485)) < 1e-8,
  "을지대 1과목 3%와 2과목 5%의 가산 비율이 실제 탐구 평균에 맞게 반영");
assert.ok(euljiOneScience.appliedComponents.some((item) => item.includes("탐구 과목별 선택유형")),
  "을지대 과탐 1과목 가산 적용 컴포넌트 기록");

const sejongBonusScore2027 = {
  korean: 134,
  koreanPercentile: 99,
  math: 136,
  mathPercentile: 98,
  englishGrade: 2,
  inquiry1: 64,
  inquiry1Percentile: 96,
  inquiry2: 67,
  inquiry2Percentile: 99,
  mathType: "미적분",
  inquiryType: "과탐",
  inquiry1Type: "과탐",
  inquiry2Type: "과탐",
};
for (const [row, rate, mathDelta, inquiryDelta, label] of [
  [sejongNaturalFive2027, 0.05, 11.9, 12.1875, "5%"],  [sejongNaturalThree2027, 0.03, 7.14, 7.3125, "3%"],
]) {
  const baseAdmission = {
    ...sejongFormulaFixture(row),
    // Remove the production type-specific table for this isolated formula
    // probe; use a synthetic identity mapping to verify the 200-point scale.
    inquiryConversionRequired: true,
    inquiryConversionTablesByType: undefined,
    inquiryConversionTable: { "96":96, "99":99 },
    mathChoiceBonusRequired: false,
    mathChoiceBonusRate: undefined,
    inquiryTypeBonusRequired: false,
    inquiryTypeBonusRate: undefined,
  };
  const base = calculateRegularAdmission(baseAdmission, sejongBonusScore2027);
  const mathBonus = calculateRegularAdmission({
    ...baseAdmission,
    mathChoiceBonusRequired: true,
    mathChoiceBonusRate: row.mathChoiceBonusRate,
  }, sejongBonusScore2027);
  const inquiryBonus = calculateRegularAdmission({
    ...baseAdmission,
    inquiryTypeBonusRequired: true,
    inquiryTypeBonusRate: row.inquiryTypeBonusRate,
  }, sejongBonusScore2027);
  assert.ok(Math.abs((mathBonus.totalScore - base.totalScore) - mathDelta) < 1e-9,
    `세종대 자연계 수학 ${label} 가산은 수학 반영비율 35%에 정확히 적용`);
  assert.ok(Math.abs((inquiryBonus.totalScore - base.totalScore) - inquiryDelta) < 1e-9,
    `세종대 과탐 과목별 ${label} 가산은 탐구 2과목 각각에 적용`);
  assert.equal(mathBonus.calculationVerified, true);
  assert.equal(inquiryBonus.calculationVerified, true);
}

const ewhaMappedFormulaVerified2027 = calculateRegularAdmission(ewhaMappedHumanitiesFormula2027, {
  korean:128, math:131, englishGrade:2, inquiry1:67.11, inquiry2:65.71,
  inquiry1Percentile:99, inquiry2Percentile:97, koreanHistoryGrade:3,
  mathType:"미적분", inquiry1Type:"사탐", inquiry2Type:"사탐",
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(ewhaMappedFormulaVerified2027.formulaVerified, true, "이화여대 공식 산식 확인과 실제 변환표 입력 상태를 분리");
assert.equal(ewhaMappedFormulaVerified2027.calculationVerified, true, "이화여대 공식 최고점·탐구 변환표 확보 시 일반 인문계열 최종 환산 가능");
assert.equal(ewhaMappedFormulaVerified2027.missingRules.length, 0, "이화여대 공식 산출 입력값이 모두 있으면 미확인 계산 규칙이 남지 않음");

// Exercise the actual recommendation function with synthetic admissions:
// 6 universities per group, each with 2 departments. Results must retain 5
// distinct universities per group rather than allowing one university to fill all slots.
const strategyPath = fileURLToPath(new URL("../lib/regular/strategy2027.ts", import.meta.url));
const recommendationPath = fileURLToPath(new URL("../lib/regular/recommend.ts", import.meta.url));
function loadTsModule(path, modules = {}) {
  const compiledModule = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const moduleSandbox = { exports: {}, require: (name) => modules[name] ?? require(name) };
  vm.runInNewContext(compiledModule, moduleSandbox, { filename: path });
  return moduleSandbox.exports;
}

// Exercise the actual repository boundary with isolated source modules. This
// guards region scope, theology exclusion, conditional zero-seat rows and
// duplicate IDs without depending on the current size of the live dataset.
const regularRepositoryPath = fileURLToPath(new URL("../lib/regular/repository.ts", import.meta.url));
const repositoryFixtureSource = readFileSync(regularRepositoryPath, "utf8");
const repositoryModuleStubs = {};
for (const match of repositoryFixtureSource.matchAll(/^import\s+\{([^}]+)\}\s+from\s+"([^"]+)";/gm)) {
  const exportNames = match[1].split(",").map((name) => name.trim()).filter(Boolean);
  repositoryModuleStubs[match[2]] ??= {};
  for (const name of exportNames) repositoryModuleStubs[match[2]][name] = [];
}
const repositoryFixtureRows = [
  { id:"scope-seoul", universityId:"scope-seoul", universityName:"서울 테스트대", region:"서울", department:"컴퓨터공학과", majorGroup:"자연·공학", group:"가", recruitmentCount:10 },
  { id:"scope-seoul", universityId:"scope-seoul", universityName:"서울 테스트대", region:"서울", department:"중복학과", majorGroup:"자연·공학", group:"나", recruitmentCount:5 },
  { id:"scope-theology-name", universityId:"scope-theology", universityName:"서울 테스트대", region:"서울", department:"신학과", majorGroup:"인문·사회", group:"가", recruitmentCount:10 },
  { id:"scope-theology-group", universityId:"scope-theology-2", universityName:"서울 테스트대", region:"서울", department:"일반학과", majorGroup:"신학", group:"가", recruitmentCount:10 },
  { id:"scope-conditional", universityId:"scope-conditional", universityName:"서울 테스트대", region:"서울", department:"조건부학과", majorGroup:"인문·사회", group:"가", recruitmentCount:0 },
  { id:"scope-special", universityId:"scope-special", universityName:"서울 테스트대", region:"서울", department:"특성화고교졸업자전형학과", majorGroup:"인문·사회", group:"가", recruitmentCount:8, generalRegularAdmission:false, additionalEligibilityRequired:true },
  { id:"scope-gyeonggi", universityId:"scope-gyeonggi", universityName:"경기 테스트대", region:"경기", department:"경영학과", majorGroup:"경영·경제", group:"나", recruitmentCount:20 },
  { id:"scope-incheon", universityId:"scope-incheon", universityName:"인천 테스트대", region:"인천", department:"간호학과", majorGroup:"의약·보건", group:"다", recruitmentCount:30 },
  { id:"scope-medical-check", universityId:"scope-medical-check", universityName:"서울 테스트대", region:"서울", department:"항공운항학과", majorGroup:"항공·운항", group:"나", recruitmentCount:10, additionalEligibilityRequired:true, additionalEligibilityNote:"항공신체검사 통과 필요" },
  { id:"scope-outside", universityId:"scope-outside", universityName:"부산 테스트대", region:"부산", department:"경영학과", majorGroup:"경영·경제", group:"가", recruitmentCount:40 },
];
repositoryModuleStubs["./data2027"].regularAdmissions2027 = repositoryFixtureRows;
repositoryModuleStubs["./data2027-korea"].koreaSpecialTrackPolicies2027 = [
  { id:"scope-policy-seoul", region:"서울" },
  { id:"scope-policy-gyeonggi", region:"경기" },
  { id:"scope-policy-incheon", region:"인천" },
  { id:"scope-policy-outside", region:"부산" },
];
repositoryModuleStubs["./data2027-hanyang-special"].hanyangSpecialTrackPolicies2027 = [];
const regularRepositoryModule = loadTsModule(regularRepositoryPath, repositoryModuleStubs);
const scopedFixtureAdmissions = regularRepositoryModule.getRegularAdmissions();
assert.deepEqual(
  Array.from(scopedFixtureAdmissions, (item) => item.id),
  ["scope-seoul", "scope-gyeonggi", "scope-incheon", "scope-medical-check"],
  "정시 Repository는 서울·경기·인천 일반전형을 노출하고 신학·0명·비일반전형·중복·타지역 행을 제외하되 일반전형의 신체검사 등 별도 통과 요건은 유지해야 함",
);
assert.equal(regularRepositoryModule.findRegularAdmission("scope-seoul").department, "컴퓨터공학과");
assert.equal(new Set(scopedFixtureAdmissions.map((item) => item.id)).size, scopedFixtureAdmissions.length,
  "중복 ID는 추천 노출 데이터에 한 번만 포함");
assert.ok(scopedFixtureAdmissions.every((item) =>
  ["서울", "경기", "인천"].includes(item.region) &&
  ["가", "나", "다"].includes(item.group) &&
  Number.isInteger(item.recruitmentCount) && item.recruitmentCount > 0),
  "노출되는 정시 행은 대상 지역·정상 모집군·양의 정수 모집인원을 가져야 함");
assert.equal(
  scopedFixtureAdmissions.reduce((sum, item) => sum + item.recruitmentCount, 0),
  70,
  "중복 제거 후 모집인원은 대표 행 기준으로 한 번만 합산");
const { invalidSourceMetadataRows, ...sourceAuditFixture } = JSON.parse(JSON.stringify(regularRepositoryModule.getRegularAdmissionSourceAudit()));
assert.ok(invalidSourceMetadataRows.length > 0, "원시 일반전형 모집단위의 출처 URL·검증일 누락을 중복 제거 전 검출");
assert.ok(invalidSourceMetadataRows.some((item) => item.id === "scope-seoul"), "중복 ID 원시 행의 출처 메타데이터 오류도 검출");
assert.deepEqual(sourceAuditFixture, {
  sourceRows: 5,
  excludedNonGeneralRegularRows: 1,
  excludedNonPositiveRecruitmentRows: 1,
  uniqueIds: 4,
  invalidRecruitmentRows: [],
  zeroRecruitmentRows: [{
    id: "scope-conditional",
    universityId: "scope-conditional",
    universityName: "서울 테스트대",
    region: "서울",
    department: "조건부학과",
    majorGroup: "인문·사회",
    group: "가",
    recruitmentCount: 0,
  }],
  duplicateIds: [{ id: "scope-seoul", count: 2, region: "서울" }],
});
assert.deepEqual(
  Array.from(regularRepositoryModule.getRegularTrackPolicies2027(), (policy) => policy.id),
  ["scope-policy-seoul", "scope-policy-gyeonggi", "scope-policy-incheon"],
  "특별전형 정책도 서울·경기·인천 범위만 노출해야 함",
);
const strategyModule = loadTsModule(strategyPath, { "./engine2027": sandbox.exports });
const recommendationModule = loadTsModule(recommendationPath, {
  "./engine2027": sandbox.exports,
  "./strategy2027": strategyModule,
});

assert.equal(recommendationModule.majorFit("컴퓨터공학", { department: "컴퓨터공학부", majorGroup: "자연·공학" }), 10);
assert.equal(recommendationModule.majorFit("심리학", { department: "심리학과", majorGroup: "인문·사회" }), 10);
assert.equal(recommendationModule.majorFit("경영학", { department: "경영학부", majorGroup: "경영·경제" }), 10);
assert.equal(recommendationModule.majorFit("심리학", { department: "기계공학과", majorGroup: "자연·공학" }), 0);
assert.equal(recommendationModule.majorFit("AI", { department: "인공지능학과", majorGroup: "자연·공학" }), 9);
const syntheticAdmissions = ["가", "나", "다"].flatMap((group) =>
  Array.from({ length: 6 }, (_, universityIndex) =>
    Array.from({ length: 2 }, (_, departmentIndex) => ({
      id: `synthetic-${group}-${universityIndex}-${departmentIndex}`,
      universityId: `synthetic-university-${group}-${universityIndex}`,
      universityName: `테스트대학 ${group}-${universityIndex}`,
      region: "서울",
      department: `테스트학과 ${departmentIndex}`,
      majorGroup: "전체",
      group,
      recruitmentCount: 10,
      scoreMetric: "백분위",
      koreanWeight: 30,
      mathWeight: 30,
      englishWeight: 20,
      inquiryWeight: 20,
      inquirySubjects: 2,
      calculationVerified: false,
    })),
  ).flat(),
);
const syntheticProfile = {
  desiredMajor: "경영학",
  koreanChoice: "화법과 작문",
  koreanStandard: 130, koreanPercentile: 90,
  mathStandard: 130, mathPercentile: 90,
  inquiry1Subject: "생활과 윤리", inquiry2Subject: "사회·문화",
  inquiry1Standard: 60, inquiry2Standard: 60,
  inquiry1Percentile: 90, inquiry2Percentile: 90,
  englishGrade: 2, koreanHistoryGrade: 2,
  mathChoice: "미적분", inquiryType: "사탐",
  inquiry1Type: "사탐", inquiry2Type: "사탐",
  inquiry1ScienceLevel: "미선택", inquiry2ScienceLevel: "미선택",
  unexcusedAbsenceDays: null,
};
assert.equal(recommendationModule.isRegularProfileComplete(syntheticProfile), true, "과목명·유형까지 입력한 기본 프로필은 분석 가능");
assert.equal(recommendationModule.isRegularProfileComplete({ ...syntheticProfile, inquiry1Subject: null }), false, "탐구 과목명 누락 시 분석 차단");
assert.equal(recommendationModule.isRegularProfileComplete({ ...syntheticProfile, koreanChoice: "미선택" }), false, "국어 선택과목 누락 시 분석 차단");
assert.equal(recommendationModule.isRegularProfileComplete({ ...syntheticProfile, inquiryType: "혼합", inquiry1Type: "미선택" }), false, "혼합 탐구 과목별 유형 누락 시 분석 차단");
assert.equal(recommendationModule.isRegularProfileComplete({ ...syntheticProfile, inquiry1Subject: "물리학Ⅱ", inquiryType: "과탐", inquiry1ScienceLevel: "I" }), false, "과탐Ⅱ 과목을 과탐Ⅰ로 잘못 지정하면 분석 차단");
assert.equal(recommendationModule.isRegularProfileComplete({ ...syntheticProfile, inquiry1Subject: "물리학Ⅰ", inquiryType: "과탐", inquiry1Type: "과탐", inquiry2Type: "과탐", inquiry1ScienceLevel: "I", inquiry2ScienceLevel: "미선택" }), false, "과탐 선택 수준 누락 시 분석 차단");
const syntheticRecommendations = recommendationModule.recommendRegular(syntheticProfile, syntheticAdmissions);
assert.equal(syntheticRecommendations.length, 15);
const ineligibleAdmission = {
  ...syntheticAdmissions[0],
  id: "synthetic-ineligible-eligibility",
  universityId: "synthetic-ineligible-university",
  universityName: "지원자격미충족대학",
  additionalEligibilityRequired: true,
};
const unmetEligibilityProfile = { ...syntheticProfile, additionalEligibilityStatus: "미충족" };
const unmetEligibilityRecommendations = recommendationModule.recommendRegular(
  unmetEligibilityProfile,
  [...syntheticAdmissions, ineligibleAdmission],
);
assert.equal(
  unmetEligibilityRecommendations.some((item) => item.admissionId === ineligibleAdmission.id),
  false,
  "지원자격 미충족 전형은 개별 추천 후보에서 제외되어야 한다",
);
const metEligibilityRecommendations = recommendationModule.recommendRegular(
  { ...syntheticProfile, additionalEligibilityStatus: "충족" },
  [...syntheticAdmissions, ineligibleAdmission],
);
assert.equal(
  metEligibilityRecommendations.some((item) => item.admissionId === ineligibleAdmission.id),
  true,
  "지원자격 충족 전형은 다른 조건에 따라 정상 후보가 될 수 있어야 한다",
);

const schoolViolenceDisqualifiedAdmission = {
  ...syntheticAdmissions[1],
  id:"synthetic-school-violence-disqualified",
  universityId:"synthetic-school-violence-university",
  universityName:"학교폭력 결격 테스트대학",
  schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyByLevel:{1:2,2:10,3:30,4:30,5:30,6:30,7:30},
  schoolViolenceDisqualificationLevels:[8,9],
  schoolViolenceUseMostSevereOnly:true,
};
const schoolViolenceDisqualifiedRecommendations = recommendationModule.recommendRegular({
  ...syntheticProfile, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[8],
}, [...syntheticAdmissions, schoolViolenceDisqualifiedAdmission]);
assert.equal(
  schoolViolenceDisqualifiedRecommendations.some((item) => item.admissionId === schoolViolenceDisqualifiedAdmission.id),
  false,
  "학교폭력 부적격 조치가 있는 전형은 추천 후보에서 제외되어야 한다",
);

const portfolioPath = fileURLToPath(new URL("../lib/regular/portfolio.ts", import.meta.url));
const portfolioModule = loadTsModule(portfolioPath, { "./recommend": recommendationModule });

const placeholderAdmissions = [
  ...syntheticAdmissions,
  { ...syntheticAdmissions[0], id: "synthetic-placeholder", universityId: "placeholder-university", universityName: "임시대학", department: "인문계열 대표" },
];
const placeholderRecommendations = recommendationModule.recommendRegular(syntheticProfile, placeholderAdmissions);
const invalidRecommendationAdmissions = [
  { ...syntheticAdmissions[0], id: "synthetic-sejong-city-outside-scope", universityId: "sejong-city-outside-scope", universityName: "세종시 소재 대학", region: "세종" },
  { ...syntheticAdmissions[0], id: "synthetic-zero-recruitment", universityId: "zero-recruitment", universityName: "모집인원0대학", recruitmentCount: 0 },
  { ...syntheticAdmissions[0], id: "synthetic-negative-recruitment", universityId: "negative-recruitment", universityName: "음수모집인원대학", recruitmentCount: -1 },
  { ...syntheticAdmissions[0], id: "synthetic-fractional-recruitment", universityId: "fractional-recruitment", universityName: "소수모집인원대학", recruitmentCount: 1.5 },
  { ...syntheticAdmissions[0], id: "synthetic-invalid-group", universityId: "invalid-group", universityName: "잘못된모집군대학", group: "라" },
];
const invalidRecommendationIds = new Set(invalidRecommendationAdmissions.map((item) => item.id));
const filteredRecommendations = recommendationModule.recommendRegular(syntheticProfile, [...syntheticAdmissions, ...invalidRecommendationAdmissions]);
assert.equal(filteredRecommendations.some((item) => invalidRecommendationIds.has(item.admissionId)), false,
  "서울·경기·인천 외 지역, 비정상 모집군, 0·음수·소수 모집인원은 추천 후보에서 제외");
const sejongUniversityAdmission = {
  ...syntheticAdmissions[0],
  id: "synthetic-sejong-university-in-seoul",
  universityId: "sejong-seoul",
  universityName: "세종대학교",
  region: "서울",
};
const sejongUniversityRecommendations = recommendationModule.recommendRegular(
  syntheticProfile,
  [sejongUniversityAdmission],
);
assert.equal(
  sejongUniversityRecommendations.some((item) => item.admissionId === sejongUniversityAdmission.id),
  true,
  "서울 광진구 소재 세종대학교는 서울권 정시 추천에 포함",
);
const filteredPortfolio = portfolioModule.recommendRegularPortfolio(syntheticProfile, [...syntheticAdmissions, ...invalidRecommendationAdmissions]);
assert.ok(filteredPortfolio.length > 0, "유효한 기존 모집단위가 있으면 포트폴리오는 계속 생성");
assert.equal(
  filteredPortfolio.some((portfolio) => portfolio.recommendations.some((item) => invalidRecommendationIds.has(item.admissionId))),
  false,
  "가·나·다 포트폴리오에서도 지역·모집군·모집인원 조건을 동일하게 적용",
);
assert.equal(
  placeholderRecommendations.some((item) => item.admissionId === "synthetic-placeholder"),
  false,
  "placeholder department labels must never be shown as real admission recommendations",
);
for (const group of ["가", "나", "다"]) {
  const groupRecommendations = syntheticRecommendations.filter((item) => item.group === group);
  assert.equal(groupRecommendations.length, 5);
  assert.equal(new Set(groupRecommendations.map((item) => item.admissionId.split("-").slice(0, 3).join("-") + "-" + item.admissionId.split("-")[2])).size, 5);
  assert.equal(new Set(groupRecommendations.map((item) => item.universityName)).size, 5);
}

const crossGroupAdmissions = syntheticAdmissions.map((admission) =>
  admission.id.endsWith("-0")
    ? { ...admission, universityId: "shared-university", universityName: "공통대학" }
    : admission,
);
const crossGroupRecommendations = recommendationModule.recommendRegular(syntheticProfile, crossGroupAdmissions);
assert.equal(crossGroupRecommendations.length, 15);
assert.equal(
  crossGroupRecommendations.filter((item) => item.universityName === "공통대학").length,
  1,
  "one university must not occupy recommendation slots in multiple admission groups",
);
assert.equal(
  new Set(crossGroupRecommendations.map((item) => item.universityName)).size,
  crossGroupRecommendations.length,
  "the displayed shortlist must contain globally distinct universities",
);

const repeatedUniversityPortfolioAdmissions = ["가", "나", "다"].flatMap((group) =>
  Array.from({ length: 6 }, (_, universityIndex) => ({
    id: `portfolio-${group}-${universityIndex}`,
    universityId: `portfolio-university-${universityIndex}`,
    universityName: `포트폴리오 테스트대학 ${universityIndex}`,
    region: "서울",
    department: "경영학부",
    majorGroup: "경영·경제",
    group,
    recruitmentCount: 10,
    scoreMetric: "백분위",
    subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
    subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
    calculationMode: "normalized-standard-sum",
    koreanWeight: 30,
    mathWeight: 30,
    englishWeight: 20,
    inquiryWeight: 20,
    inquirySubjects: 2,
    inquiryAggregation: "mean",
    englishGradeTable: { 1: 100, 2: 98, 3: 95, 4: 90, 5: 80, 6: 70, 7: 50, 8: 30, 9: 0 },
    finalScoreMultiplier: 1000,
    schoolViolencePenaltyRequired: false,
    calculationVerified: true,
    benchmarkComparable: true,
    benchmarkYear: 2026,
    benchmarkCutline70: 800,
    benchmarkTotalScore: 1000,
    benchmarkSourceUrl: "https://example.org/2026-regular-benchmark",
  })),
);
const optimizedSyntheticPortfolio = portfolioModule.recommendRegularPortfolio(
  syntheticProfile,
  repeatedUniversityPortfolioAdmissions,
);
assert.equal(optimizedSyntheticPortfolio.length, 1);
assert.equal(optimizedSyntheticPortfolio[0].recommendations.length, 3);
assert.equal(
  new Set(optimizedSyntheticPortfolio[0].recommendations.map((item) => item.universityName)).size,
  3,
  "the optimized 가·나·다 portfolio must use three distinct universities",
);

// Portfolio recommendations must apply the same hard exclusion for unmet additional eligibility.
const ineligiblePortfolioAdmission = {
  ...repeatedUniversityPortfolioAdmissions[0],
  id: "portfolio-ineligible-eligibility",
  universityId: "portfolio-ineligible-university",
  universityName: "지원자격 미충족 포트폴리오 대학",
  additionalEligibilityRequired: true,
};
const unmetEligibilityPortfolio = portfolioModule.recommendRegularPortfolio(
  { ...syntheticProfile, additionalEligibilityStatus: "미충족" },
  [...repeatedUniversityPortfolioAdmissions, ineligiblePortfolioAdmission],
);
assert.ok(unmetEligibilityPortfolio.length > 0, "eligible admissions should still produce a portfolio");
assert.equal(
  unmetEligibilityPortfolio.some((portfolio) =>
    portfolio.recommendations.some((item) => item.admissionId === ineligiblePortfolioAdmission.id),
  ),
  false,
  "지원자격 미충족 전형은 가·나·다 포트폴리오에서도 제외되어야 한다",
);

// A 95% cutoff cannot be substituted into thresholds calibrated to the 70% cutoff.
const ninetyFiveOnlyAdmission = {
  ...repeatedUniversityPortfolioAdmissions[0],
  id: "benchmark-95-only",
  universityId: "benchmark-95-only-university",
  universityName: "95% 기준점 테스트대학",
  benchmarkCutline70: undefined,
  benchmarkCutline95: 800,
};
const ninetyFiveOnlyRecommendation = recommendationModule.recommendRegular(
  syntheticProfile,
  [ninetyFiveOnlyAdmission],
);
assert.equal(ninetyFiveOnlyRecommendation.length, 1);
assert.equal(ninetyFiveOnlyRecommendation[0].calculationVerified, true);
assert.equal(ninetyFiveOnlyRecommendation[0].hasComparableBenchmark, false);
assert.equal(ninetyFiveOnlyRecommendation[0].tier, "판정 보류");
assert.match(ninetyFiveOnlyRecommendation[0].reason, /비교 가능한 전년도 기준점 없음/);

const incompleteBenchmarkAdmission = {
  ...repeatedUniversityPortfolioAdmissions[0],
  id: "benchmark-missing-source",
  universityId: "benchmark-missing-source-university",
  universityName: "출처 누락 기준점 테스트대학",
  benchmarkSourceUrl: undefined,
};
const incompleteBenchmarkRecommendation = recommendationModule.recommendRegular(
  syntheticProfile,
  [incompleteBenchmarkAdmission],
);
assert.equal(incompleteBenchmarkRecommendation[0].calculationVerified, true);
assert.equal(incompleteBenchmarkRecommendation[0].hasComparableBenchmark, false);
assert.equal(incompleteBenchmarkRecommendation[0].tier, "판정 보류");

const mismatchedBenchmarkScaleAdmission = {
  ...repeatedUniversityPortfolioAdmissions[0],
  id: "benchmark-mismatched-scale",
  universityId: "benchmark-mismatched-scale-university",
  universityName: "만점 불일치 기준점 테스트대학",
  finalScoreMultiplier: 900,
  benchmarkTotalScore: 1000,
};
const mismatchedBenchmarkScaleRecommendation = recommendationModule.recommendRegular(
  syntheticProfile,
  [mismatchedBenchmarkScaleAdmission],
);
assert.equal(mismatchedBenchmarkScaleRecommendation[0].calculationVerified, true);
assert.equal(mismatchedBenchmarkScaleRecommendation[0].hasComparableBenchmark, false, "전년도 1,000점 만점과 2027 900점 만점은 자동 비교 금지");
assert.equal(mismatchedBenchmarkScaleRecommendation[0].tier, "판정 보류");
assert.match(mismatchedBenchmarkScaleRecommendation[0].reason, /환산 총점 만점 불일치/);

const cauNatural = {
  id: "cau-engine-smoke",
  universityId: "cau",
  universityName: "중앙대학교",
  region: "서울",
  department: "자연계열 예시",
  majorGroup: "자연·공학",
  group: "가",
  scoreMetric: "표준점수",
  subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "백분위" },
  koreanWeight: 30,
  mathWeight: 35,
  englishWeight: 0,
  inquiryWeight: 35,
  inquirySubjects: 2,
  inquiryAggregation: "sum",
  calculationMode: "weighted-sum-with-additive-bonuses",
  subjectScoreMultiplier: 5,
  finalScoreMultiplier: 0.9,
  inquiryConversionRequired: true,
  inquiryConversionTable: { "96": 65.34, "99": 67.24 },
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 98, 3: 95, 4: 92, 5: 86, 6: 75, 7: 64, 8: 58, 9: 50 },
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.6, 6: 9.2, 7: 8.8, 8: 8.4, 9: 8 },
  studentRecordWeight: 10,
  attendanceScoreByAbsenceDays: [
    { maxDays: 4, score: 100 },
    { maxDays: 9, score: 99.5 },
    { maxDays: 365, score: 99 },
  ],
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
};

const sampleScore = {
  korean: 134,
  koreanChoice: "언어와 매체",
  koreanPercentile: 99,
  math: 136,
  mathPercentile: 98,
  englishGrade: 2,
  inquiry1: 64,
  inquiry1Percentile: 96,
  inquiry2: 67,
  inquiry2Percentile: 99,
  koreanHistoryGrade: 5,
  mathType: "미적분",
  inquiryType: "과탐",
  unexcusedAbsenceDays: 4,
};

const donggukMappedProbeResults2027 = donggukMappedRows2027.map((row) => {
  const inquiryType = row.id === "dongguk-seoul-na-computer-ai-humanities" ? "사탐" : "과탐";
  return calculateRegularAdmission(row, {
    ...sampleScore,
    mathType:"미적분",
    inquiryType, inquiry1Type:inquiryType, inquiry2Type:inquiryType,
    englishGrade:2, koreanHistoryGrade:5,
    schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
  });
});
assert.ok(donggukMappedProbeResults2027.every((result) => result.formulaVerified),
  "동국대 55개 모집단위 전체 공식 환산식 검증 플래그 유지");
assert.ok(donggukMappedRows2027.every((row, index) => {
  const result = donggukMappedProbeResults2027[index];
  return row.group === "다" || row.practicalEvaluationRequired
    ? !result.calculationVerified && result.missingRules.length > 0
    : result.calculationVerified && result.missingRules.length === 0;
}), "동국대 다군 학생부 및 실기 모집단위만 별도 평가 입력 전 최종 점수 판정 보류");




// 2027학년도 선택과목별 최고점 정규화 회귀검증: 탐구 과목별 만점이 서로 다르다.
const subjectMaxFixture2027 = {
  id: "subject-specific-inquiry-max-regression", universityName: "과목별 최고점 검증",
  scoreMetric: "표준점수", subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "표준점수" },
  koreanWeight: 0, mathWeight: 0, englishWeight: 0, inquiryWeight: 100,
  inquirySubjects: 2, inquiryAggregation: "mean", calculationMode: "normalized-standard-sum",
  englishGradeTable: {1:100,2:90,3:80,4:70,5:60,6:50,7:40,8:30,9:20},
  calculationVerified: true, schoolViolencePenaltyRequired: false,
};
const subjectMaxScore2027 = (subject, standard) => calculateRegularAdmission(subjectMaxFixture2027, {
  korean:0, math:0, englishGrade:1, inquiry1:standard, inquiry2:standard,
  inquiry1Subject:subject, inquiry2Subject:subject,
});
const politicsMax2027 = subjectMaxScore2027("정치와 법",77);
const lifeEthicsMax2027 = subjectMaxScore2027("생활과 윤리",65);
assert.equal(politicsMax2027.totalScore, 1, "정치와 법 77점은 2027 최고점 기준 100%");
assert.equal(lifeEthicsMax2027.totalScore, 1, "생활과 윤리 65점은 2027 최고점 기준 100%");
const sameRawDifferentSubject2027 = subjectMaxScore2027("생활과 윤리",65);
const sameRawPolitics2027 = subjectMaxScore2027("정치와 법",65);
assert.ok(sameRawPolitics2027.totalScore < sameRawDifferentSubject2027.totalScore, "동일 표준점수라도 과목별 최고점에 따라 정규화 결과가 달라야 함");

// 성적순 영역 선택은 개별 영역 가중치가 0이어도 국어·수학을 실제 사용하므로 최고점 확인이 필요하다.
const rankedMaximumWithoutChoices = calculateRegularAdmission({
  id: "ranked-area-maximum-without-choices",
  universityName: "성적순 영역 최고점 검증",
  scoreMetric: "표준점수",
  subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "백분위" },
  koreanWeight: 0, mathWeight: 0, englishWeight: 0, inquiryWeight: 0,
  inquirySubjects: 2, calculationMode: "normalized-standard-sum",
  rankedAreaWeights: [40, 30, 20, 10],
  calculationVerified: true, schoolViolencePenaltyRequired: false,
}, {
  korean: 120, math: 120, englishGrade: 1,
  inquiry1: 90, inquiry1Percentile: 90, inquiry2: 90, inquiry2Percentile: 90,
});
assert.ok(rankedMaximumWithoutChoices.missingRules.includes("당해 연도 국어 표준점수 최고점 미확보"), "성적순 영역 계산은 국어 최고점 확인이 필요");
assert.ok(rankedMaximumWithoutChoices.missingRules.includes("당해 연도 수학 표준점수 최고점 미확보"), "성적순 영역 계산은 수학 최고점 확인이 필요");

// 세종대 2027 공식 탐구 변환표: 사탐·과탐 공통 및 직탐 별도 점수 적용.
const sejongConversionProbe = calculateRegularAdmission({
  id:"sejong-inquiry-table-type-probe", universityName:"세종대학교", scoreMetric:"표준점수",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:0,mathWeight:0,englishWeight:0,inquiryWeight:100,inquirySubjects:2,
  inquiryConversionRequired:true,
  inquiryConversionTablesByType:{
    "사탐":{"100":69.24,"90":63.53},"과탐":{"100":69.24,"90":63.53},"직탐":{"100":69.17,"90":64.14},
  },
  calculationMode:"weighted-average",calculationVerified:true,schoolViolencePenaltyRequired:false,
},{
  korean:0,math:0,englishGrade:1,inquiry1:0,inquiry1Percentile:100,inquiry1Type:"사탐",
  inquiry2:0,inquiry2Percentile:100,inquiry2Type:"직탐",
});
assert.ok(sejongConversionProbe.appliedComponents.includes("탐구 변환표준점수표"),"세종대 공식 탐구 변환표 적용");

// 2027 국어·수학 최고점은 선택과목별이 아닌 영역 최고점 139점으로 적용한다.
const koreanMathMaxFixture2027 = {
  id: "korean-math-maximum-regression", universityName: "국수 최고점 검증",
  scoreMetric: "표준점수", subjectMetrics: { korean:"표준점수", math:"표준점수", inquiry:"백분위" },
  koreanWeight:100, mathWeight:0, englishWeight:0, inquiryWeight:0,
  inquirySubjects:2, calculationMode:"normalized-standard-sum",
  calculationVerified:true, schoolViolencePenaltyRequired:false,
};
for (const koreanChoice of ["화법과 작문","언어와 매체"]) {
  const result = calculateRegularAdmission(koreanMathMaxFixture2027, {
    korean:139, koreanChoice, math:0, englishGrade:1, inquiry1:0, inquiry2:0,
  });
  assert.equal(result.totalScore, 1, koreanChoice + " 국어 최고점은 영역 기준 139점");
  assert.equal(result.calculationVerified, true, koreanChoice + " 국어만 반영하면 미반영 수학 최고점 없이 계산 가능");
  assert.ok(!result.missingRules.some((rule) => rule.includes("수학 표준점수 최고점")), koreanChoice + " 미반영 수학 최고점은 누락 규칙에서 제외");
}
for (const mathType of ["확률과통계","미적분","기하"]) {
  const result = calculateRegularAdmission({
    ...koreanMathMaxFixture2027, koreanWeight:0, mathWeight:100,
  }, { korean:0, math:139, mathType, englishGrade:1, inquiry1:0, inquiry2:0 });
  assert.equal(result.totalScore, 1, mathType + " 수학 최고점은 영역 기준 139점");
  assert.equal(result.calculationVerified, true, mathType + " 수학만 반영하면 미반영 국어 최고점 때문에 계산이 보류되지 않음");
  assert.ok(!result.missingRules.some((rule) => rule.includes("국어 표준점수 최고점")), mathType + " 미반영 국어 최고점은 누락 규칙에서 제외");
}
const vocationalInquiryUnverified2027 = calculateRegularAdmission(subjectMaxFixture2027, {
  korean:0, math:0, englishGrade:1, inquiry1:65, inquiry2:65,
  inquiry1Subject:"성공적인 직업생활", inquiry2Subject:"농업 기초 기술",
});
assert.equal(vocationalInquiryUnverified2027.calculationVerified, false, "공식 최고점이 확인되지 않은 직업탐구 과목은 계산 확정 금지");
assert.ok(vocationalInquiryUnverified2027.missingRules.some((rule) => rule.includes("탐구 과목 선택 필요")));

const catholicSeonguiDataModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-catholic-seongui.ts", import.meta.url)));
const catholicSeonguiRows2027 = catholicSeonguiDataModule2027.catholicSeonguiAdmissions2027;
assert.equal(catholicSeonguiRows2027.length, 2, "가톨릭대 성의교정 정시 간호·의예 2개 모집단위");
assert.equal(catholicSeonguiRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 69, "가톨릭대 성의교정 정시 모집인원 69명");
for (const row of catholicSeonguiRows2027) {
  assert.equal(row.englishBonusRequired, true, row.department + " 영어 등급별 감점 규칙을 엔진에 명시");
  assert.equal(row.englishGradeTable[1], 0);
  assert.equal(row.englishGradeTable[2], -0.1);
  assert.equal(row.calculationVerified, false, row.department + " 한국사 상세 감점표 미확정 상태 유지");
  assert.equal(row.inquiryConversionPending, false, row.department + " 공식 탐구 변환표 발표 상태");
  assert.equal(Object.keys(row.inquiryConversionTablesByType?.["사탐"] ?? {}).length, 101, row.department + " 사탐·과탐 통합 변환표 101개 구간");
  assert.equal(Object.keys(row.inquiryConversionTablesByType?.["과탐"] ?? {}).length, 101, row.department + " 과탐 변환표 101개 구간");
  assert.equal(row.inquiryConversionTablesByType["사탐"]["100"], 69.24);
  assert.equal(row.inquiryConversionTablesByType["과탐"]["100"], 69.24);
  assert.equal(row.inquiryConversionTablesByType["사탐"]["50"], 49.57);
  assert.equal(row.inquiryConversionTablesByType["과탐"]["0"], 30.53);
  assert.equal(row.inquiryConversionSourceUrl, "https://ipsi.catholic.ac.kr/detail.do?board_seq=39249&menuurl=fpotGuatDnhsqjCnl16KOw%3D%3D");
  const formulaFixture = {
    ...row,
    inquiryConversionRequired: false,
    inquiryConversionPending: false,
    schoolViolencePenaltyRequired: false,
    koreanHistoryRequired: false,
    subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
    calculationVerified: true,
  };
  const englishGradeOne = calculateRegularAdmission(formulaFixture, { ...sampleScore, englishGrade: 1 });
  const englishGradeTwo = calculateRegularAdmission(formulaFixture, { ...sampleScore, englishGrade: 2 });
  assert.ok(Math.abs((englishGradeOne.totalScore - englishGradeTwo.totalScore) - 1) < 1e-9,
    row.department + " 영어 2등급은 1등급 대비 공식 감점 1점 적용");
  assert.ok(englishGradeTwo.appliedComponents.includes("영어 등급별 가산점"),
    row.department + " 영어 등급별 감점이 실제 계산에 적용");
}

const samyukNoViolence2027 = calculateRegularAdmission(samyukHumanities2027, {
  ...sampleScore, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(samyukNoViolence2027.calculationVerified, true, "삼육대 학교폭력 조치 없음은 검증된 수능 환산식으로 계산");const samyukSingleAction2027 = calculateRegularAdmission(samyukHumanities2027, {
  ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2],
});
assert.equal(samyukSingleAction2027.calculationVerified, true, "삼육대 단일 학교폭력 조치는 공식 감점 적용 후 계산");
const samyukMultipleActions2027 = calculateRegularAdmission(samyukHumanities2027, {
  ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2,5],
});
assert.equal(samyukMultipleActions2027.calculationVerified, false, "삼육대 복수 조치 누적 기준 미확인 시 최종 계산 보류");
assert.equal(samyukMultipleActions2027.formulaVerified, true, "삼육대 수능 환산식은 확인됐지만 복수 조치 기준만 대기");
assert.ok(samyukMultipleActions2027.missingRules.some((rule) => rule.includes("복수")));

// HUFS uses fixed-point Korean-history deductions after the 1,000-point multiplier.
const hufsDataModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hufs.ts", import.meta.url)));
const hufsHistoryRow = hufsDataModule.hufsAdmissions2027.find((row) => row.id === "hufs-seoul-가-malay-indonesia");
assert.ok(hufsHistoryRow);
assert.equal(hufsHistoryRow.inquiryConversionPending, false, "한국외대 2027 공식 탐구 변환표 반영 완료");
assert.equal(Object.keys(hufsHistoryRow.inquiryConversionTable ?? {}).length, 101, "한국외대 탐구 변환표 백분위 0~100 전 구간");
assert.deepEqual(
  [hufsHistoryRow.inquiryConversionTable?.["100"], hufsHistoryRow.inquiryConversionTable?.["93"], hufsHistoryRow.inquiryConversionTable?.["92"], hufsHistoryRow.inquiryConversionTable?.["50"], hufsHistoryRow.inquiryConversionTable?.["0"]],
  [69.24, 67.14, 65.85, 50.05, 30.39],
  "한국외대 공식 변환표 대표 백분위 값",
);
const hufsInquiryProbe2027 = calculateRegularAdmission({
  ...hufsHistoryRow,
  schoolViolencePenaltyRequired: false,
  schoolViolenceMultipleActionHandlingRequired: false,
  calculationVerified: true,
}, {
  ...sampleScore,
  inquiry1Type:"사탐", inquiry2Type:"과탐",
});
assert.equal(hufsInquiryProbe2027.calculationVerified, true, "한국외대 공식 탐구 변환표로 서울 모집단위 환산 계산");
assert.ok(hufsInquiryProbe2027.appliedComponents.includes("탐구 변환표준점수표"), "한국외대 공식 탐구 변환표 적용 표시");
const hufsHistoryFixture = {
  ...hufsHistoryRow,
  subjectMaximumScores: { korean:200, math:200, inquiry:400 },
  inquiryConversionRequired: false,
  inquiryConversionPending: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
};
const hufsHistoryGradeOne = calculateRegularAdmission(hufsHistoryFixture, {
  ...sampleScore, koreanHistoryGrade:1,
});
const hufsHistoryGradeFour = calculateRegularAdmission(hufsHistoryFixture, {
  ...sampleScore, koreanHistoryGrade:4,
});
assert.ok(Math.abs(hufsHistoryGradeOne.totalScore - hufsHistoryGradeFour.totalScore - 0.2) < 0.000001, "한국외대 한국사 4등급은 총점에서 0.2점 감점");
assert.equal(hufsHistoryGradeFour.calculationVerified, true, "한국외대 한국사 감점 산식 적용");
const hufsViolenceFixture = {
  ...hufsHistoryRow,
  subjectMaximumScores: { korean:200, math:200, inquiry:400 },
  inquiryConversionRequired: false,
  inquiryConversionPending: false,
  calculationVerified: true,
};
const hufsViolenceBase = calculateRegularAdmission(hufsViolenceFixture, {
  ...sampleScore, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
for (const [level, expectedPenalty] of [[1,10],[4,100],[6,200]]) {
  const result = calculateRegularAdmission(hufsViolenceFixture, {
    ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[level],
  });
  assert.equal(hufsViolenceBase.totalScore - result.totalScore, expectedPenalty,
    `한국외대 학교폭력 ${level}호 단일 조치 ${expectedPenalty}점 감점`);
  assert.equal(result.calculationVerified, true, `한국외대 학교폭력 ${level}호 단일 조치 계산`);
}
const hufsViolenceMultiple = calculateRegularAdmission(hufsViolenceFixture, {
  ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,4],
});
assert.equal(hufsViolenceMultiple.calculationVerified, false, "한국외대 복수 학교폭력 조치 처리 기준 미확인 시 최종 계산 보류");
assert.ok(hufsViolenceMultiple.missingRules.some((rule) => rule.includes("복수 학교폭력 조치")), "한국외대 복수 학교폭력 조치 기준 대기 사유 노출");
const hufsViolenceDisqualified = calculateRegularAdmission(hufsViolenceFixture, {
  ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[8],
});
assert.equal(hufsViolenceDisqualified.disqualified, true, "한국외대 학교폭력 8호는 사정 제외");


const sungshinDataModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url)));
const sungshinFormulaRow = sungshinDataModule.regularAdmissions2027SeoulExtra.find((row) => row.id === "sungshin-seoul-ga-math-fintech");
assert.ok(sungshinFormulaRow);
const sungshinViolenceBase = calculateRegularAdmission(sungshinFormulaRow, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[], schoolViolenceStatus:"해당 없음",
});
const sungshinViolenceLevelOne = calculateRegularAdmission(sungshinFormulaRow, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1],
});
assert.equal(sungshinViolenceBase.totalScore - sungshinViolenceLevelOne.totalScore, 3, "성신여대 학교폭력 1호 3점 감점");
const sungshinViolenceLevelSix = calculateRegularAdmission(sungshinFormulaRow, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[6],
});
assert.equal(sungshinViolenceBase.totalScore - sungshinViolenceLevelSix.totalScore, 20, "성신여대 학교폭력 6호 20점 감점");
const sungshinViolenceLevelSeven = calculateRegularAdmission(sungshinFormulaRow, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[7],
});
assert.equal(sungshinViolenceLevelSeven.disqualified, true, "성신여대 학교폭력 7호 불합격 처리");

const sungshinAdmissionRows = sungshinDataModule.regularAdmissions2027SeoulExtra.filter((row) => row.universityId === "sungshin-seoul");
assert.equal(sungshinAdmissionRows.length, 51, "성신여대 2027 일반학생전형 모집단위 51개");
assert.equal(sungshinAdmissionRows.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), 721, "성신여대 일반학생전형 모집인원 합계 721명");
assert.deepEqual(sungshinAdmissionRows.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount ?? 0;
  return totals;
}, { 가: 0, 나: 0, 다: 0 }), { 가: 411, 나: 274, 다: 36 }, "성신여대 가·나·다군 모집인원 합계");
for (const level of [8, 9]) {
  const result = calculateRegularAdmission(sungshinFormulaRow, {
    ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[level],
  });
  assert.equal(result.disqualified, true, `성신여대 학교폭력 ${level}호 불합격 처리`);
}
const sungshinMultipleMinorActions = calculateRegularAdmission(sungshinFormulaRow, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1, 2],
});
assert.ok(sungshinMultipleMinorActions.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"), "성신여대 복수 조치 기준 미확인 시 판정 보류");
assert.equal(sungshinMultipleMinorActions.calculationVerified, false, "성신여대 복수 조치 입력은 자동 확정하지 않음");



// Hongik's official school-violence table: levels 1-3 are individual percentage deductions,
// level 4 removes 100% of the score, and levels 5-9 are disqualifying.
const hongikAdmissionsModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hongik.ts", import.meta.url)));
const hongikNaturalAdmission = hongikAdmissionsModule.hongikSeoulAdmissions2027.find((row) => row.id === "hongik-seoul-da-electrical-electronics");
assert.ok(hongikNaturalAdmission);
const hongikNoViolence = calculateRegularAdmission(hongikNaturalAdmission, {
  ...sampleScore, schoolViolenceStatus: "해당 없음",
});
const hongikTwoMinorActions = calculateRegularAdmission(hongikNaturalAdmission, {
  ...sampleScore, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1,2],
});
assert.ok(Math.abs(hongikTwoMinorActions.totalScore - hongikNoViolence.totalScore * 0.97) < 0.000001, "홍익대 학교폭력 1호·2호는 1%+2% 개별 감점");
const hongikLevelFour = calculateRegularAdmission(hongikNaturalAdmission, {
  ...sampleScore, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4],
});
assert.equal(hongikLevelFour.totalScore, 0, "홍익대 학교폭력 4호는 전형 총점 100% 감점");
const hongikLevelFive = calculateRegularAdmission(hongikNaturalAdmission, {
  ...sampleScore, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [5],
});
assert.equal(hongikLevelFive.disqualified, true, "홍익대 학교폭력 5호는 부적합 처리");

// Sejong creative arts uses Korean 50% + English 50% on a 500-point CSAT scale.
// Korean history and inquiry are eligibility requirements, not scored components.
const sejongCreativeFixture = {
  id: "sejong-creative-smoke",
  universityName: "세종대학교",
  scoreMetric: "표준점수",
  calculationMode: "normalized-standard-sum",
  subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
  koreanWeight: 50, mathWeight: 0, englishWeight: 50, inquiryWeight: 0,
  inquirySubjects: 2, inquiryAggregation: "sum",
  finalScoreMultiplier: 500,
  englishMaximumScore: 200,
  englishGradeTable: { 1: 200, 2: 195, 3: 190, 4: 185, 5: 170, 6: 150, 7: 120, 8: 100, 9: 0 },
  additionalEligibilityRequired: true,
  additionalEligibilityNote: "창의소프트학부 필수 수능영역 응시 여부 확인 필요",
  koreanHistoryRequired: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
};
const sejongCreativeUnknown = calculateRegularAdmission(sejongCreativeFixture, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 1, additionalEligibilityStatus: "미확인",
});
assert.ok(sejongCreativeUnknown.missingRules.includes("창의소프트학부 필수 수능영역 응시 여부 확인 필요"));
const sejongCreativeResult = calculateRegularAdmission(sejongCreativeFixture, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 1, additionalEligibilityStatus: "충족",
});
const sejongCreativeExpected = ((134 / 200 * 50 + 195 / 200 * 50) / 100) * 500;
assert.ok(Math.abs(sejongCreativeResult.totalScore - sejongCreativeExpected) < 0.000001);
const sejongCreativeHistoryIndependent = calculateRegularAdmission(sejongCreativeFixture, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 9, additionalEligibilityStatus: "충족",
});
assert.ok(Math.abs(sejongCreativeResult.totalScore - sejongCreativeHistoryIndependent.totalScore) < 0.000001, "창의소프트학부는 한국사 가산점 미적용");

const seokyeongModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-seokyeong.ts", import.meta.url)));
const seokyeongRow = seokyeongModule.seokyeongAdmissions2027.find((row) => row.id === "seokyeong-seoul-ga-free-major");
assert.ok(seokyeongRow);
const seokyeongScore = {
  ...sampleScore, koreanPercentile:90, mathPercentile:80, inquiry1Percentile:70, inquiry2Percentile:60,
  englishGrade:2, koreanHistoryGrade:1, schoolViolenceStatus:"해당 없음",
};
const seokyeongResult = calculateRegularAdmission(seokyeongRow, seokyeongScore);
assert.ok(Math.abs(seokyeongResult.totalScore - 865) < 0.000001, `서경대 상위 2개 영역 40%+40%, 영어 20%, 한국사 +5: actual=${seokyeongResult.totalScore}, missing=${seokyeongResult.missingRules.join("|")}`);
assert.equal(seokyeongResult.calculationVerified, true, "서경대 정시 수능우수자 환산식 검증");
const seokyeongViolence = calculateRegularAdmission(seokyeongRow, {
  ...seokyeongScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4,5],
});
assert.ok(Math.abs(seokyeongViolence.totalScore - 765) < 0.000001, "서경대 학교폭력 4·5호 누적 각 50점 감점");
assert.equal(seokyeongViolence.calculationVerified, true, "서경대 복수 학교폭력 조치 누적 감점 검증");


const khuInquiryTableModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-khu-inquiry.ts", import.meta.url)));
const khuInquiryModuleStubs2027 = { "./data2027-khu-inquiry": khuInquiryTableModule2027 };
const khuSeoulModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-khu-seoul.ts", import.meta.url)), khuInquiryModuleStubs2027);
const khuSeoulStandard = khuSeoulModule.khuSeoulAdmissions2027.find((row) => row.id === "khu-seoul-ga-autonomous");
const khuSeoulPractical = khuSeoulModule.khuSeoulAdmissions2027.find((row) => row.id === "khu-seoul-ga-composition");
assert.ok(khuSeoulStandard && khuSeoulPractical);
const khuSeoulBaseScore = { korean:134, koreanPercentile:99, math:136, mathPercentile:98, englishGrade:2, inquiry1:64, inquiry1Percentile:96, inquiry2:67, inquiry2Percentile:99, koreanHistoryGrade:5, mathType:"미적분", inquiryType:"과탐", inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"해당 없음" };
const khuSeoulBase = calculateRegularAdmission({
  ...khuSeoulStandard, inquiryConversionRequired:false, inquiryConversionPending:false,
}, khuSeoulBaseScore);
const khuSeoulOneAction = calculateRegularAdmission({
  ...khuSeoulStandard, inquiryConversionRequired:false, inquiryConversionPending:false,
}, { ...khuSeoulBaseScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1] });
assert.ok(Math.abs(khuSeoulBase.totalScore - khuSeoulOneAction.totalScore - 6) < 0.000001,
  "경희대 서울 수능위주 600점 만점 기준 1~3호 1% 감점은 6점");
const khuSeoulPracticalBase = calculateRegularAdmission({
  ...khuSeoulPractical, inquiryConversionRequired:false, inquiryConversionPending:false,
}, khuSeoulBaseScore);
const khuSeoulPracticalAction = calculateRegularAdmission({
  ...khuSeoulPractical, inquiryConversionRequired:false, inquiryConversionPending:false,
}, { ...khuSeoulBaseScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4] });
assert.ok(Math.abs(khuSeoulPracticalBase.totalScore - khuSeoulPracticalAction.totalScore - 50) < 0.000001,
  "경희대 서울 실기위주 1,000점 만점 기준 4~5호 5% 감점은 50점");
const khuSeoulMultiple = calculateRegularAdmission(khuSeoulStandard, {
  ...khuSeoulBaseScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,4],
});
assert.ok(khuSeoulMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));
const khuSeoulDisqualified = calculateRegularAdmission(khuSeoulStandard, {
  ...khuSeoulBaseScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[9],
});
assert.equal(khuSeoulDisqualified.disqualified, true, "경희대 서울 9호 결격");

const suwonFixedRankedSmoke = calculateRegularAdmission({
  id: "suwon-fixed-ranked-smoke",
  universityId: "suwon",
  universityName: "수원대학교",
  region: "경기",
  department: "인문계열 예시",
  majorGroup: "인문·사회",
  group: "나",
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 0, mathWeight: 0, englishWeight: 0, inquiryWeight: 0,
  inquirySubjects: 1,
  calculationMode: "normalized-standard-sum",
  fixedAreaRankedWeights: { fixedAreas: [{ area: "korean", weight: 30 }], rankedAreas: ["math", "english", "inquiry"], rankedWeights: [30, 25, 15] },
  englishGradeTable: { 1: 100, 2: 97 },
  finalScoreMultiplier: 1000,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
  sourceUrl: "https://example.invalid",
  verifiedAt: "2026-12-01",
}, {
  korean: 80, koreanPercentile: 80,
  math: 90, mathPercentile: 90,
  englishGrade: 1,
  inquiry1: 70, inquiry1Percentile: 70,
});
assert.equal(suwonFixedRankedSmoke.baseScore, 870, "수원대 고정 국어 30% + 나머지 3개 영역 성적순 30·25·15% 계산");
assert.equal(suwonFixedRankedSmoke.calculationVerified, true);

const englishScale200Point = calculateRegularAdmission({
  id: "english-200-point-scale",
  universityId: "scale-test",
  universityName: "영어 200점 환산 테스트",
  region: "서울",
  department: "테스트학과",
  majorGroup: "전체",
  group: "가",
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  koreanWeight: 25,
  mathWeight: 25,
  englishWeight: 25,
  inquiryWeight: 25,
  inquirySubjects: 1,
  calculationMode: "normalized-standard-sum",
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  englishGradeTable: { 1: 200, 2: 180, 3: 160 },
  englishMaximumScore: 200,
  finalScoreMultiplier: 1000,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
  sourceUrl: "https://example.invalid",
  verifiedAt: "2026-11-24",
}, {
  korean: 100, koreanPercentile: 100,
  math: 100, mathPercentile: 100,
  englishGrade: 1,
  inquiry1: 100, inquiry1Percentile: 100,
});
assert.equal(englishScale200Point.baseScore, 1000, "200-point English conversion must be normalized against 200, not 100");
assert.equal(englishScale200Point.calculationVerified, true);
const wrongInquiryCombination = calculateRegularAdmission({
  id: "science-inquiry-eligibility",
  universityId: "eligibility-test",
  universityName: "탐구 응시유형 테스트",
  region: "서울",
  department: "약학과",
  majorGroup: "의약·보건",
  group: "가",
  scoreMetric: "백분위",
  subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
  koreanWeight:25, mathWeight:35, englishWeight:20, inquiryWeight:20,
  inquirySubjects:2, inquiryAggregation:"mean",
  inquiryTypeBonusRequired:true,
  inquiryTypeBonusRate: { "사탐":0, "과탐":0, "직탐":0 },
  inquiryBonusRequiresSameType:"과탐",
  calculationMode:"normalized-standard-sum",
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  englishGradeTable:{1:100},
  finalScoreMultiplier:1000,
  calculationVerified:false,
  sourceUrl:"https://example.invalid",
  verifiedAt:"2026-11-24",
}, {
  korean:90,koreanPercentile:90,math:90,mathPercentile:90,mathType:"미적분",
  englishGrade:1,inquiry1:90,inquiry1Percentile:90,inquiry1Type:"사탐",
  inquiry2:90,inquiry2Percentile:90,inquiry2Type:"과탐",
});
assert.ok(wrongInquiryCombination.missingRules.some((rule) => rule.includes("과탐 2과목 응시 필수")));
const result = calculateRegularAdmission(cauNatural, sampleScore);
assert.equal(result.calculationVerified, true);
assert.equal(result.missingRules.length, 0);
assert.ok(Math.abs(result.totalScore - 811.194175) < 0.000001);
assert.ok(result.appliedComponents.includes("미인정 결석 일수 출결 환산"));

const cauWithViolenceRequirement = calculateRegularAdmission(
  { ...cauNatural, schoolViolencePenaltyRequired: true, schoolViolencePenaltyNote: "학교폭력 조치사항 입력 필요" },
  sampleScore,
);
assert.equal(cauWithViolenceRequirement.calculationVerified, false);
assert.ok(cauWithViolenceRequirement.missingRules.some((rule) => rule.includes("학교폭력")));

const missingTable = calculateRegularAdmission(
  { ...cauNatural, inquiryConversionTable: undefined },
  sampleScore,
);
assert.equal(missingTable.calculationVerified, false);
assert.ok(missingTable.missingRules.some((rule) => rule.includes("탐구 변환표준점수표")));

const missingAttendance = calculateRegularAdmission(
  { ...cauNatural, attendanceScoreByAbsenceDays: undefined },
  { ...sampleScore, unexcusedAbsenceDays: undefined },
);
assert.equal(missingAttendance.calculationVerified, false);
assert.ok(missingAttendance.missingRules.some((rule) => rule.includes("출결")));

const mixedInquiry = calculateRegularAdmission(
  cauNatural,
  { ...sampleScore, inquiryType: "혼합" },
);
assert.equal(mixedInquiry.calculationVerified, false);
assert.ok(mixedInquiry.missingRules.some((rule) => rule.includes("과목별")));


const snuPolicySource = readFileSync(new URL("../lib/regular/data2027-snu.ts", import.meta.url), "utf8");
assert.match(snuPolicySource, /학교폭력 관련 기재사항은 정성평가하여 최종점수에 반영/);
assert.match(snuPolicySource, /호수별 정량 감점표는 없어 자동 점수화하지 않으며/);
const snuGeneral = {
  ...cauNatural,
  id: "snu-engine-smoke",
  universityName: "서울대학교",
  koreanWeight: 100,
  mathWeight: 120,
  inquiryWeight: 80,
  inquiryAggregation: "sum",
  subjectMetrics: { korean: "표준점수", math: "표준점수", inquiry: "표준점수" },
  calculationMode: "weighted-sum-with-additive-bonuses",
  subjectScoreMultiplier: 1,
  finalScoreMultiplier: 1,
  englishGradeTable: { 1: 0, 2: -0.5, 3: -2, 4: -4, 5: -6, 6: -8, 7: -10, 8: -12, 9: -14 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -0.4, 5: -0.8, 6: -1.2, 7: -1.6, 8: -2, 9: -2.4 },
  inquiryConversionRequired: false,
  inquiryConversionTable: undefined,
  inquiryTypeBonusRequired: false,
  inquiryTypeBonusRate: undefined,
  koreanHistoryRequired: true,
  attendanceScoreByAbsenceDays: undefined,
  studentRecordWeight: 20,
  curriculumEvaluationRequired: true,
  cohortNormalizationRequired: true,
  scienceCombinationAdjustmentRequired: true,
  scienceCombinationBonusPoints: { "I+I": 0, "I+II": 3, "II+II": 5 },
};
const snuResult = calculateRegularAdmission(snuGeneral, sampleScore);
assert.ok(Math.abs(snuResult.baseScore - 402.0) < 0.000001);
assert.equal(snuResult.calculationVerified, false);
assert.ok(snuResult.missingRules.some((rule) => rule.includes("최고·최저점")));
assert.ok(snuResult.missingRules.some((rule) => rule.includes("교과평가")));
assert.ok(snuResult.missingRules.some((rule) => rule.includes("과학탐구")));

const snuWithScienceLevels = calculateRegularAdmission(snuGeneral, {
  ...sampleScore,
  inquiry1ScienceLevel: "I",
  inquiry2ScienceLevel: "II",
});
assert.ok(Math.abs(snuWithScienceLevels.totalScore - 403.7) < 0.000001);
assert.ok(snuWithScienceLevels.appliedComponents.includes("과학탐구 조합별 조정점수"));
assert.ok(!snuWithScienceLevels.missingRules.some((rule) => rule.includes("과학탐구")));
const snuHumanitiesNoScienceBonus = calculateRegularAdmission({
  ...snuGeneral,
  scienceCombinationAdjustmentRequired:false,
  scienceCombinationBonusPoints:undefined,
}, {
  ...sampleScore,
  inquiry1ScienceLevel:"I",
  inquiry2ScienceLevel:"II",
});
assert.ok(!snuHumanitiesNoScienceBonus.appliedComponents.includes("과학탐구 조합별 조정점수"),
  "서울대 인문계열 등 유형 Ⅰ 모집단위에는 과학탐구 조정점수를 적용하지 않음");


const koreaNatural = {
  ...cauNatural,
  id: "korea-natural-smoke",
  koreanWeight: 100,
  mathWeight: 120,
  inquiryWeight: 100,
  subjectScoreMultiplier: 1,
  finalScoreMultiplier: 1000 / 640,
  englishGradeTable: { 1: 0, 2: -3, 3: -6, 4: -9, 5: -12, 6: -15, 7: -18, 8: -21, 9: -24 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.2, 6: -0.4, 7: -0.6, 8: -0.8, 9: -2 },
  gradeAdjustmentsAfterFinalMultiplier: true,
  studentRecordWeight: undefined,
  curriculumEvaluationRequired: false,
  scienceCombinationAdjustmentRequired: false,
  inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
};
const koreaResult = calculateRegularAdmission(koreaNatural, sampleScore);
const koreaExpectedBase = (134 + 136 * 1.2 + (65.34 + 67.24) * 1.03) * (1000 / 640);
assert.ok(Math.abs(koreaResult.baseScore - koreaExpectedBase) < 0.000001);
assert.ok(Math.abs(koreaResult.totalScore - (koreaExpectedBase - 3.2)) < 0.000001);
assert.ok(koreaResult.appliedComponents.includes("영어 등급 가산점"));

const koreaViolence = {
  ...koreaNatural,
  id: "korea-school-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1: 1, 2: 1, 3: 1, 4: 3, 5: 3, 6: 7, 7: 7, 8: 20, 9: 20 },
};
const koreaViolenceResult = calculateRegularAdmission(koreaViolence, {
  ...sampleScore,
  schoolViolenceStatus: "조치 있음",
  schoolViolenceActionLevels: [2, 5],
});
assert.ok(Math.abs(koreaViolenceResult.totalScore - (koreaResult.totalScore - 4)) < 0.000001);
assert.ok(koreaViolenceResult.appliedComponents.includes("학교폭력 조치 호수별 개별 감점"));
const koreaViolencePolicySource = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
assert.match(koreaViolencePolicySource, /KOREA_SCHOOL_VIOLENCE_PENALTY = \{ 1: 1, 2: 1, 3: 1, 4: 3, 5: 3, 6: 7, 7: 7, 8: 20, 9: 20 \}/);
assert.match(koreaViolencePolicySource, /복수 조치사항은 각 조치별 감점을 합산/);
assert.ok(Math.abs(koreaViolenceResult.totalScore - (koreaResult.totalScore - 4)) < 0.000001, "고려대 2호+5호 병행 시 공식 예시대로 4점 합산 감점");
const koreaViolenceMissing = calculateRegularAdmission(koreaViolence, {
  ...sampleScore,
  schoolViolenceStatus: "조치 있음",
  schoolViolenceActionLevels: [],
});
assert.ok(koreaViolenceMissing.missingRules.some((rule) => rule.includes("조치 호수")));

const koreaCurriculumScore = {
  ...koreaNatural,
  id: "korea-curriculum-engine-smoke",
  studentRecordWeight: 20,
  studentRecordScoreRequired: true,
  studentRecordScoreMax: 200,
};
const koreaCurriculumResult = calculateRegularAdmission(koreaCurriculumScore, {
  ...sampleScore,
  studentRecordAverageGrade: 1.5,
});
const koreaCurriculumExpected = koreaExpectedBase * 0.8 + (-3.2 * 0.8) + 199;
assert.ok(Math.abs(koreaCurriculumResult.totalScore - koreaCurriculumExpected) < 0.000001, `Korea curriculum score mismatch: actual=${koreaCurriculumResult.totalScore}, expected=${koreaCurriculumExpected}, base=${koreaCurriculumResult.baseScore}, bonus=${koreaCurriculumResult.bonus}`);
assert.ok(koreaCurriculumResult.appliedComponents.includes("학생부 교과평균등급 환산(수능 80% + 교과 20%)"));
const koreaCurriculumMissing = calculateRegularAdmission(koreaCurriculumScore, sampleScore);
assert.ok(koreaCurriculumMissing.missingRules.some((rule) => rule.includes("교과평균등급 입력 필요")));

const yonseiType1 = {
  ...koreaNatural,
  id: "yonsei-type1-smoke",
  koreanWeight: 150,
  mathWeight: 100,
  inquiryWeight: 100,
  finalScoreMultiplier: 950 / 800,
  gradeAdjustmentsAfterFinalMultiplier: false,
  inquiryTypeBonusRate: { 사탐: 0.03, 과탐: 0, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 95, 3: 87.5, 4: 75, 5: 60, 6: 40, 7: 25, 8: 12.5, 9: 5 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -0.2, 6: -0.4, 7: -0.6, 8: -0.8, 9: -1 },
  curriculumEvaluationRequired: true,
  studentRecordWeight: 50,
  scienceCombinationAdjustmentRequired: false,
};
const yonseiResult = calculateRegularAdmission(yonseiType1, {
  ...sampleScore,
  inquiry1Type: "사탐",
  inquiry2Type: "사탐",
});
const yonseiExpectedRaw = 134 * 1.5 + 136 + (65.34 + 67.24) * 1.03 + 95 - 0.2;
assert.ok(Math.abs(yonseiResult.totalScore - yonseiExpectedRaw * (950 / 800)) < 0.000001);
assert.ok(yonseiResult.missingRules.some((rule) => rule.includes("교과평가")));
assert.equal(yonseiResult.calculationVerified, false);


const sogang = {
  ...cauNatural,
  id: "sogang-engine-smoke",
  koreanWeight: 110,
  mathWeight: 130,
  inquiryWeight: 60,
  englishWeight: 100,
  inquiryAggregation: "sum",
  languageMathMode: "고득점 우선",
  calculationMode: "weighted-sum-with-additive-bonuses",
  subjectScoreMultiplier: 1,
  finalScoreMultiplier: 1,
  inquiryConversionRequired: true,
  inquiryConversionPending: false,
  inquiryConversionTable: { "96": 64.3, "99": 67.4 },
  englishGradeTable: { 1: 100, 2: 99.5, 3: 98.5, 4: 97, 5: 95, 6: 92.5, 7: 89.5, 8: 86, 9: 82 },
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.5, 6: 9, 7: 8.5, 8: 8, 9: 7.5 },
  inquiryTypeBonusRequired: false,
  schoolViolencePenaltyRequired: false,
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
  scienceCombinationAdjustmentRequired: false,
  calculationVerified: true,
};
const sogangOfficialExampleScore = {
  ...sampleScore, korean:128, math:135, inquiry1:64.3, inquiry2:67.4,
  englishGrade:2, koreanHistoryGrade:3,
};
const sogangResult = calculateRegularAdmission(sogang, sogangOfficialExampleScore);
assert.ok(Math.abs(sogangResult.totalScore - 504.82) < 0.000001, "서강대 2027 공식 수능 환산 예시 504.82점");
assert.equal(sogangResult.calculationVerified, true);
const sogangSchoolViolence = calculateRegularAdmission({
  ...sogang, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:100},
  schoolViolenceDisqualificationLevels:[2,3,4,5,6,7,8,9], schoolViolenceUseMostSevereOnly:true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1] });
assert.ok(Math.abs(sogangSchoolViolence.totalScore - 404.82) < 0.000001, "서강대 학교폭력 1호 100점 감점");
const sogangSchoolViolenceDisqualified = calculateRegularAdmission({
  ...sogang, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:100},
  schoolViolenceDisqualificationLevels:[2,3,4,5,6,7,8,9], schoolViolenceUseMostSevereOnly:true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2] });
assert.equal(sogangSchoolViolenceDisqualified.disqualified, true, "서강대 학교폭력 2~9호 부적격");
const uosCappedViolence = calculateRegularAdmission({
  ...sogang,
  id: "uos-capped-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: {1:1,2:1,3:1,4:10,5:10,6:20,7:20,8:30,9:30},
  schoolViolencePenaltyCap: 30,
  schoolViolenceMultipleActionHandlingRequired: false,
  schoolViolenceCommitteeReviewRequired: true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4,8] });
assert.ok(Math.abs(uosCappedViolence.totalScore - (sogangResult.totalScore - 30)) < 0.000001, "서울시립대 복수 조치 40점은 공식 상한 30점으로 제한");
assert.ok(uosCappedViolence.appliedComponents.includes("학교폭력 조치 호수별 개별 감점"), "서울시립대 복수 조치 중복 감점 적용");
assert.ok(uosCappedViolence.missingRules.some((rule) => rule.includes("입학전형위원회 별도 심의")), "서울시립대 위원회 심의는 정량 감점과 별도 확인");

const sookmyungCappedViolence = calculateRegularAdmission({
  ...sogang, schoolViolencePenaltyRequired:true,  schoolViolencePenaltyByLevel:{1:1,2:10,3:10,4:30,5:40,6:50,7:50,8:100,9:100},
  schoolViolencePenaltyCap:100,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[8,9] });
assert.ok(Math.abs(sookmyungCappedViolence.totalScore - (sogangResult.totalScore - 100)) < 0.000001, "숙명여대 복수 조치 감점은 합산 후 최대 100점으로 제한");

const ewhaPending = calculateRegularAdmission({
  ...sogang,
  id: "ewha-normalized-smoke",
  calculationMode: "normalized-standard-sum",
  koreanWeight: 30,
  mathWeight: 30,
  englishWeight: 20,
  inquiryWeight: 20,
  inquiryConversionRequired: true,
  inquiryConversionTable: undefined,
  subjectMaximumScores: undefined,
  englishGradeTable: { 1: 100, 2: 98, 3: 94, 4: 88, 5: 84, 6: 80, 7: 76, 8: 72, 9: 68 },
}, sampleScore);
const hongikOnePercent = calculateRegularAdmission({
  ...sogang,
  id: "hongik-one-percent-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.02, 3:0.03, 4:1 },
  schoolViolenceDisqualificationLevels: [5,6,7,8,9],
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1] });
assert.ok(Math.abs(hongikOnePercent.totalScore - sogangResult.totalScore * 0.99) < 0.000001, "홍익대 1호 조치는 전형 총점의 1% 감점");
const hongikMultiAction = calculateRegularAdmission({
  ...sogang,
  id: "hongik-multi-action-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.02, 3:0.03, 4:1, 5:1 },
  schoolViolenceDisqualificationLevels: [6,7,8,9],
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,2] });
assert.ok(Math.abs(hongikMultiAction.totalScore - sogangResult.totalScore * 0.97) < 0.000001, "홍익대 복수 조치는 각 조치별 비율을 개별 합산");
const hongikZeroScore = calculateRegularAdmission({
  ...sogang,
  id: "hongik-zero-score-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.02, 3:0.03, 4:1, 5:1 },
  schoolViolenceDisqualificationLevels: [6,7,8,9],
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4] });
assert.equal(hongikZeroScore.totalScore, 0, "홍익대 4호는 전형 총점 100% 감점으로 0점");
const hongikLevelFiveDisqualified = calculateRegularAdmission({
  ...sogang,
  id: "hongik-level-five-disqualification-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.02, 3:0.03, 4:1 },
  schoolViolenceDisqualificationLevels: [5,6,7,8,9],
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[5] });
assert.equal(hongikLevelFiveDisqualified.disqualified, true, "홍익대 5호부터는 부적합 처리");
const ewhaSingleTenPercent = calculateRegularAdmission({
  ...sogang,
  id: "ewha-ten-percent-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:0.20, 3:0.20, 4:0.40, 5:0.40, 6:0.60, 7:0.60 },
  schoolViolencePenaltyBaseScore: 1000,
  schoolViolenceDisqualificationLevels: [8,9],
  schoolViolenceMultipleActionHandlingRequired: true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1] });
assert.ok(Math.abs(ewhaSingleTenPercent.totalScore - (sogangResult.totalScore - 100)) < 0.000001, "이화여대 1호는 전형 만점 1,000점의 10%인 100점 감점");
const ewhaMultipleHold = calculateRegularAdmission({
  ...sogang,
  id: "ewha-multi-action-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:0.20, 3:0.20, 4:0.40, 5:0.40, 6:0.60, 7:0.60 },
  schoolViolencePenaltyBaseScore: 1000,
  schoolViolenceDisqualificationLevels: [8,9],
  schoolViolenceMultipleActionHandlingRequired: true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,2] });
assert.ok(ewhaMultipleHold.missingRules.some((rule) => rule.includes("복수 학교폭력 조치")));
const ewhaDisqualified = calculateRegularAdmission({
  ...sogang,
  id: "ewha-disqualified-violence-smoke",
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:0.20, 3:0.20, 4:0.40, 5:0.40, 6:0.60, 7:0.60 },
  schoolViolencePenaltyBaseScore: 1000,
  schoolViolenceDisqualificationLevels: [8,9],
  schoolViolenceMultipleActionHandlingRequired: true,
}, { ...sogangOfficialExampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[8] });
assert.equal(ewhaDisqualified.disqualified, true, "이화여대 8~9호는 부적격");

assert.equal(ewhaPending.calculationVerified, false);
assert.ok(ewhaPending.missingRules.some((rule) => rule.includes("최고점")));
assert.ok(ewhaPending.missingRules.some((rule) => rule.includes("탐구 변환표준점수표")));


const ewhaComplete = calculateRegularAdmission({
  ...sogang,
  id: "ewha-normalized-complete-smoke",
  calculationMode: "normalized-standard-sum",
  koreanWeight: 30,
  mathWeight: 30,
  englishWeight: 20,
  inquiryWeight: 20,
  inquiryConversionRequired: true,
  inquiryConversionTable: { "96": 64.3, "99": 67.4 },
  inquiryTypeBonusRequired: false,
  subjectMaximumScores: { korean: 150, math: 150, inquiry: 140 },
  finalScoreMultiplier: 1000,
  gradeAdjustmentsAfterFinalMultiplier: true,
  englishGradeTable: { 1: 100, 2: 98, 3: 94, 4: 88, 5: 84, 6: 80, 7: 76, 8: 72, 9: 68 },
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 9.8, 5: 9.6, 6: 9.4, 7: 9.2, 8: 9, 9: 8.5 },
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
  calculationVerified: true,
}, sampleScore);
const ewhaExpectedBase = (
  (134 / 150 * 30) +
  (136 / 150 * 30) +
  ((64.3 + 67.4) / 140 * 20) +
  (98 / 100 * 20)
) * 10;
assert.ok(Math.abs(ewhaComplete.baseScore - ewhaExpectedBase) < 0.000001);
assert.ok(Math.abs(ewhaComplete.totalScore - (ewhaExpectedBase + 9.6)) < 0.000001);
assert.equal(ewhaComplete.calculationVerified, true);


const khuNatural = {
  ...cauNatural,
  id: "khu-natural-smoke",
  koreanWeight: 25,
  mathWeight: 40,
  inquiryWeight: 35,
  inquiryAggregation: "sum",
  subjectScoreMultiplier: 3,
  finalScoreMultiplier: 1,
  gradeAdjustmentsAfterFinalMultiplier: true,
  inquiryConversionTable: { "96": 65.34, "99": 67.24 },
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: { 사탐: 0, 과탐: 0, 직탐: 0 },
  inquiryTypeBonusPerSubject: { 과탐: 4 },
  englishGradeTable: { 1: 0, 2: 0, 3: -2, 4: -4, 5: -8, 6: -12, 7: -18, 8: -24, 9: -30 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -4, 7: -8, 8: -14, 9: -20 },
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
  scienceCombinationAdjustmentRequired: false,
};
const khuResult = calculateRegularAdmission(khuNatural, sampleScore);
const khuExpected = (134 * 0.25 + 136 * 0.4 + (65.34 + 4 + 67.24 + 4) * 0.35) * 3 - 2;
assert.ok(Math.abs(khuResult.totalScore - khuExpected) < 0.000001);
assert.equal(khuResult.calculationVerified, true);
assert.ok(khuResult.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"));


// Sookmyung 2027 normalized formula, subject-level inquiry bonus, and official history points.
const sookmyung = {
  id: "sookmyung-humanities-smoke",
  universityName: "숙명여자대학교",
  scoreMetric: "표준점수",
  calculationMode: "normalized-standard-sum",
  subjectScoreMultiplier: 1,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
  koreanWeight: 35,
  mathWeight: 25,
  englishWeight: 15,
  inquiryWeight: 25,
  inquirySubjects: 2,
  inquiryAggregation: "sum",
  inquiryConversionTable: { "96": 64.3, "99": 67.4 },
  subjectMaximumScores: { korean: 150, math: 150, inquiry: 140 },
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: { 사탐: 0.03, 과탐: 0, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 98, 3: 94, 4: 88, 5: 80, 6: 70, 7: 60, 8: 40, 9: 20 },
  koreanHistoryRequired: true,
  koreanHistoryGradePoints: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 2, 6: 2, 7: 1, 8: 1, 9: 1 },
  finalScoreMultiplier: 1000,
  gradeAdjustmentsAfterFinalMultiplier: true,
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
};
const sookmyungResult = calculateRegularAdmission(sookmyung, {
  ...sampleScore, inquiry1Type: "사탐", inquiry2Type: "사탐", englishGrade: 2, koreanHistoryGrade: 5,
});
const sookmyungExpected = (
  (134 / 150 * 35) +
  (136 / 150 * 25) +
  (98 / 100 * 15) +
  ((64.3 * 1.03 + 67.4 * 1.03) / 140 * 25)
) * 10 + 2;
assert.ok(Math.abs(sookmyungResult.totalScore - sookmyungExpected) < 0.000001);
assert.equal(sookmyungResult.calculationVerified, true);
const sookmyungNatural = calculateRegularAdmission({
  ...sookmyung, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
}, { ...sampleScore, inquiry1Type: "과탐", inquiry2Type: "과탐" });
assert.equal(sookmyungNatural.calculationVerified, true);
const sookmyungBestInquiry = {
  ...sookmyung,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  inquiryTypeBonusRequired: false,
};
const sookmyungInquiryFirstOnly = calculateRegularAdmission(sookmyungBestInquiry, {
  ...sampleScore, inquiry1Percentile: 96, inquiry2Percentile: undefined,
});
const sookmyungInquirySecondOnly = calculateRegularAdmission(sookmyungBestInquiry, {
  ...sampleScore, inquiry1Percentile: undefined, inquiry2Percentile: 96,
});
const sookmyungInquiryHighestOnly = calculateRegularAdmission(sookmyungBestInquiry, {
  ...sampleScore, inquiry1Percentile: undefined, inquiry2Percentile: 99,
});
const sookmyungInquiryBoth = calculateRegularAdmission(sookmyungBestInquiry, {
  ...sampleScore, inquiry1Percentile: 96, inquiry2Percentile: 99,
});
assert.equal(sookmyungInquiryFirstOnly.calculationVerified, true, "숙명여대 상위 1과목은 탐구1만 입력해도 계산 가능");
assert.equal(sookmyungInquirySecondOnly.totalScore, sookmyungInquiryFirstOnly.totalScore, "숙명여대 상위 1과목은 탐구2만 입력해도 동일하게 계산");
assert.equal(sookmyungInquiryBoth.totalScore, sookmyungInquiryHighestOnly.totalScore, "숙명여대 탐구 2과목 입력 시 변환점수 상위 과목 반영");



// 2027 normalized formulas: Konkuk A/B, Dongguk math/science bonus, Kookmin subject bonuses.

const normFixture = {
  id: "normalized-fixture", universityName: "test", region: "서울", department: "test", majorGroup: "전체", group: "가",
  scoreMetric: "표준점수", calculationMode: "normalized-standard-sum",
  subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 }, finalScoreMultiplier: 1000,
  koreanWeight: 40, mathWeight: 30, englishWeight: 10, inquiryWeight: 20, inquirySubjects: 2, inquiryAggregation: "sum",
  inquiryConversionRequired: false, englishGradeTable: { 1: 100, 2: 98.5, 3: 97, 4: 95, 5: 92.5, 6: 90, 7: 85, 8: 80, 9: 75 },
  koreanHistoryRequired: true, koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -1, 6: -1.75, 7: -3, 8: -4.25, 9: -5 },
  gradeAdjustmentsAfterFinalMultiplier: true, schoolViolencePenaltyRequired: false, calculationVerified: true,
};

const cauLegacyViolence = { ...normFixture, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:10,2:10,3:10,4:50,5:50,6:100,7:100}, schoolViolenceDisqualificationLevels:[8,9], schoolViolenceUseMostSevereOnly:true, schoolViolenceMultipleActionHandlingRequired:false };
const cauLegacyViolenceBase = calculateRegularAdmission({...cauLegacyViolence,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [level, penalty] of [[1,10],[2,10],[3,10],[4,50],[5,50],[6,100],[7,100]]) {
  const result = calculateRegularAdmission(cauLegacyViolence,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.equal(cauLegacyViolenceBase.totalScore-result.totalScore,penalty,"중앙대 구형 데이터 호수별 감점 기준 일치");
}
const cauLegacyMostSevere = calculateRegularAdmission(cauLegacyViolence,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[1,6]});
assert.equal(cauLegacyViolenceBase.totalScore-cauLegacyMostSevere.totalScore,100,"중앙대 복수 조치는 높은 호수 1건만 반영");
const cauLegacyDisqualified = calculateRegularAdmission(cauLegacyViolence,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[8]});
assert.equal(cauLegacyDisqualified.disqualified,true,"중앙대 8~9호 부적격");

const myongjiViolenceAdmission = { ...normFixture, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:0,2:0,3:0,4:150,5:150,6:300,7:300}, schoolViolenceDisqualificationLevels:[8,9], schoolViolenceMultipleActionHandlingRequired:true };
const myongjiViolenceBase = calculateRegularAdmission({...myongjiViolenceAdmission,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [level, penalty] of [[1,0],[2,0],[3,0],[4,150],[5,150],[6,300],[7,300]]) {
  const result = calculateRegularAdmission(myongjiViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.equal(myongjiViolenceBase.totalScore-result.totalScore,penalty,"명지대 서울캠퍼스 학교폭력 호수별 감점 검증");
}
const myongjiViolenceDisqualified = calculateRegularAdmission(myongjiViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[8]});
assert.equal(myongjiViolenceDisqualified.disqualified,true,"명지대 서울캠퍼스 8~9호 결격 처리");
const myongjiMultipleViolence = calculateRegularAdmission(myongjiViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[4,6]});
assert.ok(myongjiMultipleViolence.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"),"명지대 복수 조치 처리 기준 미확인 시 판정 보류");

const dongdukFormulaStart = seoulExtraSource.indexOf("const dongdukAdmissions2027");
const dongdukFormulaEnd = seoulExtraSource.indexOf("// 2027학년도 명지대학교", dongdukFormulaStart);
const dongdukFormulaBlock = seoulExtraSource.slice(dongdukFormulaStart, dongdukFormulaEnd);
assert.match(dongdukFormulaBlock, /languageMathMode: pharmacy \? undefined : "고득점 우선"/);
assert.match(dongdukFormulaBlock, /inquirySubjects: pharmacy \? 2 : 1/);
assert.match(dongdukFormulaBlock, /inquiryAggregation: pharmacy \? "mean" : "best"/);
assert.match(dongdukFormulaBlock, /calculationVerified: true/);
assert.match(dongdukFormulaBlock, /schoolViolenceMultipleActionHandlingRequired: true/);
const dongdukStandardFixture = {
  ...normFixture, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100}, languageMathMode:"고득점 우선",
  koreanWeight:35,mathWeight:25,englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",
  finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,
  englishGradeTable:{1:100,2:99,3:96,4:85,5:70,6:55,7:40,8:20,9:0},
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:3,2:3,3:3,4:3,5:2.5,6:2,7:1.5,8:1,9:0.5},
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const dongdukStandardExample=calculateRegularAdmission(dongdukStandardFixture,{
  ...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(dongdukStandardExample.totalScore,918.5,`동덕여대 일반전형 국수 고득점 우선·영어·한국사 환산 검증: ${JSON.stringify(dongdukStandardExample)}`);
const dongdukBestInquiryExample=calculateRegularAdmission(dongdukStandardFixture,{
  ...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:99,englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(dongdukBestInquiryExample.totalScore,956.5,"동덕여대 일반전형 탐구 2과목 입력 시 상위 1과목 선택 검증");
const dongdukPharmacyExample=calculateRegularAdmission({
  ...dongdukStandardFixture,languageMathMode:undefined,koreanWeight:25,mathWeight:35,
  inquirySubjects:2,inquiryAggregation:"mean",
  inquiryTypeBonusRequired:true,inquiryTypeBonusRate:{사탐:0,과탐:0,직탐:0},inquiryBonusRequiresSameType:"과탐",
  mathChoiceBonusRequired:true,mathChoiceBonusRate:{미적분:0,기하:0},
},{
  ...sampleScore,koreanPercentile:90,mathPercentile:95,inquiry1Percentile:80,inquiry2Percentile:90,
  englishGrade:1,koreanHistoryGrade:1,mathType:"미적분",inquiry1Type:"과탐",inquiry2Type:"과탐",schoolViolenceStatus:"해당 없음",
});
assert.equal(dongdukPharmacyExample.totalScore,930.5,"동덕여대 약학과 수학·과탐 지정 및 탐구 2과목 평균 검증");
const kwangwoonHistoryFixture = {
  ...normFixture, finalScoreMultiplier:1000, gradeAdjustmentsAfterFinalMultiplier:true,
  koreanHistoryRequired:true,
  koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:9.8,6:9.6,7:9.4,8:9.2,9:9},
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const kwangwoonHistoryBase=calculateRegularAdmission({...kwangwoonHistoryFixture,koreanHistoryRequired:false},sampleScore);
const kwangwoonHistoryGrade1=calculateRegularAdmission(kwangwoonHistoryFixture,{...sampleScore,koreanHistoryGrade:1});
const kwangwoonHistoryGrade5=calculateRegularAdmission(kwangwoonHistoryFixture,{...sampleScore,koreanHistoryGrade:5});
assert.equal(kwangwoonHistoryGrade1.totalScore-kwangwoonHistoryBase.totalScore,10,"광운대 한국사 1~4등급은 총점에 10점 가산");
assert.ok(Math.abs((kwangwoonHistoryGrade5.totalScore-kwangwoonHistoryBase.totalScore)-9.8)<1e-9,"광운대 한국사 5등급은 총점에 9.8점 가산");
const hansungFormulaStart = seoulExtraSource.indexOf("export const hansungAdmissions2027");
const hansungFormulaEnd = seoulExtraSource.indexOf("// 서울여자대학교", hansungFormulaStart);
const hansungFormulaBlock = seoulExtraSource.slice(hansungFormulaStart, hansungFormulaEnd);
assert.match(hansungFormulaBlock, /calculationVerified: true/);
assert.match(hansungFormulaBlock, /schoolViolenceMultipleActionHandlingRequired: true/);
const hansungRowsBlock=seoulExtraSource.slice(seoulExtraSource.indexOf("const HANSUNG_ROWS"),seoulExtraSource.indexOf("] as const",seoulExtraSource.indexOf("const HANSUNG_ROWS")));
const hansungCounts=[...hansungRowsBlock.matchAll(/recruitmentCount":(\d+)/g)].map(m=>Number(m[1]));
assert.equal(hansungCounts.length,18,"한성대 정시 모집단위 18개");
assert.equal(hansungCounts.reduce((a,b)=>a+b,0),507,"한성대 정시 정원내 모집인원 507명");

const hansungOfficialBase={
  ...normFixture,scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  englishGradeTable:{1:100,2:97,3:94,4:80,5:70,6:55,7:40,8:25,9:10},
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:8,6:6,7:4,8:2,9:0},
  finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const hansungHumanitiesExample=calculateRegularAdmission({...hansungOfficialBase,koreanWeight:35,mathWeight:25,englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best"},{...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음"});
assert.ok(Math.abs(hansungHumanitiesExample.totalScore-921.5)<1e-9,"한성대 주간 인문계열 공식 환산식 검증");
const hansungEngineeringExample=calculateRegularAdmission({...hansungOfficialBase,koreanWeight:25,mathWeight:35,englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best"},{...sampleScore,koreanPercentile:90,mathPercentile:95,inquiry1Percentile:85,inquiry2Percentile:undefined,englishGrade:1,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음"});
assert.ok(Math.abs(hansungEngineeringExample.totalScore-937.5)<1e-9,"한성대 주간 공학계열 공식 환산식 검증");
const hansungAutonomousExample=calculateRegularAdmission({...hansungOfficialBase,koreanWeight:40,mathWeight:30,englishWeight:20,inquiryWeight:10,rankedAreaWeights:[40,30,20,10],inquirySubjects:1,inquiryAggregation:"best"},{...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음"});
assert.ok(Math.abs(hansungAutonomousExample.totalScore-943)<1e-9,"한성대 상상력인재학부 성적순 40·30·20·10 공식 환산식 검증");
const hansungNightExample=calculateRegularAdmission({...hansungOfficialBase,koreanWeight:40,mathWeight:40,englishWeight:20,inquiryWeight:40,topAreaWeights:{areas:["korean","math","inquiry"],count:2,weight:40},inquirySubjects:1,inquiryAggregation:"best"},{...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음"});
assert.ok(Math.abs(hansungNightExample.totalScore-944)<1e-9,"한성대 야간 상위 2개 영역 40%씩 공식 환산식 검증");
const dongdukViolenceAdmission = { ...normFixture, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:10,2:10,3:10,4:30,5:30,6:100,7:100,8:200,9:400}, schoolViolenceMultipleActionHandlingRequired:true };
const dongdukViolenceBase = calculateRegularAdmission({...dongdukViolenceAdmission,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [level, penalty] of [[1,10],[2,10],[3,10],[4,30],[5,30],[6,100],[7,100],[8,200],[9,400]]) {
  const result = calculateRegularAdmission(dongdukViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.equal(dongdukViolenceBase.totalScore-result.totalScore,penalty,"동덕여대 학교폭력 호수별 감점 검증");
}
const dongdukMultipleViolence = calculateRegularAdmission(dongdukViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[1,4]});
assert.ok(dongdukMultipleViolence.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"),"동덕여대 복수 조치 처리 기준 미확인 시 판정 보류");
const bestSingleLanguageMath = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
  subjectMaximumScores: { korean:100, math:100, inquiry:100 },
  koreanWeight: 16.7,
  mathWeight: 16.7,
  englishWeight: 33.3,
  inquiryWeight: 33.3,
  inquirySubjects: 1,
  inquiryAggregation: "best",
  languageMathBestSubjectOnly: true,
  mathScoreBonusRate: 0.10,
  finalScoreMultiplier: 500,
  englishGradeTable: { 1:100, 2:97, 3:93, 4:86, 5:77, 6:66, 7:53, 8:38, 9:21 },
  koreanHistoryGradePoints: { 1:5, 2:5, 3:5, 4:4.5, 5:4, 6:3.5, 7:3, 8:2.5, 9:2 },
}, { ...sampleScore, inquiry2Percentile: undefined });
const expectedBestSingleLanguageMath = (
  (Math.max(99, Math.min(98 * 1.1, 100)) * 33.4 / 100)
  + (97 * 33.3 / 100)
  + (96 * 33.3 / 100)
) * 5 + 4;
assert.ok(Math.abs(bestSingleLanguageMath.totalScore - expectedBestSingleLanguageMath) < 0.000001,
  "best single Korean/Math selection and Math bonus must match the official scoring formula");
assert.ok(bestSingleLanguageMath.appliedComponents.includes("국어·수학 중 고득점 1개 영역 선택 및 수학 가산"));
const cappedSuccessScore = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean:"백분위", math:"백분위", inquiry:"백분위" },
  subjectMaximumScores: { korean:100, math:100, inquiry:100 },
  koreanWeight:16.7, mathWeight:16.7, englishWeight:33.3, inquiryWeight:33.3,
  inquirySubjects:1, inquiryAggregation:"best", languageMathBestSubjectOnly:true,
  finalScoreMultiplier:500, finalScoreCap:500,
  englishGradeTable:{1:100,2:97,3:93,4:86,5:77,6:66,7:53,8:38,9:21},
  koreanHistoryGradePoints:{1:5,2:5,3:5,4:4.5,5:4,6:3.5,7:3,8:2.5,9:2},
}, { ...sampleScore, koreanPercentile:100, mathPercentile:100, inquiry1Percentile:100, englishGrade:1, koreanHistoryGrade:1 });
assert.equal(cappedSuccessScore.totalScore, 500,
  "official 500-point maximum must cap the total after Korean-history bonus");

const incompletePercentileInput = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
}, { ...sampleScore, koreanPercentile: undefined });
assert.equal(incompletePercentileInput.calculationVerified, false,
  "missing Korean percentile must never produce a verified calculation");
assert.ok(incompletePercentileInput.missingRules.includes("국어 성적 입력 또는 대학별 국어 환산값 확인 필요"));

const incompleteInquiryInput = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
}, { ...sampleScore, inquiry2Percentile: undefined });
assert.equal(incompleteInquiryInput.calculationVerified, false,
  "missing second inquiry percentile must never produce a verified calculation");
assert.ok(incompleteInquiryInput.missingRules.includes("탐구 2과목 성적 입력 또는 대학별 환산값 확인 필요"));

const incompleteEnglishGrade = calculateRegularAdmission(
  { ...normFixture },
  { ...sampleScore, englishGrade: undefined },
);
assert.equal(incompleteEnglishGrade.calculationVerified, false,
  "missing English grade must never produce a verified calculation");
assert.ok(incompleteEnglishGrade.missingRules.includes("영어 등급 입력 필요"));
assert.ok(!incompleteEnglishGrade.missingRules.includes("대학별 영어 등급 환산표 미등록"),
  "missing input must not be misreported as a missing university conversion table");

const incompleteHistoryGrade = calculateRegularAdmission(
  { ...normFixture },
  { ...sampleScore, koreanHistoryGrade: undefined },
);
assert.equal(incompleteHistoryGrade.calculationVerified, false,
  "missing Korean history grade must never produce a verified calculation");
assert.ok(incompleteHistoryGrade.missingRules.includes("한국사 등급 입력 필요"));
assert.ok(!incompleteHistoryGrade.missingRules.includes("대학별 한국사 등급 가산점표 미등록"),
  "missing input must not be misreported as a missing university conversion table");

for (const invalidGrade of [0, 10, 1.5, Number.NaN]) {
  const invalidEnglish = calculateRegularAdmission(
    { ...normFixture },
    { ...sampleScore, englishGrade: invalidGrade },
  );
  assert.equal(invalidEnglish.calculationVerified, false,
    `invalid English grade ${invalidGrade} must never produce a verified calculation`);
  assert.ok(invalidEnglish.missingRules.includes("영어 등급 입력 필요"));

  const invalidHistory = calculateRegularAdmission(
    { ...normFixture },
    { ...sampleScore, koreanHistoryGrade: invalidGrade },
  );
  assert.equal(invalidHistory.calculationVerified, false,
    `invalid Korean history grade ${invalidGrade} must never produce a verified calculation`);
  assert.ok(invalidHistory.missingRules.includes("한국사 등급 입력 필요"));
}


const konkukA = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const konkukB = calculateRegularAdmission({ ...normFixture, koreanWeight: 30, mathWeight: 40 }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const konkukFree = calculateRegularAdmission({ ...normFixture, languageMathMode: "고득점 우선" }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(konkukFree.baseScore, Math.max(konkukA.baseScore, konkukB.baseScore));
assert.equal(konkukFree.calculationVerified, true);

const konkukViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const konkukViolenceLevel2 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0, 2:0.02, 3:0.03, 4:0.20, 5:0.30, 6:0.50, 7:0.50, 8:0.50, 9:0.50 },
  schoolViolencePenaltyBaseScore: 1000
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [2] });
assert.equal(konkukViolenceBase.totalScore - konkukViolenceLevel2.totalScore, 20);
const konkukViolenceLevel6 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0, 2:0.02, 3:0.03, 4:0.20, 5:0.30, 6:0.50, 7:0.50, 8:0.50, 9:0.50 },
  schoolViolencePenaltyBaseScore: 1000
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [6] });
assert.equal(konkukViolenceBase.totalScore - konkukViolenceLevel6.totalScore, 500);
const konkukViolenceMultiple = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0, 2:0.02, 3:0.03, 4:0.20, 5:0.30, 6:0.50, 7:0.50, 8:0.50, 9:0.50 },
  schoolViolencePenaltyBaseScore: 1000, schoolViolenceMultipleActionHandlingRequired: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [2,3] });
assert.equal(konkukViolenceMultiple.calculationVerified, false);
assert.ok(konkukViolenceMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));
const konkukViolenceLevel9 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0, 2:0.02, 3:0.03, 4:0.20, 5:0.30, 6:0.50, 7:0.50, 8:0.50, 9:0.50 },
  schoolViolencePenaltyBaseScore: 1000
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [9] });
assert.equal(konkukViolenceLevel9.disqualified, false);
assert.equal(konkukViolenceBase.totalScore - konkukViolenceLevel9.totalScore, 500);

const hufsViolenceLevel1 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.01, 3:0.01, 4:0.10, 5:0.10, 6:0.20, 7:0.20, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000, schoolViolenceDisqualificationLevels: [8,9]
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1] });
assert.equal(konkukViolenceBase.totalScore - hufsViolenceLevel1.totalScore, 10);
const hufsViolenceLevel8 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.01, 3:0.01, 4:0.10, 5:0.10, 6:0.20, 7:0.20, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000, schoolViolenceDisqualificationLevels: [8,9]
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [8] });
assert.equal(hufsViolenceLevel8.disqualified, true);
const hufsViolenceMultipleNormFixture = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.01, 2:0.01, 3:0.01, 4:0.10, 5:0.10, 6:0.20, 7:0.20, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000, schoolViolenceDisqualificationLevels: [8,9],
  schoolViolenceMultipleActionHandlingRequired: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1,4] });
assert.equal(hufsViolenceMultipleNormFixture.calculationVerified, false);
assert.ok(hufsViolenceMultipleNormFixture.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));

const yonseiViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const yonseiViolenceMostSevere = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 },
  schoolViolenceUseMostSevereOnly: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [2,7] });
assert.equal(yonseiViolenceBase.totalScore - yonseiViolenceMostSevere.totalScore, 50);
assert.ok(yonseiViolenceMostSevere.appliedComponents.includes("학교폭력 최중대 조치 1건 감점"));
const yonseiViolenceLevel1 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 },
  schoolViolenceUseMostSevereOnly: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1] });
assert.equal(yonseiViolenceLevel1.totalScore, yonseiViolenceBase.totalScore);
const yonseiViolenceLevel4 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 },
  schoolViolenceUseMostSevereOnly: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4] });
assert.equal(yonseiViolenceBase.totalScore - yonseiViolenceLevel4.totalScore, 25, "연세대 학교폭력 4호 감점 25점");
const seoultechViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const seoultechViolenceSingle = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 },
  schoolViolenceMultipleActionHandlingRequired: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1] });
assert.equal(seoultechViolenceBase.totalScore - seoultechViolenceSingle.totalScore, 5);
const seoultechViolenceMultiple = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 },
  schoolViolenceMultipleActionHandlingRequired: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [2,8] });
assert.equal(seoultechViolenceMultiple.calculationVerified, false);
assert.ok(seoultechViolenceMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));

const sejongViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const sejongViolenceCumulative = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:10, 2:10, 3:10, 4:20, 5:20, 6:50, 7:50, 8:100, 9:100 }
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1,3] });
assert.equal(sejongViolenceBase.totalScore - sejongViolenceCumulative.totalScore, 20);
const sejongArtsViolenceDisqualified = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:10, 2:10, 3:10, 4:20, 5:20 },
  schoolViolenceDisqualificationLevels: [6,7,8,9]
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [6] });
assert.equal(sejongArtsViolenceDisqualified.disqualified, true);

const kwangwoonViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const kwangwoonViolenceCumulative = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:3, 2:3, 3:3, 4:30, 5:30, 6:50, 7:50 },
  schoolViolenceDisqualificationLevels: [8,9]
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1,5] });
assert.equal(kwangwoonViolenceBase.totalScore - kwangwoonViolenceCumulative.totalScore, 33);
const kwangwoonViolenceDisqualified = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:3, 2:3, 3:3, 4:30, 5:30, 6:50, 7:50 },
  schoolViolenceDisqualificationLevels: [8,9]
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [8] });
assert.equal(kwangwoonViolenceDisqualified.disqualified, true);

const untrackedSchoolViolence = calculateRegularAdmission({ ...normFixture, schoolViolencePenaltyRequired: undefined }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(untrackedSchoolViolence.calculationVerified, false);
assert.ok(untrackedSchoolViolence.missingRules.includes("2027 정시 학교폭력 반영 규칙 검토 상태 미기록"));

const snueViolenceAdmission = {
  ...normFixture,
  schoolViolencePenaltyRequired:true,
  schoolViolenceDisqualificationLevels:[1,2,3,4,5,6,7,8,9],
};
for (const level of [1,9]) {
  const result = calculateRegularAdmission(snueViolenceAdmission,{
    ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[level],
  });
  assert.equal(result.disqualified,true, "서울교대 학교폭력 1~9호는 1단계 부적격");
}

const donggukNatural = calculateRegularAdmission({
  ...normFixture, koreanWeight: 25, mathWeight: 35, englishWeight: 15, inquiryWeight: 25,
  inquiryConversionRequired: true, inquiryConversionTable: { "96": 65, "99": 67 },
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.03, 기하: 0.03, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 99.5, 3: 98.5, 4: 95, 5: 90, 6: 70, 7: 45, 8: 10, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -4, 7: -6, 8: -8, 9: -10 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(donggukNatural.calculationVerified, true);
assert.ok(donggukNatural.appliedComponents.includes("수학 선택과목 가산율"));

// 동국대 3% 가산율 엔진 회귀검증.
// 실제 변환표 전수 대조 테스트와 별개로, 원점수 기반 단순 fixture에서 가산 적용 순서를 분리 검증한다.
const donggukBonusBaseAdmission = {
  ...normFixture,
  koreanWeight:25, mathWeight:35, englishWeight:15, inquiryWeight:25,
  inquirySubjects:2, inquiryAggregation:"sum",
  inquiryConversionRequired:false,
  mathChoiceBonusRequired:false,
  inquiryTypeBonusRequired:false,
  englishGradeTable:{1:200,2:199,3:197,4:190,5:180,6:140,7:90,8:20,9:0},
  englishMaximumScore:200,
  koreanHistoryGradePoints:{1:0,2:0,3:0,4:0,5:-2,6:-4,7:-6,8:-8,9:-10},
};
const donggukBonusScore = {
  ...sampleScore, mathType:"미적분", inquiryType:"과탐",
  englishGrade:2, koreanHistoryGrade:5,
};
const donggukBonusBase = calculateRegularAdmission(donggukBonusBaseAdmission, donggukBonusScore);
const donggukMathBonus = calculateRegularAdmission({
  ...donggukBonusBaseAdmission,
  mathChoiceBonusRequired:true,
  mathChoiceBonusRate:{미적분:0.03,기하:0.03,확률과통계:0},
}, donggukBonusScore);
const donggukInquiryBonus = calculateRegularAdmission({
  ...donggukBonusBaseAdmission,
  inquiryTypeBonusRequired:true,
  inquiryTypeBonusRate:{사탐:0,과탐:0.03,직탐:0},
}, donggukBonusScore);
assert.ok(Math.abs((donggukMathBonus.totalScore - donggukBonusBase.totalScore) - 7.14) < 1e-9,
  "동국대 수학 미적분·기하 3% 가산은 수학 반영비율 35%에 정확히 적용");
assert.ok(Math.abs((donggukInquiryBonus.totalScore - donggukBonusBase.totalScore) - 4.9125) < 1e-9,
  "동국대 과탐 2과목 각각 3% 가산은 탐구 합산 후 반영비율 25%에 정확히 적용");

// 동국대 2027 공식 영역별 반영비율·가산율 조합에 대한 엔진 산술 회귀검증.
// 아래 탐구 변환점수 67.11·65.71은 모집요강 p.51 산출 예시 입력값이며, 실제 2027 변환표의 백분위 환산값과 혼동하지 않는다.
// 국어 128, 수학(미적분) 131, 탐구 예시 변환점수 67.11·65.71, 영어 2등급, 한국사 5등급.
const donggukSyntheticFormulaCheck2027 = calculateRegularAdmission({
  ...normFixture,
  koreanWeight:25, mathWeight:35, englishWeight:15, inquiryWeight:25,
  subjectMetrics:{korean:"표준점수",math:"표준점수",inquiry:"백분위"},
  subjectMaximumScores:{korean:200,math:200,inquiry:200},
  inquirySubjects:2, inquiryAggregation:"sum",
  inquiryConversionRequired:true, inquiryConversionTable:{"100":67.11,"98":65.71},
  mathChoiceBonusRequired:true,
  mathChoiceBonusRate:{미적분:0.03,기하:0.03,확률과통계:0},
  inquiryTypeBonusRequired:true,
  inquiryTypeBonusRate:{사탐:0,과탐:0.03,직탐:0},
  englishGradeTable:{1:200,2:199,3:197,4:190,5:180,6:140,7:90,8:20,9:0},
  englishMaximumScore:200,
  koreanHistoryRequired:true,
  koreanHistoryGradePoints:{1:0,2:0,3:0,4:0,5:-2,6:-4,7:-6,8:-8,9:-10},
  finalScoreMultiplier:1000,
  gradeAdjustmentsAfterFinalMultiplier:true,
  subjectContributionRoundingDecimals:3,
  schoolViolencePenaltyRequired:false,
  calculationVerified:true,
}, {
  ...sampleScore,
  korean:128, math:131, mathType:"미적분",
  inquiry1Percentile:100, inquiry2Percentile:98,
  inquiry1Type:"과탐", inquiry2Type:"과탐",
  englishGrade:2, koreanHistoryGrade:5,
});
assert.equal(donggukSyntheticFormulaCheck2027.totalScore,714.384,
  "동국대 2027 모집요강 p.51 자연계열 유형③ 공식 예시 환산점수 714.384점");
assert.equal(donggukSyntheticFormulaCheck2027.calculationVerified,true,
  "공식 예시 입력을 사용한 반영식 산술 회귀검증");
assert.ok(donggukSyntheticFormulaCheck2027.appliedComponents.includes("영역별 반영점수 소수점 4자리에서 반올림 후 합산"),
  "동국대는 각 영역별 점수를 소수점 넷째 자리에서 반올림한 후 합산");

const donggukComputerAiHumanitiesSample = calculateRegularAdmission({
  ...donggukComputerAiHumanities2027,
  inquiryConversionTablesByType: undefined,
  inquiryConversionTable: { "100":68.11, "98":66.23 },
}, {
  ...sampleScore,
  korean:129, math:142,
  inquiry1Percentile:100, inquiry2Percentile:98,
  inquiry1Type:"사탐", inquiry2Type:"사탐",
  englishGrade:1, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(donggukComputerAiHumanitiesSample.totalScore,732.713,
  "동국대 컴퓨터·AI학부(인문) 공식 예시 732.713점 및 사탐 3% 가산");

const donggukComputerAiHumanitiesNoBonus = calculateRegularAdmission({
  ...donggukComputerAiHumanities2027,
  inquiryConversionTablesByType: undefined,
  inquiryConversionTable: { "100":68.11, "98":66.23 },
  inquiryTypeBonusRequired:false,
}, {
  ...sampleScore,
  korean:129, math:142,
  inquiry1Percentile:100, inquiry2Percentile:98,
  inquiry1Type:"사탐", inquiry2Type:"사탐",
  englishGrade:1, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(donggukComputerAiHumanitiesNoBonus.totalScore,727.675,
  "동국대 컴퓨터·AI학부(인문) 사탐 가산 미적용 비교 예시 727.675점");


const kookminNatural = calculateRegularAdmission({
  ...normFixture, koreanWeight: 30, mathWeight: 40, englishWeight: 10, inquiryWeight: 20,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.05, 기하: 0.05, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(kookminNatural.calculationVerified, true);

const kookminDataModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-kookmin.ts", import.meta.url)));
const kookminRowsForFormula = kookminDataModule.kookminAdmissions2027;
const kookminHumanitiesRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-administration-na");
const kookminNaturalRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-business-information-natural-da");
const kookminVocalRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-vocal-male-ga");
const kookminSportsIndustryRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-sports-industry-management-ga");
const kookminSportsEducationRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-sports-education-ga");
const kookminSculptureRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-sculpture-na");
const kookminVisualDesignRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-visual-design-ga");
const kookminIndustrialDesignRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-industrial-design-ga");
const kookminSpatialDesignRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-spatial-design-ga");
const kookminFreeARow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-free-major-a-ga");
const kookminFreeBRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-free-major-b-ga");
const kookminFutureARow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-future-convergence-a-na");
const kookminFutureBRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-future-convergence-b-na");
const kookminFutureCRow = kookminRowsForFormula.find((row) => row.id === "kookmin-seoul-future-convergence-c-na");
assert.ok(kookminHumanitiesRow && kookminNaturalRow && kookminVocalRow && kookminSportsIndustryRow && kookminSportsEducationRow && kookminSculptureRow && kookminFreeARow && kookminFreeBRow && kookminFutureARow && kookminFutureBRow && kookminFutureCRow && kookminVisualDesignRow && kookminIndustrialDesignRow && kookminSpatialDesignRow);
assert.equal(kookminSportsIndustryRow.practicalEvaluationRequired, true, "국민대 스포츠산업경영은 학생부·실기 반영을 위해 최종 판정 보류");

assert.equal(kookminHumanitiesRow.studentRecordEvaluationRequired, undefined, "국민대 인문계 수능 100% 모집단위는 학생부 교과 반영 없음");
assert.equal(kookminNaturalRow.studentRecordEvaluationRequired, undefined, "국민대 자연계 수능 100% 모집단위는 학생부 교과 반영 없음");
assert.equal(kookminVocalRow.studentRecordEvaluationRequired, true, "국민대 음악학부는 2단계 학생부 교과 반영");
assert.equal(kookminSculptureRow.studentRecordEvaluationRequired, true, "국민대 입체미술은 학생부 교과 반영");
assert.equal(kookminSportsIndustryRow.studentRecordEvaluationRequired, true, "국민대 스포츠산업경영은 학생부 교과 반영");
assert.equal(kookminVisualDesignRow.interviewEvaluationRequired, true, "국민대 시각디자인은 2단계 면접 반영");
assert.equal(kookminIndustrialDesignRow.interviewEvaluationRequired, undefined, "국민대 공업디자인은 일괄합산으로 면접 미반영");
assert.equal(kookminSpatialDesignRow.interviewEvaluationRequired, undefined, "국민대 공간디자인은 일괄합산으로 면접 미반영");
const kookminPracticalOnlyRows = kookminRowsForFormula.filter((row) => row.practicalEvaluationRequired === true && row.studentRecordEvaluationRequired !== true);
assert.equal(kookminPracticalOnlyRows.length, 9, "국민대 실기전형 중 학생부 별도 반영이 없는 9개 모집단위");
assert.ok(kookminPracticalOnlyRows.every((row) => row.calculationVerified === true), "국민대 실기전형도 수능 환산식은 검증 완료");
assert.equal(kookminVisualDesignRow.calculationVerified, true);
assert.equal(kookminIndustrialDesignRow.calculationVerified, true);
assert.equal(kookminSpatialDesignRow.calculationVerified, true);
const kookminStudentRecordHold = calculateRegularAdmission({
  ...kookminVocalRow, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(kookminStudentRecordHold.missingRules.some((rule) => rule.includes("과목별 석차등급과 이수학점")));


assert.deepEqual(Array.from(kookminHumanitiesRow.schoolViolenceDisqualificationLevels), [8,9]);
assert.equal(kookminHumanitiesRow.schoolViolenceUseMostSevereOnly, true);
assert.deepEqual({ ...kookminHumanitiesRow.schoolViolencePenaltyByLevel }, {1:2,2:2,3:2,4:10,5:10,6:30,7:30});

assert.equal(kookminVocalRow.finalScoreMultiplier, 100, "국민대 성악·피아노·관현악·작곡 수능 최고점 100점");
assert.equal(kookminSportsIndustryRow.finalScoreMultiplier, 400, "국민대 스포츠산업경영 수능 최고점 400점");
assert.equal(kookminSculptureRow.finalScoreMultiplier, 300, "국민대 입체미술 2단계 수능 최고점 300점");
const kookminHumanitiesFormula = calculateRegularAdmission({
  ...kookminHumanitiesRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
const expectedKookminHumanities = (134*400 + 136*300 + 98*2*100 + (64+67)*200) / 200 - 0.2;
assert.ok(Math.abs(kookminHumanitiesFormula.totalScore - expectedKookminHumanities) < 0.000001, "국민대 인문계 공식 반영식");
const kookminNaturalFormula = calculateRegularAdmission({
  ...kookminNaturalRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
const expectedKookminNatural = (134*300 + (136*1.05)*400 + 98*2*100 + ((64*1.05)+(67*1.05))*200) / 200 - 0.2;
assert.ok(Math.abs(kookminNaturalFormula.totalScore - expectedKookminNatural) < 0.000001, "국민대 자연계 수학·과탐 과목별 5% 가산 공식");

const kookminFreeAFormula = calculateRegularAdmission({
  ...kookminFreeARow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminFreeAFormula.totalScore - expectedKookminHumanities) < 0.000001, "국민대 자유전공(A) 공식 반영식");
const kookminFreeBFormula = calculateRegularAdmission({
  ...kookminFreeBRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminFreeBFormula.totalScore - expectedKookminNatural) < 0.000001, "국민대 자유전공(B) 공식 반영식");
const kookminFutureAFormula = calculateRegularAdmission({
  ...kookminFutureARow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminFutureAFormula.totalScore - expectedKookminHumanities) < 0.000001, "국민대 미래융합전공(A) 공식 반영식");
const kookminFutureBFormula = calculateRegularAdmission({
  ...kookminFutureBRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminFutureBFormula.totalScore - expectedKookminNatural) < 0.000001, "국민대 미래융합전공(B) 공식 반영식");
const kookminFutureCFormula = calculateRegularAdmission({
  ...kookminFutureCRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
const expectedKookminFutureC = (134*500 + 98*2*200 + (64+67)*300) / 200 - 0.2;
assert.ok(Math.abs(kookminFutureCFormula.totalScore - expectedKookminFutureC) < 0.000001, "국민대 미래융합전공(C) 국어·영어·탐구 공식 반영식");

const kookminVocalFormula = calculateRegularAdmission({
  ...kookminVocalRow, practicalEvaluationRequired:false, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminVocalFormula.totalScore - ((134*200 + 98*2*200)/200 * 100/400 - 0.2)) < 0.000001, "국민대 성악 수능 환산 최고점 100점");
const kookminSportsEducationFormula = calculateRegularAdmission({
  ...kookminSportsEducationRow, practicalEvaluationRequired:false, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminSportsEducationFormula.totalScore - ((134*200 + 98*2*400)/200 * 400/600 - 0.2)) < 0.000001, "국민대 스포츠교육학과 수능 환산 최고점 400점");
const kookminSportsIndustryFormula = calculateRegularAdmission({
  ...kookminSportsIndustryRow, practicalEvaluationRequired:false, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminSportsIndustryFormula.totalScore - ((134*200 + 98*2*200 + (64+67)*200)/200 * 400/600 - 0.2)) < 0.000001, "국민대 스포츠산업경영 수능 환산 최고점 400점");
const kookminSculptureFormula = calculateRegularAdmission({
  ...kookminSculptureRow, practicalEvaluationRequired:false, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminSculptureFormula.totalScore - ((134*200 + 98*2*200 + (64+67)*200)/200 * 300/600 - 0.2)) < 0.000001, "국민대 입체미술 수능 환산 최고점 300점");

const kookminDesignFormula = calculateRegularAdmission({
  ...kookminVisualDesignRow, practicalEvaluationRequired:false, interviewEvaluationRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
assert.ok(Math.abs(kookminDesignFormula.totalScore - (134 + 98*2 + Math.max(136,64+67) - 0.2)) < 0.000001, "국민대 조형대학 국어·영어·수학/탐구 상위영역 공식 반영식");
assert.ok(kookminDesignFormula.appliedComponents.includes("고정 영역 + 지정 영역 상위 1개 자동 선택 반영"));

const kookminViolenceBase = calculateRegularAdmission({
  ...kookminHumanitiesRow, schoolViolencePenaltyRequired:false, calculationVerified:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5 });
const kookminViolenceMostSevere = calculateRegularAdmission({
  ...kookminHumanitiesRow, calculationVerified:true, schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyByLevel:{1:2,2:10,3:30,4:30,5:30,6:30,7:30},
  schoolViolenceDisqualificationLevels:[8,9], schoolViolenceUseMostSevereOnly:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2,3] });
assert.ok(Math.abs(kookminViolenceMostSevere.totalScore - (kookminViolenceBase.totalScore - 30)) < 0.000001, "국민대 복수 학교폭력 조치는 가장 중한 1건만 감점");
for (const [level, penalty] of [[1,2],[2,2],[3,2],[4,10],[5,10],[6,30],[7,30]]) {
  const result = calculateRegularAdmission({...kookminHumanitiesRow,calculationVerified:true,schoolViolencePenaltyRequired:true},{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.ok(Math.abs(kookminViolenceBase.totalScore-result.totalScore-penalty)<0.000001,`국민대 학교폭력 ${level}호 감점 ${penalty}점`);
}
const kookminViolenceMultiple = calculateRegularAdmission({...kookminHumanitiesRow,calculationVerified:true,schoolViolencePenaltyRequired:true},{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[2,5]});
assert.ok(Math.abs(kookminViolenceBase.totalScore-kookminViolenceMultiple.totalScore-10)<0.000001,"국민대 복수 학교폭력 조치는 최중대 조치 5호 10점만 반영");
const kookminViolenceDisqualified = calculateRegularAdmission({
  ...kookminHumanitiesRow, calculationVerified:true, schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyByLevel:{1:2,2:10,3:30,4:30,5:30,6:30,7:30},
  schoolViolenceDisqualificationLevels:[8,9], schoolViolenceUseMostSevereOnly:true,
}, { ...sampleScore, englishGrade:2, koreanHistoryGrade:5, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[3,8] });
assert.equal(kookminViolenceDisqualified.disqualified, true, "국민대 8~9호 학교폭력 조치는 지원 불가 처리");
assert.ok(kookminViolenceDisqualified.missingRules.includes("학교폭력 조치사항으로 해당 전형 지원 불가"));


// UOS inquiry bonus applies only when both inquiry subjects are of the same qualifying type.
const uosSame = calculateRegularAdmission({
  ...normFixture, inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0.03, 과탐: 0, 직탐: 0 },
  inquiryBonusRequiresSameType: "사탐", subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
}, { ...sampleScore, inquiry1Subject: "생활과 윤리", inquiry2Subject: "사회·문화", inquiry1Type: "사탐", inquiry2Type: "사탐", englishGrade: 2, koreanHistoryGrade: 5 });
const uosMixed = calculateRegularAdmission({
  ...normFixture, inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0.03, 과탐: 0, 직탐: 0 },
  inquiryBonusRequiresSameType: "사탐", subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
}, { ...sampleScore, inquiry1Type: "사탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(uosSame.baseScore > uosMixed.baseScore);
const uosUnknown = calculateRegularAdmission({
  ...normFixture, inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0.03, 과탐: 0, 직탐: 0 },
  inquiryBonusRequiresSameType: "사탐",
}, { ...sampleScore, inquiryType: "혼합", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(uosUnknown.calculationVerified, false);


// 2027 Sejong, Kwangwoon, Soongsil and Dankook formula fixtures.
const sejongNatural = calculateRegularAdmission({
  ...normFixture, koreanWeight: 20, mathWeight: 35, englishWeight: 20, inquiryWeight: 25,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.05, 기하: 0.05, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 99, 3: 98, 4: 97, 5: 85, 6: 75, 7: 60, 8: 50, 9: 0 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 9.8, 5: 9.6, 6: 9.4, 7: 9.2, 8: 9, 9: 8.8 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(sejongNatural.calculationVerified, true);

const kwangwoonNatural = calculateRegularAdmission({
  ...normFixture, koreanWeight: 20, mathWeight: 35, englishWeight: 20, inquiryWeight: 25,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.03, 기하: 0.03, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 99, 3: 97.5, 4: 95, 5: 91, 6: 85, 7: 79, 8: 73, 9: 0 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.8, 6: 9.6, 7: 9.4, 8: 9.2, 9: 9 },
}, { ...sampleScore, mathType: "기하", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(kwangwoonNatural.calculationVerified, true);

const soongsilNatural = calculateRegularAdmission({
  ...normFixture, koreanWeight: 20, mathWeight: 35, englishWeight: 15, inquiryWeight: 30,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.07, 기하: 0.07, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryPercentileBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 100, 3: 98.6667, 4: 96.6667, 5: 80, 6: 72, 7: 60, 8: 36, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -2.5, 7: -3, 8: -3.5, 9: -4 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(soongsilNatural.calculationVerified, true);
const soongsilNaturalWithoutInquiryBonus = calculateRegularAdmission({
  ...normFixture, koreanWeight: 20, mathWeight: 35, englishWeight: 15, inquiryWeight: 30,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.07, 기하: 0.07, 확률과통계: 0 },
  englishGradeTable: { 1: 100, 2: 100, 3: 98.6667, 4: 96.6667, 5: 80, 6: 72, 7: 60, 8: 36, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -2.5, 7: -3, 8: -3.5, 9: -4 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(Math.abs(soongsilNatural.totalScore - soongsilNaturalWithoutInquiryBonus.totalScore - ((96 + 99) * 0.03)) < 0.000001,
  "숭실대 과탐 가산은 변환표준점수가 아닌 원 백분위의 과목별 3%를 총점에 더함");

const kookminDataSource = readFileSync(new URL("../lib/regular/data2027-kookmin.ts", import.meta.url), "utf8");
const kookminRowsBlock = kookminDataSource.slice(kookminDataSource.indexOf("const KOOKMIN_ROWS = ["), kookminDataSource.indexOf("] as const;", kookminDataSource.indexOf("const KOOKMIN_ROWS = [")));
const kookminRows = [...kookminRowsBlock.matchAll(/key:"([^"]+)", department:"([^"]+)", group:"([가나다])", count:(\d+), field:"([^"]+)"/g)];
assert.equal(kookminRows.length, 62, "국민대 2027 일반학생전형 모집단위 62개");
assert.match(kookminDataSource, /https:\/\/admission[0,30.71]kookmin[0,30.71]ac[0,30.71]kr\/datafiles\/contents\/1791954308_2027%ED%95%99%EB%85%84%EB%8F%84_%EA%B5%AD%EB%AF%BC%EB%8C%80%ED%95%99%EA%B5%90_%EC%A0%95%EC%8B%9C_%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_%EC%B5%9C%EC%A2%85%EB%B3%B8[0,30.71]pdf/, "국민대 2027 정시 최종 모집요강 공식 원문");
assert.equal((kookminDataSource.match(/verifiedAt:"2026-12-07"/g) ?? []).length, 1, "국민대 공통 매핑 공식 원문 재대조일");
assert.equal(kookminRows.reduce((sum,row)=>sum+Number(row[4]),0), 1175, "국민대 2027 일반학생전형 1,175명");
assert.deepEqual(kookminRows.reduce((totals,row)=>{totals[row[3]]+=Number(row[4]);return totals;},{가:0,나:0,다:0}),{가:510,나:481,다:184},"국민대 2027 군별 모집인원");
assert.ok(kookminRows.some(row=>row[2]==="인문기술융합학부 자유전공(A)" && row[4]==="120" && row[5]==="freeA"));
assert.ok(kookminRows.some(row=>row[2]==="인문기술융합학부 미래융합전공(C)" && row[4]==="65" && row[5]==="futureC"));
assert.ok(kookminDataSource.includes('mathChoiceBonusRate:{ "미적분":0.05, "기하":0.05, "확률과통계":0 }'));
assert.ok(kookminDataSource.includes('inquiryTypeBonusRate:{ "사탐":0, "과탐":0.05, "직탐":0 }'));
assert.ok(kookminDataSource.includes('schoolViolencePenaltyByLevel:{ 1:2, 2:2, 3:2, 4:10, 5:10, 6:30, 7:30 }'));
assert.ok(kookminDataSource.includes("practicalEvaluationRequired:true"));
assert.match(kookminDataSource, /calculationVerified:!studentRecord/);
assert.equal(kookminHumanitiesRow.calculationVerified, true, "국민대 인문계 수능 환산식 검증 완료");
assert.equal(kookminNaturalRow.calculationVerified, true, "국민대 자연계 수능 환산식 검증 완료");
assert.equal(kookminFutureCRow.calculationVerified, true, "국민대 미래융합전공(C) 수능 환산식 검증 완료");
assert.equal(kookminVocalRow.calculationVerified, false, "국민대 음악학부는 실기·학생부 반영 전 판정 보류");
const kookminMainDataSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
assert.match(kookminMainDataSource, /import \{ kookminAdmissions2027 \} from "[0,30.71]\/data2027-kookmin"/);
assert.match(kookminMainDataSource, /[0,30.71][0,30.71][0,30.71]kookminAdmissions2027/);


const soongsilDataSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
const soongsilRowsBlock = soongsilDataSource.slice(soongsilDataSource.indexOf("const SOONGSIL_ROWS = ["), soongsilDataSource.indexOf("] as const;", soongsilDataSource.indexOf("const SOONGSIL_ROWS = [")));
const soongsilRows = [...soongsilRowsBlock.matchAll(/key:"([^"]+)", department:"([^"]+)", group:"([가나다])", count:(\d+), field:"([^"]+)"/g)];
assert.equal(soongsilRows.length, 43, "숭실대 정시 일반전형 모집단위 원본 행 43개(0명 이월 조건 포함)");
assert.equal(soongsilRows.reduce((sum,row)=>sum+Number(row[4]),0), 1168, "숭실대 수능 일반전형 1,168명");
assert.deepEqual(soongsilRows.reduce((totals,row)=>{totals[row[3]]+=Number(row[4]);return totals;},{가:0,나:0,다:0}),{가:433,나:323,다:412},"숭실대 일반전형 군별 인원");
assert.ok(soongsilRows.some(row=>row[2]==="자유전공학부(인문)" && row[4]==="165" && row[5]==="freeHumanities"));
assert.ok(soongsilRows.some(row=>row[2]==="자유전공학부(자연)" && row[4]==="192" && row[5]==="freeNatural"));
assert.ok(soongsilDataSource.includes('"미적분": natural1 ? 0.07 : 0.05'), "숭실대 자연1·자연2 수학 가산율 분리");
assert.ok(soongsilDataSource.includes('inquiryPercentileBonusRate:{ "사탐":0, "과탐":0.03, "직탐":0 }'), "숭실대 자연계 과탐 백분위 과목별 3% 가산");
assert.ok(soongsilDataSource.includes("calculationVerified:true") && soongsilDataSource.includes("inquiryConversionPending:false") && soongsilDataSource.includes('verifiedAt:"2026-12-15"'), "숭실대 공식 탐구 변환표·최고점 반영 및 환산식 검증 완료");


const dankookNatural = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  koreanWeight: 20, mathWeight: 35, englishWeight: 20, inquiryWeight: 25,
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 }, inquiryConversionRequired: false,
  inquiryAggregation: "mean",
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.05, 기하: 0.05, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 98, 3: 95, 4: 85, 5: 70, 6: 40, 7: 15, 8: 5, 9: 0 },
  koreanHistoryGradePoints: { 1: 5, 2: 5, 3: 5, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 0 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(dankookNatural.calculationVerified, true);

// 단국대 죽전 자연계열의 수학·과탐 각 5% 가산이 실제 환산점수에 반영되는지 수치 검증.
// 탐구는 대학별 변환표 대신 백분위 fixture로 엔진의 가산 처리만 분리해 확인한다.
const dankookBonusBaseAdmission = {
  ...normFixture,
  scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:20, mathWeight:35, englishWeight:20, inquiryWeight:25,
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  inquiryConversionRequired:false,
  inquiryAggregation:"mean",
  mathChoiceBonusRequired:false,
  inquiryTypeBonusRequired:false,
  englishGradeTable:{1:100,2:98,3:95,4:85,5:70,6:40,7:15,8:5,9:0},
  koreanHistoryGradePoints:{1:5,2:5,3:5,4:5,5:4,6:3,7:2,8:1,9:0},
};
const dankookBonusFixture = {...sampleScore,mathType:"미적분",inquiry1Type:"과탐",inquiry2Type:"과탐",englishGrade:2,koreanHistoryGrade:5};
const dankookBonusBase = calculateRegularAdmission(dankookBonusBaseAdmission,dankookBonusFixture);
const dankookSports700 = calculateRegularAdmission({
  ...dankookBonusBaseAdmission,
  finalScoreMultiplier:700,
  calculationVerified:true,
  schoolViolencePenaltyRequired:false,
  practicalEvaluationRequired:false,
},dankookBonusFixture);
const dankookSports1000 = calculateRegularAdmission({
  ...dankookBonusBaseAdmission,
  finalScoreMultiplier:1000,
  calculationVerified:true,
  schoolViolencePenaltyRequired:false,
  practicalEvaluationRequired:false,
},dankookBonusFixture);
assert.ok(Math.abs(dankookSports700.baseScore - dankookSports1000.baseScore * 0.7) < 1e-9,
  "단국대 체육교육과 수능 70% 배율은 엔진 기초 환산점수에 정확히 적용");

const dankookMathBonus = calculateRegularAdmission({
  ...dankookBonusBaseAdmission,
  mathChoiceBonusRequired:true,
  mathChoiceBonusRate:{미적분:0.05,기하:0.05,확률과통계:0},
},dankookBonusFixture);
const dankookInquiryBonus = calculateRegularAdmission({
  ...dankookBonusBaseAdmission,
  inquiryTypeBonusRequired:true,
  inquiryTypeBonusRate:{사탐:0,과탐:0.05,직탐:0},
},dankookBonusFixture);
assert.ok(Math.abs((dankookMathBonus.totalScore-dankookBonusBase.totalScore)-17.15)<1e-9,
  "단국대 자연계열 미적분·기하 5% 가산이 수학 반영 35%에 적용");
assert.ok(Math.abs((dankookInquiryBonus.totalScore-dankookBonusBase.totalScore)-12.1875)<1e-9,
  "단국대 과탐 2과목 각각 5% 가산이 탐구 평균 및 반영 25%에 적용");

// 2027 Gachon, Kyonggi, Myongji and Sangmyung percentiles and bonus fixtures.
const gachonGeneral = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 40, mathWeight: 30, englishWeight: 20, inquiryWeight: 10, inquirySubjects: 1,
  languageMathMode: "고득점 우선", englishInquiryMode: "고득점 우선",
  englishGradeTable: { 1: 98, 2: 95, 3: 92, 4: 86, 5: 80, 6: 60, 7: 50, 8: 40, 9: 30 },
  koreanHistoryRequired: false,
}, { ...sampleScore, englishGrade: 2 });
assert.equal(gachonGeneral.calculationVerified, true);
assert.ok(gachonGeneral.appliedComponents.includes("영어·탐구 고득점 영역 가중치 선택"));

const gachonViolenceSingle = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 40, mathWeight: 30, englishWeight: 20, inquiryWeight: 10, inquirySubjects: 1,
  languageMathMode: "고득점 우선", englishInquiryMode: "고득점 우선",
  englishGradeTable: { 1: 98, 2: 95, 3: 92, 4: 86, 5: 80, 6: 60, 7: 50, 8: 40, 9: 30 },
  koreanHistoryRequired: false, calculationVerified: true,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:10, 5:10, 6:20, 7:20, 8:100, 9:100 },
  schoolViolenceMultipleActionHandlingRequired: true,
}, { ...sampleScore, englishGrade: 2, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4] });
assert.ok(Math.abs(gachonGeneral.totalScore - gachonViolenceSingle.totalScore - 10) < 1e-9,
  "가천대 학교폭력 4·5호 단일 조치 10점 감점");

const gachonViolenceMultiple = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 40, mathWeight: 30, englishWeight: 20, inquiryWeight: 10, inquirySubjects: 1,
  languageMathMode: "고득점 우선", englishInquiryMode: "고득점 우선",
  englishGradeTable: { 1: 98, 2: 95, 3: 92, 4: 86, 5: 80, 6: 60, 7: 50, 8: 40, 9: 30 },
  koreanHistoryRequired: false, calculationVerified: true,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:10, 5:10, 6:20, 7:20, 8:100, 9:100 },
  schoolViolenceMultipleActionHandlingRequired: true,
}, { ...sampleScore, englishGrade: 2, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4, 6] });
assert.ok(gachonViolenceMultiple.missingRules.some((rule) => rule.includes("복수 학교폭력 조치")),
  "가천대 복수 학교폭력 조치의 누적 적용 여부 미명시 시 판정 보류");
assert.equal(gachonViolenceMultiple.calculationVerified, false);

const incheonHumanities = calculateRegularAdmission({
  id:"incheon-humanities-smoke", universityName:"인천대학교", region:"인천", department:"인문계열", group:"가",
  scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:35,mathWeight:30,englishWeight:10,inquiryWeight:25,
  inquirySubjects:2,inquiryAggregation:"mean",
  englishGradeTable:{1:100,2:98,3:95,4:80,5:70,6:60,7:30,8:10,9:0},
  koreanHistoryRequired:false,calculationVerified:true,schoolViolencePenaltyRequired:false,
}, {...sampleScore,englishGrade:2});
assert.ok(Math.abs(incheonHumanities.totalScore-982.25)<1e-9,
  "인천대 인문계열 35·30·25·10 반영 및 탐구 2과목 평균");

const incheonViolenceTwo = calculateRegularAdmission({
  id:"incheon-violence-two",universityName:"인천대학교",region:"인천",department:"인문계열",group:"가",
  scoreMetric:"백분위",subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:35,mathWeight:30,englishWeight:10,inquiryWeight:25,inquirySubjects:2,inquiryAggregation:"mean",
  englishGradeTable:{1:100,2:98,3:95,4:80,5:70,6:60,7:30,8:10,9:0},
  koreanHistoryRequired:false,calculationVerified:true,schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyRateByLevel:{1:0,2:0.05,3:0.05,4:0.10,5:0.10},
  schoolViolencePenaltyBaseScore:1000,schoolViolenceDisqualificationLevels:[6,7,8,9],
  schoolViolenceMultipleActionHandlingRequired:true,schoolViolenceUseMostSevereOnly:true,
}, {...sampleScore,englishGrade:2,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[2]});
assert.ok(Math.abs(incheonHumanities.totalScore-incheonViolenceTwo.totalScore-50)<1e-9,
  "인천대 2~3호 학교폭력 조치 5% 감점은 모집단위 만점 1,000점 기준");

const incheonViolenceHighest = calculateRegularAdmission({
  id:"incheon-violence-highest",universityName:"인천대학교",region:"인천",department:"인문계열",group:"가",
  scoreMetric:"백분위",subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:35,mathWeight:30,englishWeight:10,inquiryWeight:25,inquirySubjects:2,inquiryAggregation:"mean",
  englishGradeTable:{1:100,2:98,3:95,4:80,5:70,6:60,7:30,8:10,9:0},
  koreanHistoryRequired:false,calculationVerified:true,schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyRateByLevel:{1:0,2:0.05,3:0.05,4:0.10,5:0.10},
  schoolViolencePenaltyBaseScore:1000,schoolViolenceDisqualificationLevels:[6,7,8,9],
  schoolViolenceMultipleActionHandlingRequired:true,schoolViolenceUseMostSevereOnly:true,
}, {...sampleScore,englishGrade:2,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[2,4]});
assert.ok(Math.abs(incheonHumanities.totalScore-incheonViolenceHighest.totalScore-100)<1e-9,  "인천대 복수 학교폭력 조치는 최상위 4호 1건만 반영");

const incheonViolenceDisqualified = calculateRegularAdmission({
  id:"incheon-violence-disqualified",universityName:"인천대학교",region:"인천",department:"인문계열",group:"가",
  scoreMetric:"백분위",subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:35,mathWeight:30,englishWeight:10,inquiryWeight:25,inquirySubjects:2,inquiryAggregation:"mean",
  englishGradeTable:{1:100,2:98,3:95,4:80,5:70,6:60,7:30,8:10,9:0},
  koreanHistoryRequired:false,calculationVerified:true,schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyRateByLevel:{1:0,2:0.05,3:0.05,4:0.10,5:0.10},
  schoolViolencePenaltyBaseScore:1000,schoolViolenceDisqualificationLevels:[6,7,8,9],
  schoolViolenceMultipleActionHandlingRequired:true,schoolViolenceUseMostSevereOnly:true,
}, {...sampleScore,englishGrade:2,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[6]});
assert.equal(incheonViolenceDisqualified.disqualified,true,"인천대 6~9호는 부적격 처리");

const gachonGeneral2 = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "등급",
  subjectMetrics: { korean: "등급", math: "등급", inquiry: "등급" },
  subjectGradeTables: {
    korean: { 1: 100, 2: 96, 3: 89, 4: 77, 5: 60, 6: 40, 7: 23, 8: 11, 9: 4 },
    math: { 1: 100, 2: 96, 3: 89, 4: 77, 5: 60, 6: 40, 7: 23, 8: 11, 9: 4 },
    inquiry: { 1: 100, 2: 96, 3: 89, 4: 77, 5: 60, 6: 40, 7: 23, 8: 11, 9: 4 },
  },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 40, mathWeight: 30, englishWeight: 20, inquiryWeight: 10,
  inquirySubjects: 1, inquiryAggregation: "best",
  languageMathMode: "고득점 우선", englishInquiryMode: "고득점 우선",
  englishGradeTable: { 1: 98, 2: 95, 3: 92, 4: 86, 5: 80, 6: 60, 7: 50, 8: 40, 9: 30 },
  koreanHistoryRequired: false, schoolViolencePenaltyRequired: false,
  calculationVerified: true,
}, { ...sampleScore, koreanGrade: 2, mathGrade: 1, inquiry1Grade: 2, englishGrade: 3 });
assert.equal(gachonGeneral2.baseScore, 972);
assert.equal(gachonGeneral2.calculationVerified, true);
assert.ok(gachonGeneral2.appliedComponents.includes("국어·수학 A/B 고득점 조합 선택"));
assert.ok(gachonGeneral2.appliedComponents.includes("영어·탐구 고득점 영역 가중치 선택"));

const gachonGeneral2Missing = calculateRegularAdmission({
  ...normFixture, scoreMetric: "등급",
  subjectMetrics: { korean: "등급", math: "등급", inquiry: "등급" },
  subjectGradeTables: { korean: { 1: 100 }, math: { 1: 100 }, inquiry: { 1: 100 } },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 40, mathWeight: 30, englishWeight: 20, inquiryWeight: 10,
  inquirySubjects: 1, inquiryAggregation: "best",
  englishGradeTable: { 1: 98, 2: 95, 3: 92, 4: 86, 5: 80, 6: 60, 7: 50, 8: 40, 9: 30 },
  koreanHistoryRequired: false, schoolViolencePenaltyRequired: false,
}, { ...sampleScore, englishGrade: 3 });
assert.equal(gachonGeneral2Missing.calculationVerified, false);
assert.ok(gachonGeneral2Missing.missingRules.some((rule) => rule.includes("국어 등급 입력")));

const kyonggiHumanities = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 35, mathWeight: 30, englishWeight: 20, inquiryWeight: 15, inquirySubjects: 1,
  englishGradeTable: { 1: 100, 2: 100, 3: 96, 4: 92, 5: 80, 6: 70, 7: 60, 8: 50, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: -0.5, 7: -0.5, 8: -1, 9: -1 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 6 });
assert.equal(kyonggiHumanities.calculationVerified, true);

const myongjiNatural = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 25, mathWeight: 35, englishWeight: 20, inquiryWeight: 20, inquirySubjects: 1,
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.1, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 98, 3: 96, 4: 90, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 },
  koreanHistoryGradePoints: { 1: 3, 2: 2.8, 3: 2.6, 4: 2.4, 5: 2.2, 6: 2, 7: 1.8, 8: 1.6, 9: 1.4 },
}, { ...sampleScore, inquiry1Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(myongjiNatural.calculationVerified, true);
const myongjiFormulaStart = seoulExtraSource.indexOf("const myongjiAdmissions2027");
const myongjiFormulaEnd = seoulExtraSource.indexOf("if (myongjiAdmissions2027.length", myongjiFormulaStart);
const myongjiFormulaBlock = seoulExtraSource.slice(myongjiFormulaStart, myongjiFormulaEnd);
assert.match(myongjiFormulaBlock, /calculationVerified: true/);
assert.match(myongjiFormulaBlock, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0[0,30.71]10, "직탐":0 \} : undefined/);
assert.match(myongjiFormulaBlock, /koreanHistoryGradePoints: MYONGJI_HISTORY/);
assert.match(myongjiFormulaBlock, /schoolViolenceMultipleActionHandlingRequired: true/);
const myongjiOfficialBase = {
  ...normFixture, scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  englishWeight:20,inquiryWeight:20,inquirySubjects:1,inquiryAggregation:"best",
  finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:true,
  englishGradeTable:{1:100,2:98,3:96,4:90,5:80,6:60,7:40,8:20,9:0},
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:3,2:2.8,3:2.6,4:2.4,5:2.2,6:2,7:1.8,8:1.6,9:1.4},
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const myongjiOfficialHumanities = calculateRegularAdmission({
  ...myongjiOfficialBase,koreanWeight:35,mathWeight:25,inquiryTypeBonusRequired:false,inquiryTypeBonusRate:undefined,
},{
  ...sampleScore,koreanPercentile:95,mathPercentile:90,inquiry1Percentile:80,inquiry2Percentile:undefined,
  englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(myongjiOfficialHumanities.totalScore,916.5,"명지대 서울 인문사회계열 공식 환산식 검증");
const myongjiOfficialNatural = calculateRegularAdmission({
  ...myongjiOfficialBase,koreanWeight:25,mathWeight:35,
  inquiryTypeBonusRequired:true,inquiryTypeBonusRate:{사탐:0,과탐:0.1,직탐:0},
},{
  ...sampleScore,koreanPercentile:90,mathPercentile:95,inquiry1Percentile:80,inquiry2Percentile:undefined,
  inquiry1Type:"과탐",englishGrade:2,koreanHistoryGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(myongjiOfficialNatural.totalScore,932.5,"명지대 서울 자연공학계열 과탐 10% 가산 공식 환산식 검증");

const sangmyungNatural = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 25, mathWeight: 35, englishWeight: 20, inquiryWeight: 20, inquirySubjects: 1,
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.1, 기하: 0.1, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 98, 3: 96, 4: 94, 5: 90, 6: 80, 7: 60, 8: 40, 9: 0 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.8, 6: 9.6, 7: 9.4, 8: 9.2, 9: 9 },
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(sangmyungNatural.calculationVerified, true);
const sangmyungOfficialExampleBase = {
  ...normFixture,
  scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  koreanWeight:25,mathWeight:35,englishWeight:20,inquiryWeight:20,
  inquirySubjects:2,inquiryAggregation:"best",finalScoreMultiplier:1000,
  gradeAdjustmentsAfterFinalMultiplier:true,
  mathChoiceBonusRequired:true,mathChoiceBonusRate:{미적분:0.1,기하:0.1,확률과통계:0},
  inquiryTypeBonusRequired:true,inquiryTypeBonusRate:{사탐:0,과탐:0.05,직탐:0},
  englishGradeTable:{1:100,2:98,3:96,4:94,5:90,6:80,7:60,8:40,9:0},
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:9.8,6:9.6,7:9.4,8:9.2,9:9},
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const sangmyungOfficialExampleScore={
  ...sampleScore,koreanPercentile:88,mathPercentile:90,
  inquiry1Percentile:86,inquiry2Percentile:86,
  englishGrade:1,koreanHistoryGrade:1,mathType:"미적분",
  inquiry1Type:"과탐",inquiry2Type:"과탐",schoolViolenceStatus:"해당 없음",
};
const sangmyungOfficialNaturalExample=calculateRegularAdmission(sangmyungOfficialExampleBase,sangmyungOfficialExampleScore);
assert.equal(sangmyungOfficialNaturalExample.totalScore,957.1,"상명대 공식 자연계열 예시 957.100점 재현");
const sangmyungOfficialAnimationExample=calculateRegularAdmission({
  ...sangmyungOfficialExampleBase,mathChoiceBonusRequired:false,mathChoiceBonusRate:undefined,inquiryTypeBonusRequired:false,inquiryTypeBonusRate:undefined,
},sangmyungOfficialExampleScore);
assert.equal(sangmyungOfficialAnimationExample.totalScore,917,"상명대 공식 애니메이션전공 예시 917.000점(가산점 제외) 재현");


// 2027 SKKU math/inquiry best weighting, Inha A/B alternatives, Ajou and Hongik.
const skkuViolenceBase = calculateRegularAdmission({ ...normFixture }, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
const skkuViolenceLevel1 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1] });
assert.equal(skkuViolenceBase.totalScore - skkuViolenceLevel1.totalScore, 100);
const skkuViolenceLevel2 = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [2] });
assert.equal(skkuViolenceLevel2.totalScore, 0);
assert.equal(skkuViolenceLevel2.disqualified, false);
const skkuViolenceMultiple = calculateRegularAdmission({
  ...normFixture, schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyRateByLevel: { 1:0.10, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1, 9:1 },
  schoolViolencePenaltyBaseScore: 1000, schoolViolenceMultipleActionHandlingRequired: true
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [1,2] });
assert.equal(skkuViolenceMultiple.calculationVerified, false);
assert.ok(skkuViolenceMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));

const bestMathInquiry = calculateRegularAdmission({
  ...normFixture, koreanWeight: 15, mathWeight: 40, englishWeight: 15, inquiryWeight: 30,
  mathInquiryMode: "고득점 우선", subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
  inquiryConversionRequired: false,
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(bestMathInquiry.appliedComponents.includes("수학·탐구 고득점 영역 가중치 선택"));

const inhaAB = calculateRegularAdmission({
  ...normFixture, koreanWeight: 35, mathWeight: 30, englishWeight: 10, inquiryWeight: 25,
  alternateWeighting: { koreanWeight: 30, mathWeight: 30, englishWeight: 10, inquiryWeight: 30 },
  inquiryConversionRequired: false, subjectMaximumScores: { korean: 200, math: 200, inquiry: 200 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(inhaAB.appliedComponents.includes("A/B 유형 고득점 환산 선택"));

const hongikRaw = calculateRegularAdmission({
  ...normFixture, scoreMetric: "표준점수", koreanWeight: 30, mathWeight: 30, englishWeight: 15, inquiryWeight: 25,
  inquirySubjects: 2, inquiryAggregation: "sum", calculationMode: "weighted-sum-with-additive-bonuses",
  subjectScoreMultiplier: 1, finalScoreMultiplier: 1,
  englishGradeTable: { 1: 100, 2: 95, 3: 88, 4: 79, 5: 68, 6: 55, 7: 40, 8: 23, 9: 4 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 9.9, 5: 9.8, 6: 9.7, 7: 9.6, 8: 9.5, 9: 9.4 },
  gradeAdjustmentsAfterFinalMultiplier: true,
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 4 });
assert.ok(Math.abs(hongikRaw.baseScore - 128) < 0.000001);
assert.ok(Math.abs(hongikRaw.bonus - 9.9) < 0.000001);
assert.ok(Math.abs(hongikRaw.totalScore - 137.9) < 0.000001);
assert.ok(hongikRaw.appliedComponents.includes("영어 등급별 반영점수"));
assert.ok(!hongikRaw.appliedComponents.includes("영어 등급 가산점"));
assert.equal(hongikRaw.missingRules.length, 0);


// 2027 SeoulTech standard-score, Seoul Women's/Duksung ranked-area, Sungshin inquiry bonus.
const seoultechNatural = calculateRegularAdmission({
  ...normFixture, subjectMaximumScores: { korean: 139, math: 139 },
  koreanWeight: 20, mathWeight: 35, englishWeight: 20, englishMaximumScore: 135, inquiryWeight: 25,
  inquiryAggregation: "mean",
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.07, 직탐: 0 },
  englishGradeTable: { 1: 135, 2: 132, 3: 128, 4: 120, 5: 100, 6: 80, 7: 60, 8: 30, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -1, 5: -2, 6: -3, 7: -4, 8: -5, 9: -10 },
}, { ...sampleScore, inquiry1Subject: "물리학Ⅰ", inquiry2Subject: "화학Ⅰ", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(seoultechNatural.calculationVerified, true, `서울과기대 계산 검증 실패: ${JSON.stringify({ missingRules: seoultechNatural.missingRules, formulaVerified: seoultechNatural.formulaVerified, totalScore: seoultechNatural.totalScore })}`);
assert.ok(Math.abs(seoultechNatural.totalScore - 980.8831822740566) < 0.000001, "서울과기대 1,000점 환산·탐구 과목별 최고점·평균·과탐 7% 가산·영어 가상 표준점수·한국사 감산 합산");
const seoultechNaturalNoBonus = calculateRegularAdmission({
  ...normFixture, subjectMaximumScores: { korean: 139, math: 139 },
  koreanWeight: 20, mathWeight: 35, englishWeight: 20, englishMaximumScore: 135, inquiryWeight: 25,
  inquiryAggregation: "mean",
  inquiryTypeBonusRequired: false,
  englishGradeTable: { 1: 135, 2: 132, 3: 128, 4: 120, 5: 100, 6: 80, 7: 60, 8: 30, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -1, 5: -2, 6: -3, 7: -4, 8: -5, 9: -10 },
}, { ...sampleScore, inquiry1Subject: "물리학Ⅰ", inquiry2Subject: "화학Ⅰ", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(Math.abs((seoultechNatural.totalScore - seoultechNaturalNoBonus.totalScore) - 16.49094202898551) < 0.000001, "서울과기대 자연계열 과탐 각 과목 표준점수 7% 가산을 과목별 최고점 정규화 후 탐구 평균에 정확히 반영");
const seoultechHumanitiesNoScienceBonus = calculateRegularAdmission({
  ...normFixture, subjectMaximumScores: { korean: 139, math: 139 },
  koreanWeight: 30, mathWeight: 25, englishWeight: 20, englishMaximumScore: 135, inquiryWeight: 25,
  inquiryAggregation: "mean",
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.07, 직탐: 0 },
  englishGradeTable: { 1: 135, 2: 132, 3: 128, 4: 120, 5: 100, 6: 80, 7: 60, 8: 30, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -1, 5: -2, 6: -3, 7: -4, 8: -5, 9: -10 },
}, { ...sampleScore, inquiry1Subject: "생활과 윤리", inquiry2Subject: "사회·문화", inquiry1Type: "사탐", inquiry2Type: "사탐", englishGrade: 2, koreanHistoryGrade: 5 });
const seoultechHumanitiesNoBonus = calculateRegularAdmission({
  ...normFixture, subjectMaximumScores: { korean: 139, math: 139 },
  koreanWeight: 30, mathWeight: 25, englishWeight: 20, englishMaximumScore: 135, inquiryWeight: 25,
  inquiryAggregation: "mean",
  inquiryTypeBonusRequired: false,
  englishGradeTable: { 1: 135, 2: 132, 3: 128, 4: 120, 5: 100, 6: 80, 7: 60, 8: 30, 9: 0 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -1, 5: -2, 6: -3, 7: -4, 8: -5, 9: -10 },
}, { ...sampleScore, inquiry1Subject: "생활과 윤리", inquiry2Subject: "사회·문화", inquiry1Type: "사탐", inquiry2Type: "사탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.ok(Math.abs(seoultechHumanitiesNoScienceBonus.totalScore - seoultechHumanitiesNoBonus.totalScore) < 0.000001, "서울과기대 인문계열은 사탐 7% 가산 미적용");

const swuRanked = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 }, rankedAreaWeights: [35, 30, 20, 15],
  koreanWeight: 35, mathWeight: 30, englishWeight: 20, inquiryWeight: 15, inquirySubjects: 1, inquiryAggregation: "best",
  finalScoreMultiplier: 4, englishGradeTable: { 1: 100, 2: 97, 3: 93, 4: 85, 5: 70, 6: 50, 7: 35, 8: 20, 9: 0 },
  koreanHistoryGradePoints: { 1: 5, 2: 5, 3: 5, 4: 4.95, 5: 4.8, 6: 4.5, 7: 4, 8: 2, 9: 0 },
}, { ...sampleScore, koreanPercentile: 99, mathPercentile: 97, inquiry1Percentile: 90, englishGrade: 2, koreanHistoryGrade: 4 });
assert.ok(swuRanked.appliedComponents.includes("4개 영역 성적순 가중치 배정"));

const sungshinBonus = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 20, mathWeight: 30, englishWeight: 20, inquiryWeight: 30, inquirySubjects: 2, inquiryAggregation: "mean",
  finalScoreMultiplier: 500, inquiryTopSubjectBonusRate: 0.1, inquiryTopSubjectBonusType: "과탐",
  englishGradeTable: { 1: 100, 2: 97, 3: 94, 4: 85, 5: 60, 6: 40, 7: 25, 8: 10, 9: 0 },
  koreanHistoryGradePoints: { 1: 2, 2: 1.5, 3: 1, 4: 0.5, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
}, { ...sampleScore, inquiry1Percentile: 94, inquiry2Percentile: 99, inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 3 });
assert.ok(sungshinBonus.bonus >= 9.9);

const duksungRanked = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 }, rankedAreaWeights: [30, 25, 25, 20],
  koreanWeight: 30, mathWeight: 25, englishWeight: 25, inquiryWeight: 20, inquirySubjects: 1, inquiryAggregation: "best",
  finalScoreMultiplier: 10, englishGradeTable: { 1: 100, 2: 98, 3: 96, 4: 80, 5: 70, 6: 60, 7: 50, 8: 40, 9: 0 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9, 6: 8, 7: 7, 8: 6, 9: 0 },
}, { ...sampleScore, koreanPercentile: 99, mathPercentile: 97, inquiry1Percentile: 92, englishGrade: 2, koreanHistoryGrade: 2 });
assert.ok(duksungRanked.appliedComponents.includes("4개 영역 성적순 가중치 배정"));


// 2027 ERICA, Pusan, Kyungpook and Chungnam formula fixtures.
const ericaPending = calculateRegularAdmission({
  ...normFixture, koreanWeight: 25, mathWeight: 35, englishWeight: 15, inquiryWeight: 25,
  inquiryConversionRequired: true, inquiryConversionTable: undefined,
  englishGradeTable: { 1: 100, 2: 99, 3: 96, 4: 91, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 },
}, sampleScore);
assert.equal(ericaPending.calculationVerified, false);
assert.ok(ericaPending.missingRules.some((rule) => rule.includes("탐구 변환표준점수표")));

const pusanPending = calculateRegularAdmission({
  ...normFixture, koreanWeight: 20, mathWeight: 30, englishWeight: 20, inquiryWeight: 30,
  subjectMaximumScores: { korean: 200, math: 200 }, inquiryConversionRequired: true,
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 99, 3: 97.5, 4: 95, 5: 92.5, 6: 90, 7: 87.5, 8: 85, 9: 82.5 },
}, { ...sampleScore, inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(pusanPending.calculationVerified, false);

const knuPending = calculateRegularAdmission({
  ...normFixture, calculationMode: "weighted-sum-with-additive-bonuses",
  koreanWeight: 150, mathWeight: 100, englishWeight: 100, inquiryWeight: 100,
  subjectScoreMultiplier: 1, finalScoreMultiplier: 1.25, gradeAdjustmentsAfterFinalMultiplier: true,
  inquiryConversionRequired: true, inquiryConversionTable: undefined,
  englishGradeTable: { 1: 100, 2: 97, 3: 92, 4: 87, 5: 82, 6: 77, 7: 72, 8: 67, 9: 62 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.8, 6: 9.6, 7: 9.4, 8: 9.2, 9: 9 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(knuPending.calculationVerified, false);
assert.ok(knuPending.missingRules.some((rule) => rule.includes("탐구 변환표준점수표")));

const chungnamExact = calculateRegularAdmission({
  ...normFixture, calculationMode: "weighted-sum-with-additive-bonuses",
  koreanWeight: 67.5, mathWeight: 37.5, englishWeight: 0, inquiryWeight: 22.5,
  subjectScoreMultiplier: 1, finalScoreMultiplier: 1, gradeAdjustmentsAfterFinalMultiplier: true,
  inquiryConversionRequired: false, inquiryTypeBonusRequired: false,
  englishGradeTable: { 1: 0, 2: -2, 3: -5, 4: -8, 5: -11, 6: -14, 7: -18, 8: -22, 9: -26 },
  koreanHistoryGradePoints: { 1: 0, 2: 0, 3: 0, 4: -1, 5: -1, 6: -1, 7: -2, 8: -2, 9: -2 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 4 });
const chungnamExpectedBase = 134 * 0.675 + 136 * 0.375 + (64 + 67) * 0.225;
assert.ok(Math.abs(chungnamExact.baseScore - chungnamExpectedBase) < 0.000001);
assert.equal(chungnamExact.missingRules.length, 0);


// 2027 Jeonbuk, Jeju, Kangwon and Chungbuk formulas.
const jeonbukPending = calculateRegularAdmission({
  ...normFixture, calculationMode: "weighted-sum-with-additive-bonuses",
  koreanWeight: 100, mathWeight: 75, englishWeight: 0, inquiryWeight: 150,
  subjectScoreMultiplier: 1, finalScoreMultiplier: 1, inquiryAggregation: "mean",
  inquiryConversionRequired: true, inquiryConversionTable: undefined,
  englishGradeTable: { 1: 30, 2: 27, 3: 24, 4: 18, 5: 12, 6: 9, 7: 6, 8: 3, 9: 0 },
  koreanHistoryGradePoints: { 1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 4, 7: 3, 8: 2, 9: 1 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(jeonbukPending.calculationVerified, false);

const jejuExact = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 30, mathWeight: 20, englishWeight: 20, inquiryWeight: 30, inquirySubjects: 2, inquiryAggregation: "mean",
  finalScoreMultiplier: 1000, englishGradeTable: { 1: 100, 2: 95, 3: 90, 4: 85, 5: 80, 6: 70, 7: 60, 8: 50, 9: 30 },
  koreanHistoryGradePoints: { 1: 10, 2: 10, 3: 10, 4: 10, 5: 9.8, 6: 9.6, 7: 9.4, 8: 9.2, 9: 9 },
  calculationVerified: true,
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(jejuExact.calculationVerified, true);

const kangwonExact = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 20, mathWeight: 30, englishWeight: 20, inquiryWeight: 30, inquirySubjects: 2, inquiryAggregation: "mean",
  finalScoreMultiplier: 500, mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.1, 기하: 0.1, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.1, 직탐: 0 },
  englishGradeTable: { 1: 100, 2: 97, 3: 94, 4: 91, 5: 81, 6: 78, 7: 75, 8: 72, 9: 0 },
  koreanHistoryGradePoints: { 1: 1.5, 2: 1, 3: 0.5, 4: 0, 5: -0.5, 6: -1, 7: -1.5, 8: -2, 9: -2.5 },
  calculationVerified: true,
}, { ...sampleScore, mathType: "미적분", inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2, koreanHistoryGrade: 4 });
assert.equal(kangwonExact.calculationVerified, true);

const chungbukPending = calculateRegularAdmission({
  ...normFixture, koreanWeight: 30, mathWeight: 20, englishWeight: 20, inquiryWeight: 30,
  finalScoreMultiplier: 200, fixedBaseScore: 800, inquiryConversionRequired: false, subjectMaximumScores: {},
  englishGradeTable: { 1: 100, 2: 95, 3: 90, 4: 85, 5: 80, 6: 75, 7: 70, 8: 40, 9: 0 },
}, { ...sampleScore, koreanChoice: undefined });
assert.equal(chungbukPending.calculationVerified, false);
assert.equal(chungbukPending.baseScore, 838);


// 2027 Gyeongsang, Incheon and KMOU.
const gnuPending = calculateRegularAdmission({
  ...normFixture, subjectMaximumScores: {}, koreanWeight: 25, mathWeight: 30, englishWeight: 20, inquiryWeight: 25,
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.05, 직탐: 0 },
  inquiryBonusRequiresSameType: "과탐",
  englishGradeTable: { 1: 100, 2: 98, 3: 96, 4: 94, 5: 92, 6: 90, 7: 88, 8: 86, 9: 84 },
}, { ...sampleScore, inquiry1Type: "과탐", inquiry2Type: "과탐", englishGrade: 2 });
assert.equal(gnuPending.calculationVerified, false);

const inuExact = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 35, mathWeight: 30, englishWeight: 10, inquiryWeight: 25, inquirySubjects: 2, inquiryAggregation: "mean",
  finalScoreMultiplier: 1000, englishGradeTable: { 1: 100, 2: 98, 3: 95, 4: 80, 5: 70, 6: 60, 7: 30, 8: 10, 9: 0 },
  calculationVerified: true,
}, { ...sampleScore, englishGrade: 2 });
assert.equal(inuExact.calculationVerified, true);

// Incheon 2027: weighted-average engine already produces the official 1,000-point scale.
// Official formula: 99*3.5 + 98*3 + 96*1.25 + 99*1.25 + English(2)=98 => 982.25.
const incheonWeightedAverage = calculateRegularAdmission({
  ...normFixture,
  id: "incheon-weighted-average-smoke",
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  calculationMode: "weighted-average",
  koreanWeight: 35,
  mathWeight: 30,
  englishWeight: 10,
  inquiryWeight: 25,
  inquirySubjects: 2,
  inquiryAggregation: "mean",
  finalScoreMultiplier: 1,
  koreanHistoryRequired: false,
  koreanHistoryGradePoints: undefined,
  englishGradeTable: { 1: 100, 2: 98, 3: 95, 4: 80, 5: 70, 6: 60, 7: 30, 8: 10, 9: 0 },
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
}, { ...sampleScore, koreanPercentile: 99, mathPercentile: 98, inquiry1Percentile: 96, inquiry2Percentile: 99, englishGrade: 2 });
assert.ok(Math.abs(incheonWeightedAverage.totalScore - 982.25) < 0.000001);
assert.equal(incheonWeightedAverage.calculationVerified, true);

const kmouExact = calculateRegularAdmission({
  ...normFixture, calculationMode: "weighted-sum-with-additive-bonuses",
  koreanWeight: 130, mathWeight: 90, englishWeight: 0, inquiryWeight: 80, inquirySubjects: 2, inquiryAggregation: "sum",
  subjectScoreMultiplier: 1, finalScoreMultiplier: 1, gradeAdjustmentsAfterFinalMultiplier: true,
  englishGradeTable: { 1: 200, 2: 196, 3: 190, 4: 180, 5: 160, 6: 140, 7: 120, 8: 100, 9: 80 },
  koreanHistoryGradePoints: { 1: 3, 2: 2.5, 3: 2, 4: 1.5, 5: 1, 6: 0.5, 7: 0, 8: 0, 9: 0 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 4 });
assert.equal(kmouExact.missingRules.length, 0);
assert.ok(kmouExact.totalScore > kmouExact.baseScore);


// 2027 Daegu and Keimyung.
const daeguPending = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 20, mathWeight: 30, englishWeight: 30, inquiryWeight: 20, inquirySubjects: 1, inquiryAggregation: "best",
  finalScoreMultiplier: 937.5, studentRecordWeight: 6.25,
  englishGradeTable: { 1: 100, 2: 97, 3: 94, 4: 91, 5: 88, 6: 85, 7: 82, 8: 79, 9: 76 },
  koreanHistoryGradePoints: { 1: 5, 2: 5, 3: 4, 4: 4, 5: 3, 6: 2, 7: 1, 8: 0, 9: 0 },
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5 });
assert.equal(daeguPending.calculationVerified, false);
assert.ok(daeguPending.missingRules.some((rule) => rule.includes("학생부 반영 점수")));

const keimyungExact = calculateRegularAdmission({
  ...normFixture, scoreMetric: "백분위", subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 25, mathWeight: 25, englishWeight: 25, inquiryWeight: 25, inquirySubjects: 2, inquiryAggregation: "mean",
  finalScoreMultiplier: 400, englishGradeTable: { 1: 100, 2: 98, 3: 94, 4: 90, 5: 86, 6: 82, 7: 78, 8: 74, 9: 60 },
  koreanHistoryGradePoints: { 1: 5, 2: 5, 3: 4.5, 4: 4.5, 5: 4, 6: 4, 7: 3.5, 8: 3.5, 9: 3 },
  calculationVerified: true,
}, { ...sampleScore, englishGrade: 2, koreanHistoryGrade: 3 });
assert.equal(keimyungExact.calculationVerified, true);


// 2027 단국대 죽전 수능위주 일반학생 모집단위 및 계열별 산식 검사
const dankookData = readFileSync(new URL("../lib/regular/data2027-dankook.ts", import.meta.url), "utf8");
assert.match(dankookData, /const ENGLISH = \{ 1:100, 2:98, 3:95, 4:85, 5:70, 6:40, 7:15, 8:5, 9:0 \}/);
assert.match(dankookData, /const HISTORY = \{ 1:5, 2:5, 3:5, 4:5, 5:4, 6:3, 7:2, 8:1, 9:0 \}/);
assert.match(dankookData, /schoolViolencePenaltyRequired: true/);
assert.match(dankookData, /calculationVerified: false/);
assert.match(dankookData, /inquirySubjects: 2,\s*inquiryAggregation: "mean"/);
assert.match(dankookData, /학교폭력 조치사항 감점 적용\(모집요강 p[0,30.71]29\)/);
assert.match(dankookData, /sourceUrl: SOURCE,\s*verifiedAt: "2026-11-26"/);
const dankookCurrentRowsText = dankookData.slice(dankookData.indexOf("const ROWS = ["), dankookData.indexOf("] as const;"));
const dankookDetailedRows = [...dankookCurrentRowsText.matchAll(/"([가나다])",\s*(\d+),\s*"[a-z]+"/g)];
assert.equal(dankookDetailedRows.length, 40);
const dankookTotals = dankookDetailedRows.reduce((totals, row) => {
  totals[row[1]] += Number(row[2]);
  return totals;
}, { 가: 0, 나: 0, 다: 0 });
assert.deepEqual(dankookTotals, { 가: 220, 나: 280, 다: 297 });
assert.match(dankookData, /"da-mobile-systems",\s*"모바일시스템공학과",\s*"다",\s*18,\s*"natural"/);
assert.match(dankookData, /"na-business",\s*"경영학부",\s*"나",\s*61,\s*"business"/);
assert.match(dankookData, /"da-physical-education",\s*"체육교육과",\s*"다",\s*30,\s*"sports"/);
assert.match(dankookData, /practicalEvaluationRequired: sports/);
assert.match(dankookData, /finalScoreMultiplier: sports \? 700 : 1000/, "단국대 체육교육과 수능 반영 70%는 700점 배율");
assert.match(dankookData, /수능 70% \+ 실기 30%/);

// 2027 경기대 일반학생Ⅰ 비실기: 모집단위별 군·인원·계열 반영비율 데이터 검사
const kyonggiData = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
assert.match(kyonggiData, /benchmarkComparable: false/);
assert.match(kyonggiData, /영어 등급 환산표가 달라 전년도 환산점수는 비교 기준으로 사용하지 않음/);
assert.match(kyonggiData, /KYONGGI_ENGLISH = \{ 1: 100, 2: 100, 3: 96, 4: 92, 5: 80, 6: 70, 7: 60, 8: 50, 9: 0 \}/);
assert.match(kyonggiData, /KYONGGI_HISTORY = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: -0.05, 7: -0.05, 8: -0.1, 9: -0.1 \}/);
assert.match(kyonggiData, /const KYONGGI_ROWS = \[/);
assert.match(kyonggiData, /\["society-ga","사회과학부","인문·사회","가",52,"B"\]/);
assert.match(kyonggiData, /\["business-da","경영학부","경영·경제","다",82,"A"\]/);
assert.match(kyonggiData, /\["hotel-food-da","호텔외식경영학부","경영·경제","다",21,"B"\]/);
const kyonggiRowsText = kyonggiData.slice(kyonggiData.indexOf("const KYONGGI_ROWS = ["), kyonggiData.indexOf("const kyonggiAdmissions"));
const kyonggiRows = [...kyonggiRowsText.matchAll(/\["[^"]+","[^"]+","[^"]+","([가나다])",(\d+),"[AB]"\]/g)];
assert.equal(kyonggiRows.length, 35);
const kyonggiTotals = kyonggiRows.reduce((totals, row) => {
  totals[row[1]] += Number(row[2]);
  return totals;
}, { 가: 0, 나: 0, 다: 0 });
assert.deepEqual(kyonggiTotals, { 가: 104, 나: 94, 다: 622 });


// 2027 Hanyang ERICA official guide: business belongs to natural/business weights, not humanities.
const ericaData = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const ericaBusinessRow = ericaRows.find((row) => row[0] === "business-na");
assert.ok(ericaBusinessRow, "ERICA business row exists");
assert.equal(ericaBusinessRow[1], "경영학부");
assert.equal(ericaBusinessRow[2], "경영·경제");
assert.equal(ericaBusinessRow[3], "나");
assert.equal(ericaBusinessRow[4], 40);
const ericaLionsRow = ericaRows.find((row) => row[0] === "lions-free-major-na");
assert.ok(ericaLionsRow, "ERICA LIONS row exists");
assert.equal(ericaLionsRow[4], 94);
assert.match(ericaData, /const HANYANG_ERICA_ENGLISH = \{ 1: 100, 2: 99, 3: 96, 4: 91, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 \}/);
assert.match(ericaData, /const HANYANG_ERICA_HISTORY = \{ 1: 10, 2: 9[0,30.71]9, 3: 9[0,30.71]8, 4: 9[0,30.71]7, 5: 9[0,30.71]6, 6: 9[0,30.71]0 \}/);
assert.match(ericaData, /inquiryConversionRequired: true/);
assert.match(ericaData, /calculationMode: "normalized-standard-sum"/);
assert.match(ericaData, /schoolViolencePenaltyRequired: true/);
assert.match(ericaData, /1호 5점[\s\S]*9호 300점/);

// 2027 Ajou final guide: general admission groups 1/2/3/4 and medical interview formula.
const ajouData = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const ajouRowsText = ajouData.slice(ajouData.indexOf("const AJOU_ROWS: AjouRow[] = ["), ajouData.indexOf("const ajouAdmissions"));
const ajouRows = [...ajouRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", group: "([가나다])", recruitmentCount: (\d+), field: "([^"]+)", admissionType: "([^"]+)" \}/g)];
assert.equal(ajouRows.length, 34);
assert.equal(new Set(ajouRows.map((row) => row[1])).size, 34);
assert.deepEqual(ajouRows.reduce((totals, row) => { totals[row[7]] += Number(row[5]); return totals; }, { 일반전형1: 0, 일반전형2: 0, 일반전형3: 0, 일반전형4: 0 }), { 일반전형1: 10, 일반전형2: 121, 일반전형3: 473, 일반전형4: 12 });
assert.deepEqual(ajouRows.reduce((totals, row) => { totals[row[4]] += Number(row[5]); totals.total += Number(row[5]); return totals; }, { 나: 0, 다: 0, total: 0 }), { 나: 131, 다: 485, total: 616 });
assert.ok(ajouRows.some((row) => row[2] === "의학과" && row[7] === "일반전형1" && Number(row[5]) === 10));
assert.ok(!ajouRows.some((row) => row[2] === "국방디지털융합학과"));
assert.match(ajouData, /ajouInquiry: "https:\/\/www[0,30.71]iajou[0,30.71]ac[0,30.71]kr\/notice\/\?m_type=JEONGSI"/);
assert.match(ajouData, /inquiryConversionSourceUrl: SOURCES[0,30.71]ajouInquiry/);
assert.match(ajouData, /2026-12-18 공식 정시 공지사항을 재확인했으며, 2027 탐구 변환표 공지는 아직 확인되지 않고 2026학년도 표만 확인됨/);
assert.match(ajouData, /AJOU_ENGLISH = \{ 1: 100, 2: 98, 3: 96, 4: 84, 5: 60, 6: 40, 7: 20, 8: 10, 9: 0 \}/);
assert.match(ajouData, /AJOU_HISTORY = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: -5, 6: -10, 7: -20, 8: -30, 9: -40 \}/);
assert.match(ajouData, /AJOU_MEDICINE_HISTORY = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: -4[0,30.71]75, 6: -9[0,30.71]5, 7: -19, 8: -28[0,30.71]5, 9: -38 \}/);
assert.match(ajouData, /mathChoiceBonusRate: scienceMath \? \{ 미적분: 0[0,30.71]03, 기하: 0[0,30.71]03/);
assert.match(ajouData, /inquiryTypeBonusRate: scienceMath \? \{ 사탐: 0, 과탐: 0[0,30.71]03/);
assert.match(ajouData, /finalScoreMultiplier: natural2 \? 950 : 1000/);
assert.match(ajouData, /interviewEvaluationRequired: natural2/);
assert.match(ajouData, /의학과 일반전형1은 수능 95% \+ 면접 5%/);

// 2027 한국항공대 정시 일반학생전형: 군별 인원·표준점수 산식·별도 자격 확인
const kauData = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const kauRowsText = kauData.slice(kauData.indexOf("const KAU_ROWS = ["), kauData.indexOf("const kauAdmissions"));
const kauRows = [...kauRowsText.matchAll(/\["([^"]+)","([^"]+)","([^"]+)","([가나다])",(\d+),"([^"]+)"\]/g)];
assert.equal(kauRows.length, 8);
const kauTotals = kauRows.reduce((totals, row) => {
  totals[row[4]] += Number(row[5]);
  return totals;}, { 가: 0, 나: 0, 다: 0 });
assert.deepEqual(kauTotals, { 가: 99, 나: 67, 다: 55 });
assert.equal(kauRows.reduce((sum, row) => sum + Number(row[5]), 0), 221);
assert.match(kauData, /KAU_ENGLISH = \{ 1: 136, 2: 134, 3: 132, 4: 127, 5: 122, 6: 117, 7: 112, 8: 107, 9: 102 \}/);
assert.match(kauData, /KAU_HISTORY = \{ 1: 10, 2: 10, 3: 10, 4: 10, 5: 9[0,30.71]9, 6: 9[0,30.71]8, 7: 9[0,30.71]7, 8: 9[0,30.71]6, 9: 9[0,30.71]5 \}/);
assert.match(kauData, /subjectScoreMultiplier: 5/);
assert.match(kauData, /inquiryAggregation: "best"/);
assert.match(kauData, /inquiryTypeBonusRate: scienceBonus/);
assert.match(kauData, /schoolViolencePenaltyRequired: true/);
assert.match(kauData, /학교폭력 조치 4~7호는 환산총점의 10% 감점, 8~9호는 불합격 처리/);
assert.match(kauData, /additionalEligibilityRequired: id === "flight-operation-na"/);
assert.match(kauData, /항공신체검사 1종 합격 여부/);
assert.match(readFileSync(new URL("../lib/regular/types.ts", import.meta.url), "utf8"), /additionalEligibilityRequired\?: boolean/);
assert.match(readFileSync(new URL("../lib/regular/engine2027.ts", import.meta.url), "utf8"), /admission[0,30.71]additionalEligibilityRequired && score[0,30.71]additionalEligibilityStatus !== "충족"/);

// 2027 한국공학대: 일반학생1·2 전형별 모집인원 및 수학 필수 상위 3개 영역 산식
const kutData = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const kutRowsText = kutData.slice(kutData.indexOf("const KUT_ROWS = ["), kutData.indexOf("const KUT_SCHOOL_VIOLENCE_NOTE"));
const kutRows = [...kutRowsText.matchAll(/\["([^"]+)","([^"]+)","([^"]+)","([가나다])",(\d+),(\d+),"([^"]+)"\]/g)];
assert.equal(kutRows.length, 27);
const kutGeneral1 = kutRows.reduce((totals, row) => (totals[row[4]] += Number(row[5]), totals.total += Number(row[5]), totals), { 가: 0, 나: 0, 다: 0, total: 0 });
const kutGeneral2 = kutRows.reduce((totals, row) => (totals[row[4]] += Number(row[6]), totals.total += Number(row[6]), totals), { 가: 0, 나: 0, 다: 0, total: 0 });
assert.deepEqual(kutGeneral1, { 가: 66, 나: 128, 다: 86, total: 280 });
assert.deepEqual(kutGeneral2, { 가: 0, 나: 98, 다: 71, total: 169 });
assert.match(kutData, /KUT_ENGLISH = \{ 1: 100, 2: 96, 3: 92, 4: 88, 5: 80, 6: 60, 7: 30, 8: 20, 9: 10 \}/);
assert.match(kutData, /KUT_MATH_BONUS = \{ 미적분: 0[0,30.71]1, 기하: 0[0,30.71]1, 확률과통계: 0 \}/);
assert.match(kutData, /rankedAreaWeights: \[45, 35, 20\]/);
assert.match(kutData, /rankedAreaRequired: \["math"\]/);
assert.match(kutData, /학교폭력 조치사항은 500점 환산총점에서 1호 10점/);

const mandatoryMathResult = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  calculationMode: "normalized-standard-sum",
  koreanWeight: 25, mathWeight: 25, englishWeight: 25, inquiryWeight: 25,
  inquirySubjects: 2, inquiryAggregation: "best",
  englishGradeTable: { 1: 100, 2: 96, 3: 92, 4: 88, 5: 80, 6: 60, 7: 30, 8: 20, 9: 10 },
  englishMaximumScore: 100,
  koreanHistoryRequired: false,
  rankedAreaWeights: [45, 35, 20],
  rankedAreaRequired: ["math"],
  finalScoreMultiplier: 500,
  mathChoiceBonusRequired: true,
  mathChoiceBonusRate: { 미적분: 0.1, 기하: 0.1, 확률과통계: 0 },
  calculationVerified: true,
}, {
  ...sampleScore,
  koreanPercentile: 99, mathPercentile: 50,
  inquiry1Percentile: 95, inquiry2Percentile: 80,
  englishGrade: 2, mathType: "확률과통계",
});
assert.equal(mandatoryMathResult.calculationVerified, true);
assert.ok(Math.abs(mandatoryMathResult.totalScore - ((0.99 * 0.45) + (0.96 * 0.35) + (0.5 * 0.2)) * 500) < 0.000001);
assert.ok(mandatoryMathResult.appliedComponents.includes("필수 영역 포함 4개 영역 성적순 가중치 배정"));

// 2027 Incheon official guide: CSAT-100% units only; mixed practical units are excluded.
const incheonData = readFileSync(new URL("../lib/regular/data2027-incheon.ts", import.meta.url), "utf8");
assert.match(incheonData, /finalScoreMultiplier: \(row[0,30.71]csatMaximum \?\? 1000\) \/ 1000/);
assert.match(incheonData, /benchmarkYear: benchmark \? 2026 : undefined/);
assert.match(incheonData, /benchmarkCutline70: benchmark\?[0,30.71]cutline70/);
assert.match(incheonData, /benchmarkSourceUrl: benchmark \? BENCHMARK_SOURCE : undefined/);
assert.match(incheonData, /"northeast-asia-trade": \{ department: "동북아국제통상전공", cutline70: 839 \}/);
assert.equal((incheonData.match(/department: "[^"]+", cutline70:/g) ?? []).length, 56);
assert.match(incheonData, /id: "design", department: "디자인학부", group: "가", count: 14, field: "design"/);
assert.match(incheonData, /id: "early-childhood", department: "유아교육과", group: "가", count: 9/);
assert.match(incheonData, /id: "smart-logistics", department: "스마트물류공학전공", group: "다", count: 7, field: "natural"/);
const incheonRows = [...incheonData.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", group: "([가나다])", count: (\d+), field: "([^"]+)"(?:, [^}]+)? \}/g)];
const incheonTotals = incheonRows.reduce((totals, row) => {
  totals[row[3]] += Number(row[4]);
  return totals;
}, { 가: 0, 나: 0, 다: 0 });
assert.equal(incheonRows.length, 60);
assert.equal(new Set(incheonRows.map((row) => row[1])).size, 60);
assert.deepEqual(incheonTotals, { 가: 405, 나: 64, 다: 285 });
assert.match(incheonData, /id: "sports-science", department: "스포츠과학부", group: "가", count: 27, field: "natural", majorGroup: "예체능·체육", koreanWeight: 45, mathWeight: 0, englishWeight: 10, inquiryWeight: 45, csatMaximum: 400, practicalMaximum: 600/);
assert.match(incheonData, /id: "sports-medicine", department: "스포츠의학부", group: "가", count: 23, field: "natural", majorGroup: "예체능·체육", koreanWeight: 40, mathWeight: 0, englishWeight: 20, inquiryWeight: 40, csatMaximum: 600, practicalMaximum: 400/);
assert.match(incheonData, /id: "physical-education", department: "체육교육과", group: "가", count: 7, field: "natural", majorGroup: "예체능·체육", koreanWeight: 45, mathWeight: 0, englishWeight: 10, inquiryWeight: 45, csatMaximum: 500, practicalMaximum: 500/);
assert.match(incheonData, /id: "performing-arts", department: "공연예술학과", group: "다", count: 8, field: "humanities", majorGroup: "예체능·공연", koreanWeight: 45, mathWeight: 0, englishWeight: 10, inquiryWeight: 45, csatMaximum: 300, practicalMaximum: 700/);
assert.match(incheonData, /finalScoreMultiplier: \(row.csatMaximum \?\? 1000\) \/ 1000/);
assert.match(incheonData, /practicalEvaluationRequired: row.practicalMaximum != null/);
assert.match(incheonData, /practicalEvaluationNote: row.practicalNote/);

// 2027 Gachon official guide: group assignments are read from the General Admission 1 columns.
const gachonData = readFileSync(new URL("../lib/regular/data2027-gachon.ts", import.meta.url), "utf8");
assert.match(gachonData, /benchmarkComparable: false/);
assert.match(gachonData, /2026학년도는 국어·수학·영어 상위 3개 영역/);
assert.match(gachonData, /id: "tourism"[^\n]*group: "가"[^\n]*recruitmentCount: 15/);
assert.match(gachonData, /id: "accounting"[^\n]*group: "나"[^\n]*recruitmentCount: 15/);
assert.match(gachonData, /id: "business"[^\n]*group: "다"[^\n]*recruitmentCount: 38/);
const gachonGeneral1Text = gachonData.slice(
  gachonData.indexOf("const rows: Row[] = ["),
  gachonData.indexOf("];", gachonData.indexOf("const rows: Row[] = [")) + 2,
);
const gachonRows = [...gachonGeneral1Text.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", group: "([가나다])", recruitmentCount: (\d+)/g)];
const gachonTotals = gachonRows.reduce((totals, row) => {
  totals[row[4]] += Number(row[5]);
  return totals;
}, { 가: 0, 나: 0, 다: 0 });
assert.equal(gachonRows.length, 47);
assert.equal(new Set(gachonRows.map((row) => row[1])).size, 47);
assert.match(gachonData, /languageMathMode: undefined/);
assert.match(gachonData, /englishInquiryMode: undefined/);
assert.deepEqual(gachonTotals, { 가: 347, 나: 346, 다: 378 });

const gachonGeneral2Text = gachonData.slice(
  gachonData.indexOf("const GENERAL2_ROWS: Row[] = ["),
  gachonData.indexOf("];", gachonData.indexOf("const GENERAL2_ROWS: Row[] = [")) + 2,
);
const gachonGeneral2Rows = [...gachonGeneral2Text.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", group: "([가나다])", recruitmentCount: (\d+) \}/g)];
assert.equal(gachonGeneral2Rows.length, 11);
assert.equal(new Set(gachonGeneral2Rows.map((row) => row[1])).size, 11);
const gachonGeneral2Totals = gachonGeneral2Rows.reduce((totals, row) => { totals[row[4]] += Number(row[5]); return totals; }, { 가: 0, 나: 0, 다: 0 });
assert.deepEqual(gachonGeneral2Totals, { 가: 75, 나: 82, 다: 73 });
assert.match(gachonData, /scoreMetric: "등급"/);
assert.match(gachonData, /subjectGradeTables:/);
assert.match(gachonData, /calculationVerified: false/);

// 2027 서울대 정시 일반전형: 공식 요강의 모집단위별 일반전형 인원과 군·환산 보류 조건 검증
const snuData = readFileSync(new URL("../lib/regular/data2027-snu.ts", import.meta.url), "utf8");
const snuRowsText = snuData.slice(snuData.indexOf("const SNU_ROWS: SnuRow[] = ["), snuData.indexOf("];"));
const snuRows = [...snuRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), (?:scienceCombinationAdjustmentRequired: (true|false), )?additionalEligibilityRequired: (true|false)/g)];
assert.equal(snuRows.length, 68);
assert.equal(new Set(snuRows.map((row) => row[1])).size, 68);
assert.equal(snuRows.reduce((sum, row) => sum + Number(row[4]), 0), 1221);
// Official 2027 SNU admission notice confirms the three advanced-field quota changes.
const snuCount = (department) => Number(snuRows.find((row) => row[2] === department)?.[4] ?? NaN);
assert.equal(snuCount("재료공학부"), 36);
assert.equal(snuCount("화학생물공학부"), 31);
assert.equal(snuCount("바이오시스템·소재학부"), 18);
assert.equal(snuCount("학부대학 광역"), 36);
assert.ok(snuRows.every((row) => row[6] === "true" || row[6] === "false"));
const snuScienceRows = snuRows.filter((row) => row[5] === "true");
assert.equal(snuScienceRows.length, 39, "서울대 과학탐구 조정점수 적용 대상은 유형 Ⅱ-1·Ⅱ-2 모집단위만");
assert.ok(snuScienceRows.some((row) => row[1] === "physics"));
assert.ok(snuScienceRows.some((row) => row[1] === "nursing"));
assert.ok(!snuScienceRows.some((row) => row[1] === "humanities"));
assert.ok(!snuScienceRows.some((row) => row[1] === "agri-economics"));
assert.ok(!snuScienceRows.some((row) => row[1] === "vocal-music"));
// 일반 모집단위의 기본 가중치(수학 120·탐구 80)는 아래 분기별 가중치 검사에서 확인한다.
assert.match(snuData, /studentRecordWeight: row[0,30.71]practicalEvaluationRequired \? 0 : 20/);
assert.match(snuData, /cohortNormalizationRequired: true/);
assert.match(snuData, /scienceCombinationAdjustmentRequired: row[0,30.71]scienceCombinationAdjustmentRequired \?\? false/);
assert.match(snuData, /scienceCombinationBonusPoints: row[0,30.71]scienceCombinationAdjustmentRequired \? \{ "I\+I": 0, "I\+II": 3, "II\+II": 5 \} : undefined/);
assert.match(snuData, /서울대학교 2027 정시 최종 모집요강 p[0,30.71]12~13, p[0,30.71]20~22, p[0,30.71]26~31, p[0,30.71]75~76 공식 원문 재대조 \(2026-12-09\)/);
assert.match(snuData, /verifiedAt: "2026-12-09"/);
assert.match(snuData, /SNU_SOURCE = "https:\/\/admission[0,30.71]snu[0,30.71]ac[0,30.71]kr\/webdata\/admission\/files\/2027jungsi[0,30.71]pdf"/);
assert.match(snuData, /calculationVerified: !row[0,30.71]practicalEvaluationRequired/);
assert.match(snuData, /2단계 1단계 성적 80점\+교과평가 20점/);
assert.match(snuData, /additionalEligibilityRequired: row.additionalEligibilityRequired/);
assert.match(snuData, /practicalEvaluationRequired: row.practicalEvaluationRequired \?\? false/);
assert.match(snuData, /interviewEvaluationRequired: row.interviewEvaluationRequired \?\? false/);
assert.match(snuData, /실기·면접 세부 배점과 평가결과 미입력으로 최종 판정 보류/);
assert.match(snuData, /recruitmentCount: 25, additionalEligibilityRequired: true,[\s\S]*?practicalEvaluationRequired: true, interviewEvaluationRequired: true/);
assert.match(snuData, /recruitmentCount: 10, additionalEligibilityRequired: true,[\s\S]*?practicalEvaluationRequired: true, interviewEvaluationRequired: true/);
assert.match(snuData, /recruitmentCount: 8, additionalEligibilityRequired: true,[\s\S]*?practicalEvaluationRequired: true, interviewEvaluationRequired: true/);
assert.match(snuData, /성악과: 1단계 수능 51% \+ 1단계 실기 49%[\s\S]*?2단계 실기 40% \+ 면접 20%/);
assert.match(snuData, /작곡과: 1단계 수능 55% \+ 1단계 실기 45%[\s\S]*?2단계 실기 40% \+ 면접 20%/);
assert.match(snuData, /음악학과: 수능 50% \+ 실기평가 40% \+ 면접 10% 일괄합산/);
const snuArtRows = snuRows.filter((row) => ["동양화과", "서양화과", "조소과", "공예과", "디자인과"].includes(row[2]));
assert.equal(snuArtRows.length, 5);
assert.equal(snuArtRows.reduce((sum, row) => sum + Number(row[4]), 0), 90);
assert.equal(snuCount("체육교육과"), 32);
assert.match(snuData, /미술대학: 1단계 수능 100%\(모집인원 5배수\), 2단계 1단계 성적 40%\+실기평가 30%\+면접 30%/);
assert.match(snuData, /체육교육과: 1단계 수능 100%\(모집인원 3배수\), 2단계 1단계 성적 80%\+실기평가 20%/);
assert.match(snuData, /제자리멀리뛰기 15점, 남 턱걸이·여 오래 매달리기 15점, 핸드볼 공 던지기 15점, 100m 달리기 15점, 농구 레이업 슛 20점, 축구 장애물 드리블 20점/);
assert.match(snuData, /교직적성·인성면접은 가산점 부여 및 결격 여부 판단에 활용/);
assert.match(snuData, /동양화과·서양화과는 포트폴리오 제출 안내 별도 확인/);
assert.match(snuData, /mathWeight: \["oriental-painting", "western-painting", "sculpture", "craft", "design", "vocal-music", "composition-music", "musicology"\][0,30.71]includes\(row[0,30.71]id\) \? 0 : 120/);
assert.match(snuData, /inquiryWeight: \["oriental-painting", "western-painting", "sculpture", "craft", "design", "vocal-music", "composition-music", "musicology"\][0,30.71]includes\(row[0,30.71]id\) \? 100 : 80/);
assert.match(snuData, /수학·영어·한국사 등급 감점 반영/);

// 2027 연세대 서울캠퍼스 정시 일반전형: 모집단위별 가군 정원·유형 검증
const yonseiData = readFileSync(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url), "utf8");
const yonseiRowsStart = yonseiData.indexOf("const YONSEI_ROWS");
const yonseiRowsText = yonseiData.slice(yonseiData.indexOf("[", yonseiRowsStart), yonseiData.indexOf("] as const;", yonseiRowsStart));
const yonseiRows = [...yonseiRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", kind: "([^"]+)", (?:group: "(?:가|나|다)", )?recruitmentCount: (\d+) \}/g)];
const yonseiGeneralRows = yonseiRows.filter((row) => row[4] !== "MUSIC");
assert.equal(yonseiGeneralRows.length, 64);
assert.equal(new Set(yonseiGeneralRows.map((row) => row[1])).size, 64);
assert.equal(yonseiGeneralRows.reduce((sum, row) => sum + Number(row[5]), 0), 1373);
assert.deepEqual(yonseiGeneralRows.reduce((totals, row) => { totals[row[4]] = (totals[row[4]] ?? 0) + Number(row[5]); return totals; }, {}), { I: 473, II: 548, II_MED: 47, III: 206, III_INT: 48, SPORT_PE: 27, SPORT_APP: 24 });
assert.match(yonseiData, /inquiryConversionRequired: !music/);
assert.match(yonseiData, /inquiryConversionPending: false/);
assert.match(yonseiData, /YONSEI_INQUIRY_CONVERSION_VALUES[0,30.71]length !== 101/);
assert.match(yonseiData, /inquiryConversionSourceUrl: music \? undefined : YONSEI_INQUIRY_SOURCE/);
assert.match(yonseiData, /inquiryTypeBonusRate: inquiryBonus/);
assert.doesNotMatch(yonseiData, /inquiryBonusRequiresSameType/);
assert.match(yonseiData, /studentRecordWeight: sports \|\| music \? 0 : 50/);
assert.match(yonseiData, /practicalEvaluationRequired: sports/);
assert.match(yonseiData, /additionalEligibilityRequired: interview \|\| contract/);
assert.match(yonseiData, /calculationVerified: !music/);
assert.match(yonseiData, /2026-12-16 공개된 공식 탐구 통합변환점수표/);
assert.match(yonseiData, /verifiedAt: "2026-12-17"/);
assert.ok(yonseiData.includes("schoolViolencePenaltyByLevel: { 1:0, 2:10, 3:10, 4:25, 5:25, 6:50, 7:50, 8:100, 9:100 }"));

// 2027 고려대 서울캠퍼스 정시 일반전형: 가군 모집단위별 정원·계열 산식 검증
const koreaData = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
const koreaRowsText = koreaData.slice(koreaData.indexOf("const KOREA_ROWS = ["), koreaData.indexOf("] as const;"));
const koreaRows = [...koreaRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), kind: "([^"]+)" \}/g)];
assert.equal(koreaRows.length, 64);
assert.equal(new Set(koreaRows.map((row) => row[1])).size, 64);
assert.equal(koreaRows.reduce((sum, row) => sum + Number(row[4]), 0), 1030);
assert.deepEqual(koreaRows.reduce((totals, row) => { totals[row[5]] = (totals[row[5]] ?? 0) + Number(row[4]); return totals; }, {}), { humanities: 451, natural: 422, "contract-natural": 42, medical: 20, physical: 40, design: 35, cyber: 20 });
assert.match(koreaData, /finalScoreMultiplier: multiplier/);
assert.match(koreaData, /inquiryConversionRequired: true/);
assert.match(koreaData, /inquiryTypeBonusRate: scienceBonus/);
assert.match(koreaData, /design\s*\?\s*\{ koreanWeight: 100, mathWeight: 0, inquiryWeight: 80 \}/, "고려대 디자인조형학부는 국어 200 + 탐구합×0.8, 합계 360점 기준");
assert.match(koreaData, /id: "smart-mobility"[\s\S]*?kind: "contract-natural"/, "스마트모빌리티학부도 계약학과 지원자격 확인 대상");
assert.match(koreaData, /계약학과\(반도체공학과·차세대통신학과·스마트모빌리티학부\)/);
assert.match(koreaData, /gradeAdjustmentsAfterFinalMultiplier: true/);
assert.match(koreaData, /practicalEvaluationRequired: practical/);
assert.match(koreaData, /additionalEligibilityRequired: medicine \|\| cyber \|\| contract/);
assert.match(koreaData, /학교폭력 조치사항별로 개별 감점: 1~3호 각 1점, 4~5호 각 3점, 6~7호 각 7점, 8~9호 각 20점/);
assert.match(koreaData, /schoolViolencePenaltyByLevel: KOREA_SCHOOL_VIOLENCE_PENALTY/);
assert.match(koreaData, /calculationVerified: !cyber/);
assert.match(koreaData, /KOREA_ENGLISH_80 = \{ 1: 0, 2: -2[0,30.71]4/);
assert.match(koreaData, /KOREA_ENGLISH_70 = \{ 1: 0, 2: -2[0,30.71]1/);
assert.match(koreaData, /KOREA_HISTORY_80 = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: -0[0,30.71]16/);
assert.match(koreaData, /KOREA_HISTORY_70 = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: -0[0,30.71]14/);
assert.match(koreaData, /englishGradeTable: cyber \? KOREA_ENGLISH_80 : practical \? KOREA_ENGLISH_70 : KOREA_ENGLISH/);
assert.match(koreaData, /koreanHistoryGradePoints: cyber \? KOREA_HISTORY_80 : practical \? KOREA_HISTORY_70 : KOREA_HISTORY/);
assert.ok(koreaData.includes("2026-12-22 입학처 공식 점수산출 엑셀 원본 대조 완료"), "고려대 공식 점수산출 엑셀 원본 대조 완료 상태");
assert.ok(koreaData.includes("KOREA_SCORE_FILE_SOURCE"), "고려대 공식 점수산출 엑셀 원본 URL 연결");
assert.match(koreaData, /inquiryConversionPending: false/);
assert.match(koreaData, /inquiryConversionTablesByType: \{ 사탐: KOREA_INQUIRY_TABLE, 과탐: KOREA_INQUIRY_TABLE \}/);
assert.match(koreaData, /scienceBonusEligible = natural \|\| medicine \|\| cyber \|\| row\.id === "home-economics-education" \|\| row\.id === "nursing"/);
assert.match(koreaData, /"100": 69\.23/);
assert.match(koreaData, /"0": 31\.64/);
assert.ok(koreaData.includes("https://oku.korea.ac.kr/attach/202609/1790733929908_0.pdf"));
assert.match(koreaData, /verifiedAt: "2026-12-23"/);
const koreaDataModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-korea.ts", import.meta.url)));
assert.ok(koreaDataModule.koreaAdmissions2027.every((row) => row.verifiedAt === "2026-12-23"), "고려대 서울 2027 정시 공식 점수산출 엑셀 대조일");
assert.ok(koreaDataModule.koreaAdmissions2027.every((row) => row.inquiryConversionPending === false), "고려대 일반전형 공식 탐구 변환표 연결 완료");
assert.ok(koreaDataModule.koreaAdmissions2027.every((row) => Object.keys(row.inquiryConversionTablesByType?.["사탐"] ?? {}).length === 101 && Object.keys(row.inquiryConversionTablesByType?.["과탐"] ?? {}).length === 101), "고려대 사탐·과탐 변환표 백분위 0~100 전 구간");
assert.equal(koreaDataModule.koreaAdmissions2027[0].inquiryConversionTablesByType["사탐"]["83"], 61.18);
assert.equal(koreaDataModule.koreaAdmissions2027[0].inquiryConversionTablesByType["과탐"]["96"], 66.24);
const koreaDesignRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-design-arts");
const koreaSmartMobilityRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-smart-mobility");
assert.ok(koreaDesignRow && koreaSmartMobilityRow);
const koreaCyberRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-cyber-defense");
const koreaPhysicalRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-physical-education");
const koreaHumanitiesRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-business");
assert.ok(koreaCyberRow && koreaPhysicalRow && koreaHumanitiesRow);
assert.deepEqual([koreaHumanitiesRow.englishGradeTable[2], koreaHumanitiesRow.koreanHistoryGradePoints[5]], [-3,-0.2]);
assert.deepEqual([koreaCyberRow.englishGradeTable[2], koreaCyberRow.koreanHistoryGradePoints[5]], [-2.4,-0.16]);
assert.deepEqual([koreaPhysicalRow.englishGradeTable[2], koreaPhysicalRow.koreanHistoryGradePoints[5]], [-2.1,-0.14]);
assert.deepEqual([koreaDesignRow.englishGradeTable[2], koreaDesignRow.koreanHistoryGradePoints[5]], [-2.1,-0.14]);
assert.ok(koreaDataModule.koreaAdmissions2027.filter((row) => row.id !== "korea-seoul-ga-cyber-defense").every((row) => row.calculationVerified === true));
assert.equal(koreaCyberRow.calculationVerified, false);
assert.ok(koreaDataModule.koreaCurriculumAdmissions2027.every((row) => row.calculationVerified === true));
const koreaGeneralPending = calculateRegularAdmission(koreaHumanitiesRow, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
});
assert.equal(koreaGeneralPending.formulaVerified, true);
assert.equal(koreaGeneralPending.calculationVerified, true, "고려대 공식 탐구 변환표 연결 후 개인 성적 입력이 완비된 경우 계산 검증");
assert.ok(!koreaGeneralPending.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")));
const koreaNaturalRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-life-science");
const koreaNursingRow = koreaDataModule.koreaAdmissions2027.find((row) => row.id === "korea-seoul-ga-nursing");
assert.ok(koreaNaturalRow && koreaNursingRow, "고려대 자연계열 및 가정교육·간호 공식 산식 검증 행 확인");
assert.equal(koreaNursingRow.inquiryTypeBonusRate?.과탐, 0.03, "고려대 가정교육·간호 과탐 3% 가산 적용");
const koreaWorkbookSample = {
  ...sampleScore, korean: 139, math: 135, mathType: "기하",
  inquiry1Percentile: 83, inquiry2Percentile: 96,
  inquiryType: "과탐", inquiry1Type: "과탐", inquiry2Type: "과탐",
  englishGrade: 2, koreanHistoryGrade: 1,
  schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
};
const koreaWorkbookNaturalResult = calculateRegularAdmission(koreaNaturalRow, koreaWorkbookSample);
assert.ok(Math.abs(koreaWorkbookNaturalResult.totalScore - 672.3791) < 0.0001, "고려대 공식 엑셀 자연계열 예시 672.3791점 재현");
const koreaWorkbookNursingResult = calculateRegularAdmission(koreaNursingRow, koreaWorkbookSample);
assert.ok(Math.abs(koreaWorkbookNursingResult.totalScore - 673.7751) < 0.0001, "고려대 공식 엑셀 가정교육·간호 계열 예시 673.7751점 재현");
const koreaWorkbookHumanitiesResult = calculateRegularAdmission(koreaHumanitiesRow, koreaWorkbookSample);
assert.ok(Math.abs(koreaWorkbookHumanitiesResult.totalScore - 668.3143) < 0.0001, "고려대 공식 엑셀 인문계열 예시 668.3143점 재현");

const koreaCurriculumRow = koreaDataModule.koreaCurriculumAdmissions2027.find((row) => row.id === "korea-seoul-ga-curriculum-business");
assert.ok(koreaCurriculumRow);
const koreaCurriculumPending = calculateRegularAdmission(koreaCurriculumRow, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(koreaCurriculumPending.formulaVerified, true);
assert.equal(koreaCurriculumPending.calculationVerified, false, "고려대 교과우수전형은 학생부·탐구 입력 전 최종 계산 보류");
assert.ok(koreaCurriculumPending.missingRules.some((rule) => rule.includes("고려대 교과우수전형 교과평균등급 입력 필요")));
const koreaCyberPending = calculateRegularAdmission(koreaCyberRow, {
  ...sampleScore, englishGrade: 1, koreanHistoryGrade: 1, additionalEligibilityStatus: "충족",
});
assert.equal(koreaCyberPending.formulaVerified, false, "고려대 사이버국방학과 기타 20% 군면접 등 점수 계산 미지원");
assert.equal(koreaCyberPending.calculationVerified, false);
assert.equal(koreaSmartMobilityRow.additionalEligibilityRequired, true);
assert.match(koreaSmartMobilityRow.additionalEligibilityNote, /스마트모빌리티학부/);
const koreaDesignResult = calculateRegularAdmission({
  ...koreaDesignRow,
  inquiryConversionRequired: false,
  inquiryConversionPending: false,
  inquiryConversionTablesByType: undefined,
  inquiryConversionTable: { "90": 70, "80": 60 },
  practicalEvaluationRequired: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
}, {
  korean: 140,
  englishGrade: 2,
  inquiry1: 70,
  inquiry1Percentile: 90,
  inquiry1Type: "사탐",
  inquiry2: 60,
  inquiry2Percentile: 80,
  inquiry2Type: "사탐",
  koreanHistoryGrade: 5,
  schoolViolenceStatus: "해당 없음",
  schoolViolenceActionLevels: [],
});
assert.equal(koreaDesignResult.calculationVerified, true, "고려대 디자인조형학부는 수학 성적 없이 환산 가능");
assert.ok(Math.abs(koreaDesignResult.totalScore - (((140 + (70 + 60) * 0.8) * 700 / 360) - 2.1 - 0.14)) < 0.000001, "고려대 디자인조형학부 수능 70% 환산 후 영어·한국사 감점(각 70% 반영)");
// 서울대·연세대 실제 매핑 결과까지 검증: 모집인원·계열별 가중치·평가요소·미확정 보호.
const snuMappedModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-snu.ts", import.meta.url)));
const snuMappedRows2027 = snuMappedModule2027.snuAdmissions2027;
assert.equal(snuMappedRows2027.length, 68);
assert.equal(snuMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1221);
assert.ok(snuMappedRows2027.every((row) => row.group === "나" && row.cohortNormalizationRequired === true));
assert.ok(snuMappedRows2027.every((row) => row.calculationVerified === !row.practicalEvaluationRequired && row.benchmarkComparable === false));
const snuMappedByDepartment2027 = (department) => snuMappedRows2027.find((row) => row.department === department);
const snuHumanitiesMapped2027 = snuMappedByDepartment2027("인문계열");
const snuPhysicsMapped2027 = snuMappedByDepartment2027("물리학전공");
const snuVocalMapped2027 = snuMappedByDepartment2027("성악과");
const snuDesignMapped2027 = snuMappedByDepartment2027("디자인과");
const snuPhysicalMapped2027 = snuMappedByDepartment2027("체육교육과");
for (const [label, row] of [["인문계열", snuHumanitiesMapped2027], ["물리학과", snuPhysicsMapped2027], ["성악과", snuVocalMapped2027], ["디자인과", snuDesignMapped2027], ["체육교육과", snuPhysicalMapped2027]]) {
  assert.ok(row, `서울대 실제 매핑 누락: ${label}`);
}
assert.deepEqual([snuHumanitiesMapped2027.koreanWeight, snuHumanitiesMapped2027.mathWeight, snuHumanitiesMapped2027.inquiryWeight, snuHumanitiesMapped2027.studentRecordWeight], [100, 120, 80, 20]);
assert.equal(snuHumanitiesMapped2027.curriculumEvaluationRequired, true);
assert.equal(snuPhysicsMapped2027.scienceCombinationAdjustmentRequired, true);
assert.deepEqual(Object.entries(snuPhysicsMapped2027.scienceCombinationBonusPoints).sort(([a], [b]) => a.localeCompare(b)), [["I+I", 0], ["I+II", 3], ["II+II", 5]].sort(([a], [b]) => a.localeCompare(b)));
assert.deepEqual([snuVocalMapped2027.mathWeight, snuVocalMapped2027.inquiryWeight, snuVocalMapped2027.practicalEvaluationRequired, snuVocalMapped2027.interviewEvaluationRequired], [0, 100, true, true]);
assert.deepEqual([snuDesignMapped2027.mathWeight, snuDesignMapped2027.inquiryWeight, snuDesignMapped2027.practicalEvaluationRequired, snuDesignMapped2027.interviewEvaluationRequired], [0, 100, true, true]);
assert.deepEqual([snuPhysicalMapped2027.practicalEvaluationRequired, snuPhysicalMapped2027.interviewEvaluationRequired], [true, true]);
assert.equal(snuHumanitiesMapped2027.calculationVerified, true);
assert.equal(snuVocalMapped2027.calculationVerified, false);
assert.equal(snuDesignMapped2027.calculationVerified, false);
assert.equal(snuPhysicalMapped2027.calculationVerified, false);
const snuEnglishGrade1 = calculateRegularAdmission(snuHumanitiesMapped2027, {
  ...sampleScore, englishGrade: 1, koreanHistoryGrade: 1,
});
const snuEnglishGrade2 = calculateRegularAdmission(snuHumanitiesMapped2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 1,
});
assert.ok(Math.abs((snuEnglishGrade1.totalScore - snuEnglishGrade2.totalScore) - 0.5) < 0.000001, "서울대 영어 2등급 감점 0.5점 반영");
assert.ok(snuEnglishGrade2.appliedComponents.includes("영어 등급 가산점"));
assert.equal(snuEnglishGrade2.calculationVerified, false, "서울대 모집단위별 상대 환산·교과평가 입력 전 최종 계산 보류");
assert.ok(snuEnglishGrade2.missingRules.some((rule) => rule.includes("모집단위별 수능 최고·최저점 기반 상대 환산 자료 미확보")));
assert.ok(snuEnglishGrade2.missingRules.some((rule) => rule.includes("대학별 교과평가 점수 미입력")));

const yonseiMappedModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url)));
const yonseiMappedRows2027 = yonseiMappedModule2027.yonseiAdmissions2027;
assert.equal(yonseiMappedRows2027.length, 69);
assert.equal(yonseiMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1493);
assert.equal(yonseiMappedRows2027.filter((row) => row.group === "나").reduce((sum, row) => sum + row.recruitmentCount, 0), 120);
assert.ok(yonseiMappedRows2027.every((row) => row.calculationVerified === (row.majorGroup !== "예체능·음악") && row.benchmarkComparable === false));
assert.ok(yonseiMappedRows2027.every((row) => row.schoolViolenceUseMostSevereOnly === true));
const yonseiMappedByDepartment2027 = (department) => yonseiMappedRows2027.find((row) => row.department === department);
const yonseiBusinessMapped2027 = yonseiMappedByDepartment2027("경영학과");
const yonseiMedicineMapped2027 = yonseiMappedByDepartment2027("의예과");
const yonseiMusicMapped2027 = yonseiMappedByDepartment2027("성악과");
const yonseiSportsMapped2027 = yonseiMappedByDepartment2027("체육교육학과");
for (const [label, row] of [["경영학과", yonseiBusinessMapped2027], ["의예과", yonseiMedicineMapped2027], ["성악과", yonseiMusicMapped2027], ["체육교육학과", yonseiSportsMapped2027]]) {
  assert.ok(row, `연세대 실제 매핑 누락: ${label}`);
}
assert.deepEqual([yonseiBusinessMapped2027.koreanWeight, yonseiBusinessMapped2027.mathWeight, yonseiBusinessMapped2027.inquiryWeight, yonseiBusinessMapped2027.finalScoreMultiplier], [150, 100, 100, 950 / 800]);
assert.equal(yonseiBusinessMapped2027.inquiryConversionPending, false);
assert.equal(Object.keys(yonseiBusinessMapped2027.inquiryConversionTable ?? {}).length, 101, "연세대 공식 탐구 통합변환점수표 백분위 0~100 전 구간");
assert.deepEqual(
  [yonseiBusinessMapped2027.inquiryConversionTable?.["100"], yonseiBusinessMapped2027.inquiryConversionTable?.["99"], yonseiBusinessMapped2027.inquiryConversionTable?.["93"], yonseiBusinessMapped2027.inquiryConversionTable?.["53"], yonseiBusinessMapped2027.inquiryConversionTable?.["52"], yonseiBusinessMapped2027.inquiryConversionTable?.["0"]],
  [69.24, 68.19, 64.82, 50.69, 50.32, 30.53],
  "연세대 공식 탐구 통합변환점수표 대표값",
);
assert.equal(yonseiBusinessMapped2027.calculationVerified, true);
assert.equal(yonseiMusicMapped2027.calculationVerified, false);
assert.equal(yonseiSportsMapped2027.calculationVerified, true);
const yonseiMixedInquiryRow2027 = {
  ...yonseiBusinessMapped2027,
  inquiryConversionRequired: false,
  inquiryConversionPending: false,
};
const yonseiMixedInquiryScore2027 = {
  ...sampleScore,
  englishGrade: 1,
  koreanHistoryGrade: 1,
  inquiry1Percentile: 80,
  inquiry2Percentile: 70,
  inquiry1Type: "사탐",
  inquiry2Type: "과탐",
};
const yonseiMixedInquiryWithBonus2027 = calculateRegularAdmission(yonseiMixedInquiryRow2027, yonseiMixedInquiryScore2027);
const yonseiMixedInquiryWithoutBonus2027 = calculateRegularAdmission({
  ...yonseiMixedInquiryRow2027, inquiryTypeBonusRequired: false,
}, yonseiMixedInquiryScore2027);
const yonseiExpectedSocialBonus2027 = (yonseiBusinessMapped2027.inquiryConversionTable?.["80"] ?? 0) * 0.03 * yonseiBusinessMapped2027.finalScoreMultiplier;
assert.ok(Math.abs((yonseiMixedInquiryWithBonus2027.totalScore - yonseiMixedInquiryWithoutBonus2027.totalScore) - yonseiExpectedSocialBonus2027) < 0.000001, "연세대 유형 I 혼합 탐구에서 변환점수로 환산한 사탐 과목에만 3% 가산");
assert.ok(yonseiMixedInquiryWithBonus2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"));
assert.ok(!yonseiMixedInquiryWithBonus2027.missingRules.some((rule) => rule.includes("사탐 2과목 응시 필수")));
const yonseiFinalScorePending2027 = calculateRegularAdmission(yonseiBusinessMapped2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(yonseiFinalScorePending2027.calculationVerified, false, "연세대 학생부 평가 미입력에 따른 최종 계산 보류");
assert.ok(!yonseiFinalScorePending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")));
assert.ok(yonseiFinalScorePending2027.missingRules.some((rule) => rule.includes("대학별 교과평가 점수 미입력")));
const yonseiOfficialTypeIExample2027 = calculateRegularAdmission({
  ...yonseiBusinessMapped2027,
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
}, {
  korean:131, math:128, inquiry1:0, inquiry2:0,
  inquiry1Percentile:93, inquiry2Percentile:96,
  inquiry1Type:"사탐", inquiry2Type:"사탐",
  englishGrade:2, koreanHistoryGrade:3,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(Math.abs(yonseiOfficialTypeIExample2027.totalScore - 658.4712) < 0.0001,
  "연세대 2027 공식 유형 I 예시 658.4712점 재현");
assert.ok(yonseiOfficialTypeIExample2027.appliedComponents.includes("탐구 변환표준점수표"));
const yonseiPhysicsMapped2027 = yonseiMappedByDepartment2027("물리학과");
assert.ok(yonseiPhysicsMapped2027);
const yonseiOfficialTypeIIExample2027 = calculateRegularAdmission({
  ...yonseiPhysicsMapped2027,
  studentRecordWeight: 0,
  curriculumEvaluationRequired: false,
  schoolViolencePenaltyRequired: false,
  calculationVerified: true,
}, {
  korean:131, math:128, inquiry1:0, inquiry2:0,
  inquiry1Percentile:89, inquiry2Percentile:95,
  inquiry1Type:"과탐", inquiry2Type:"과탐",
  englishGrade:2, koreanHistoryGrade:4,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(Math.abs(yonseiOfficialTypeIIExample2027.totalScore - 651.3551) < 0.0001,
  "연세대 2027 공식 유형 II 예시 651.3551점 재현");
assert.equal(yonseiBusinessMapped2027.studentRecordWeight, 50);
assert.equal(yonseiMedicineMapped2027.finalScoreMultiplier, 1);
assert.equal(yonseiMedicineMapped2027.additionalEligibilityRequired, true);
assert.match(yonseiMedicineMapped2027.additionalEligibilityNote, /면접 50점/);
assert.equal(yonseiMusicMapped2027.practicalEvaluationRequired, true);
assert.equal(yonseiMusicMapped2027.inquiryConversionPending, false);
assert.equal(yonseiSportsMapped2027.practicalEvaluationRequired, true);
assert.equal(yonseiSportsMapped2027.additionalEligibilityRequired, true);

const koreaCurriculumCountsText = koreaData.slice(koreaData.indexOf("const KOREA_CURRICULUM_COUNTS"), koreaData.indexOf("};", koreaData.indexOf("const KOREA_CURRICULUM_COUNTS")));
const koreaCurriculumCounts = [...koreaCurriculumCountsText.matchAll(/(?:"([^"]+)"|([a-z-]+)): (\d+)/g)];
assert.equal(koreaCurriculumCounts.length, 58);
assert.equal(koreaCurriculumCounts.reduce((sum, row) => sum + Number(row[3]), 0), 595);
assert.equal(koreaCurriculumCounts.some((row) => row[1] === "engineering-college" || row[2] === "engineering-college"), true);
assert.match(koreaData, /studentRecordWeight: 20,[\s\S]*studentRecordScoreRequired: true,[\s\S]*studentRecordScoreMax: 200/);

// 2027 한양대 서울캠퍼스 정시 일반전형: 모집단위별 가·나·다군 인원 및 실기 구분 검증
const hanyangData = readFileSync(new URL("../lib/regular/data2027-hanyang.ts", import.meta.url), "utf8");
const hanyangRowsText = hanyangData.slice(hanyangData.indexOf("const HANYANG_ROWS = ["), hanyangData.indexOf("] as const;"));
const hanyangRows = [...hanyangRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), kind: "([^"]+)", group: "([^"]+)" \}/g)];
assert.equal(hanyangRows.length, 60);
assert.equal(new Set(hanyangRows.map((row) => row[1])).size, 60);
assert.equal(hanyangRows.reduce((sum, row) => sum + Number(row[4]), 0), 1297);
assert.deepEqual(hanyangRows.reduce((totals, row) => { totals[row[6]] = (totals[row[6]] ?? 0) + Number(row[4]); return totals; }, {}), { 가: 628, 나: 619, 다: 50 });
assert.match(hanyangData, /studentRecordWeight: standard \? 10 : 0/);
assert.match(hanyangData, /curriculumEvaluationRequired: standard/);
assert.match(hanyangData, /inquiryConversionRequired: inquiryRequired/);
assert.match(hanyangData, /inquiryConversionPending: false/);
assert.match(hanyangData, /inquiryAggregation: inquirySubjects === 1 \? "best" : "weighted-high-low"/);
assert.match(hanyangData, /inquiryTypeBonusRequired: true, inquiryTypeBonusRate: \{ 과탐: scienceBonus \}/);
assert.match(hanyangData, /practicalEvaluationRequired: practical/);
assert.match(hanyangData, /additionalEligibilityRequired: contract/);
assert.match(hanyangData, /schoolViolencePenaltyByLevel: \{ 1:30, 2:100, 3:100, 4:200, 5:200, 6:300, 7:300 \}/);
assert.match(hanyangData, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hanyangData, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(hanyangData, /복수 조치사항의 합산·최중대 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류/);
assert.match(hanyangData, /calculationVerified: false/);
assert.match(hanyangData, /calculationMode: "normalized-standard-sum"/);
assert.match(hanyangData, /verifiedAt: "2026-12-28"/);
assert.match(hanyangData, /subjectMaximumScores: \{ korean: 139, math: 139, \...\(inquiryRequired \? \{ inquiry: inquiryMaximum \} : \{\}\) \}/, "한양대 2027 공식 탐구 최고점 적용");
const hanyangModuleMapped2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hanyang.ts", import.meta.url)));
const hanyangMappedAdmissions2027 = hanyangModuleMapped2027.hanyangSeoulAdmissions2027;
assert.equal(hanyangMappedAdmissions2027.length, 60);
assert.equal(hanyangMappedAdmissions2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1297);
const hanyangMechanicalMax2027 = hanyangMappedAdmissions2027.find((row) => row.id === "hanyang-seoul-가-mechanical").subjectMaximumScores;
assert.equal(hanyangMechanicalMax2027.korean, 139);
assert.equal(hanyangMechanicalMax2027.math, 139);
assert.equal(hanyangMechanicalMax2027.inquiry, 69.24, "한양대 가군 자연 탐구 최고점");
const hanyangSportsScienceMax2027 = hanyangMappedAdmissions2027.find((row) => row.id === "hanyang-seoul-나-sports-science").subjectMaximumScores;
assert.equal(hanyangSportsScienceMax2027.korean, 139);
assert.equal(hanyangSportsScienceMax2027.math, 139);
assert.equal(hanyangSportsScienceMax2027.inquiry, 70.74, "한양대 나군 탐구 최고점");
const hanyangMappedById2027 = (id) => hanyangMappedAdmissions2027.find((row) => row.id === id);
const hanyangNatural2027 = hanyangMappedById2027("hanyang-seoul-가-mechanical");
const hanyangNaNatural2027 = hanyangMappedById2027("hanyang-seoul-나-electronic-engineering");
assert.equal(Object.keys(hanyangNatural2027.inquiryConversionTable ?? {}).length, 101, "한양대 가군 자연 변환표 101개");
assert.equal(hanyangNatural2027.inquiryConversionTable?.["96"], 68.64, "한양대 가군 자연 백분위 96");
assert.equal(hanyangMappedById2027("hanyang-seoul-가-korean-language").inquiryConversionTable?.["96"], 68.05, "한양대 가군 자연 외 백분위 96");
assert.equal(hanyangNaNatural2027.inquiryConversionTable?.["96"], 67.95, "한양대 나군 백분위 96");
assert.equal(hanyangMappedById2027("hanyang-seoul-다-intercollege").inquiryConversionTable?.["96"], 66.85, "한양대 다군 백분위 96");
assert.equal(hanyangNatural2027.inquiryTypeBonusRate?.["과탐"], 0.01, "한양대 가군 자연 과탐 1% 가산");
assert.equal(hanyangNaNatural2027.inquiryTypeBonusRate?.["과탐"], 0.03, "한양대 나군 자연 과탐 3% 가산");
const hanyangHumanities2027 = hanyangMappedById2027("hanyang-seoul-가-korean-language");
const hanyangBusiness2027 = hanyangMappedById2027("hanyang-seoul-가-economics-finance");
const hanyangContract2027 = hanyangMappedById2027("hanyang-seoul-나-semiconductor");
const hanyangSportsManagement2027 = hanyangMappedById2027("hanyang-seoul-가-sports-management");
const hanyangSportsScience2027 = hanyangMappedById2027("hanyang-seoul-나-sports-science");
const hanyangVocal2027 = hanyangMappedById2027("hanyang-seoul-가-vocal");
const hanyangComposition2027 = hanyangMappedById2027("hanyang-seoul-가-composition");
const hanyangPiano2027 = hanyangMappedById2027("hanyang-seoul-가-piano");
const hanyangOrchestra2027 = hanyangMappedById2027("hanyang-seoul-가-orchestral");
const hanyangDrama2027 = hanyangMappedById2027("hanyang-seoul-가-drama-directing");
const hanyangIntercollege2027 = hanyangMappedById2027("hanyang-seoul-다-intercollege");
for (const [label, row] of [
  ["자연계", hanyangNatural2027], ["인문계", hanyangHumanities2027], ["상경계", hanyangBusiness2027],
  ["계약학과", hanyangContract2027], ["스포츠매니지먼트", hanyangSportsManagement2027],
  ["스포츠사이언스", hanyangSportsScience2027], ["성악", hanyangVocal2027],
  ["작곡", hanyangComposition2027], ["피아노", hanyangPiano2027], ["관현악", hanyangOrchestra2027],
  ["연극영화", hanyangDrama2027], ["인터칼리지", hanyangIntercollege2027],
]) assert.ok(row, `한양대 ${label} 실제 매핑 행 누락`);
assert.deepEqual(
  [hanyangNatural2027.koreanWeight, hanyangNatural2027.mathWeight, hanyangNatural2027.englishWeight, hanyangNatural2027.inquiryWeight, hanyangNatural2027.finalScoreMultiplier],
  [25, 40, 10, 25, 900],
  "한양대 자연계 수능 90% 반영"
);
assert.deepEqual(
  [hanyangHumanities2027.koreanWeight, hanyangHumanities2027.mathWeight, hanyangHumanities2027.englishWeight, hanyangHumanities2027.inquiryWeight],
  [35, 30, 10, 25],
  "한양대 인문계 반영비율"
);
assert.deepEqual(
  [hanyangBusiness2027.koreanWeight, hanyangBusiness2027.mathWeight, hanyangBusiness2027.englishWeight, hanyangBusiness2027.inquiryWeight],
  [35, 35, 10, 20],
  "한양대 상경계 반영비율"
);
assert.deepEqual(
  [hanyangContract2027.finalScoreMultiplier, hanyangContract2027.additionalEligibilityRequired, hanyangContract2027.inquiryConversionRequired],
  [900, true, true],
  "한양대 반도체공학과 계약학과 자격 확인"
);
assert.deepEqual(
  [hanyangSportsManagement2027.koreanWeight, hanyangSportsManagement2027.mathWeight, hanyangSportsManagement2027.englishWeight, hanyangSportsManagement2027.inquiryWeight, hanyangSportsManagement2027.inquirySubjects],
  [40, 30, 10, 20, 1],
  "한양대 스포츠매니지먼트 탐구 1과목 반영"
);
assert.deepEqual(
  [hanyangSportsScience2027.finalScoreMultiplier, hanyangSportsScience2027.practicalEvaluationRequired, hanyangSportsScience2027.inquirySubjects],
  [700, true, 1],
  "한양대 스포츠사이언스 수능 70%·실기 30%"
);
assert.deepEqual(
  [hanyangVocal2027.koreanWeight, hanyangVocal2027.englishWeight, hanyangVocal2027.finalScoreMultiplier, hanyangVocal2027.practicalEvaluationRequired],
  [80, 20, 200, true],
  "한양대 성악 실기 80%·수능 20%"
);
assert.equal(hanyangComposition2027.finalScoreMultiplier, 300, "한양대 작곡 실기 70%·수능 30%");
assert.equal(hanyangPiano2027.finalScoreMultiplier, 300, "한양대 피아노 실기 70%·수능 30%");
assert.equal(hanyangOrchestra2027.finalScoreMultiplier, 200, "한양대 관현악 실기 80%·수능 20%");
assert.equal(hanyangDrama2027.finalScoreMultiplier, 550, "한양대 연극영화 실기 45%·수능 55%");
assert.deepEqual(
  [hanyangIntercollege2027.koreanWeight, hanyangIntercollege2027.mathWeight, hanyangIntercollege2027.englishWeight, hanyangIntercollege2027.inquiryWeight],
  [35, 35, 10, 20],
  "한양대 인터칼리지 상경계 반영비율"
);
assert.ok(hanyangMappedAdmissions2027.every((row) => row.schoolViolenceMultipleActionHandlingRequired === true),
  "한양대 학교폭력 복수 조치사항 미명시 시 판정 보류");
assert.ok(hanyangMappedAdmissions2027.every((row) => row.calculationVerified === false && row.calculationMode === "normalized-standard-sum" && row.benchmarkComparable === false),
  "한양대 공식 수능 환산식은 검증하되 당해 연도 최고점·탐구 변환표·학생부·실기 입력 전 최종 계산은 보류");
assert.ok(hanyangMappedAdmissions2027.filter((row) => row.inquiryConversionRequired).every((row) => row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101),
  "한양대 공식 탐구 변환표 4종을 101개 백분위 전수 반영");
assert.match(hanyangData, /verifiedAt: "2026-12-28"/);
const hanyangFormulaProbe2027 = calculateRegularAdmission(hanyangNatural2027, {
  ...sampleScore, inquiry1Percentile: 96, inquiry2Percentile: 90,
  inquiry1Type: "과탐", inquiry2Type: "과탐", inquiryType: "과탐",
  englishGrade: 2, koreanHistoryGrade: 5,
});
const hanyangExpectedInquiry2027 = ((68.64 * 1.01 * 1.2) + (67.40 * 1.01 * 0.8)) / 2;
assert.ok(hanyangFormulaProbe2027.appliedComponents.includes("탐구 변환표준점수표"), "한양대 공식 탐구 변환표 적용 기록");
assert.ok(hanyangFormulaProbe2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"), "한양대 가군 자연 과탐 1% 과목별 가산 적용");
assert.ok(Math.abs(hanyangFormulaProbe2027.baseScore - 880.9895502661997) < 1e-8, "한양대 가군 자연 공식 표·과탐 1%·상위 1.2/하위 0.8 산출값");
assert.ok(Math.abs(hanyangFormulaProbe2027.bonus - (-0.09)) < 1e-9, "한양대 자연계 한국사 5등급 감점은 수능 90% 반영 후 -0.09점");
const hanyangNaFormulaProbe2027 = calculateRegularAdmission(hanyangNaNatural2027, {
  ...sampleScore, inquiry1Percentile: 96, inquiry2Percentile: 90,
  inquiry1Type: "과탐", inquiry2Type: "과탐", inquiryType: "과탐",
  englishGrade: 2, koreanHistoryGrade: 5,
});
assert.ok(Math.abs(hanyangNaFormulaProbe2027.baseScore - 875.4647440825966) < 1e-8,
  "한양대 나군 자연 공식 변환표·과탐 3%·상위 1.2/하위 0.8 산출값");

const hanyangHistoryScoreBase2027 = {
  ...sampleScore,
  englishGrade: 2,
  schoolViolenceStatus: "해당 없음",
  schoolViolenceActionLevels: [],
};
for (const [label, row, upperGrade, lowerGrade, expectedDeduction] of [
  ["자연계", hanyangNatural2027, 4, 5, -0.09],
  ["인문계", hanyangHumanities2027, 3, 4, -0.09],
  ["스포츠사이언스", hanyangSportsScience2027, 8, 9, -0.07],
  ["성악", hanyangVocal2027, 8, 9, -0.02],
  ["작곡", hanyangComposition2027, 8, 9, -0.03],
  ["연극영화", hanyangDrama2027, 8, 9, -0.055],
]) {
  const upper = calculateRegularAdmission(row, { ...hanyangHistoryScoreBase2027, koreanHistoryGrade: upperGrade });
  const lower = calculateRegularAdmission(row, { ...hanyangHistoryScoreBase2027, koreanHistoryGrade: lowerGrade });
  assert.ok(Math.abs((lower.bonus - upper.bonus) - expectedDeduction) < 1e-9,
    `한양대 ${label} 한국사 1등급 하락 감점은 1,000점 기준 0.1점에 수능 반영비율을 적용`);
  assert.ok(Math.abs((lower.totalScore - upper.totalScore) - expectedDeduction) < 1e-9,
    `한양대 ${label} 한국사 감점의 최종 점수 반영 순서`);
}
assert.ok(hanyangMappedAdmissions2027.every((row) => row.gradeAdjustmentsAfterFinalMultiplier === true),
  "한양대 한국사 감점표는 모집단위별 수능 반영비율을 적용해 최종 점수 기준으로 저장");




// 2027 서울시립대 정시 일반전형: 모집단위별 가·나군 인원 및 예체능 별도요소 검증
const uosData = readFileSync(new URL("../lib/regular/data2027-uos.ts", import.meta.url), "utf8");
const uosRowsText = uosData.slice(uosData.indexOf("const UOS_ROWS = ["), uosData.indexOf("] as const;"));
const uosRows = [...uosRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), kind: "([^"]+)", group: "([^"]+)" \}/g)];
assert.equal(uosRows.length, 45);
assert.equal(new Set(uosRows.map((row) => row[1])).size, 45);
assert.equal(uosRows.reduce((sum, row) => sum + Number(row[4]), 0), 785);
assert.match(uosData, /서울시립대학교 2027 정시 모집요강 및 입학처 공지 확인 \(2026-12-23\)/);
assert.match(uosData, /verifiedAt: "2026-12-23"/);
assert.ok(uosData.includes('const UOS_SOURCE = "https://admission.uos.ac.kr/admissionNew/noticeBoard/list.do'), "서울시립대 공식 공지 목록 URL 연결");
assert.match(uosData, /inquiryConversionRequired: inquiryRequired && !design && !sculpture/);
assert.match(uosData, /calculationVerified: false/);
const uosBenchmarksBlock = uosData.match(/const UOS_BENCHMARKS_2026:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1] ?? "";
for (const [id, cutoff, ruCd] of [
  ["economics", "908.33", "0018541"],
  ["business", "906.32", "0014775"],
  ["taxation", "907.93", "0224815"],
]) {
  const entryStart = uosBenchmarksBlock.indexOf(`${id}: {`);
  const entryEnd = entryStart >= 0 ? uosBenchmarksBlock.indexOf("\n  },", entryStart) : -1;
  const entry = entryStart >= 0 && entryEnd >= 0 ? uosBenchmarksBlock.slice(entryStart, entryEnd) : "";
  assert.ok(entry, `서울시립대 2026 ${id} 기준점 등록`);
  assert.match(entry, new RegExp("benchmarkCutline70: " + cutoff));
  assert.match(entry, /benchmarkTotalScore: 1000/);
  assert.match(entry, /benchmarkComparable: true/);
  assert.ok(entry.includes("ruCd=" + ruCd), `서울시립대 ${id} 공식 입결 출처`);
}
assert.equal((uosBenchmarksBlock.match(/benchmarkComparable: true/g) ?? []).length, 3, "서울시립대 비교 가능 기준점은 확인된 3개 모집단위만 등록");

assert.deepEqual(uosRows.reduce((totals, row) => { totals[row[6]] = (totals[row[6]] ?? 0) + Number(row[4]); return totals; }, {}), { 가: 219, 나: 566 });
assert.deepEqual(uosRows.reduce((totals, row) => { totals[row[5]] = (totals[row[5]] ?? 0) + Number(row[4]); return totals; }, {}), { humanities1: 217, natural: 356, humanities2: 95, sports: 30, design: 29, sculpture: 36, music: 22 });
assert.match(uosData, /inquiryBonusRequiresSameType: typeI \? "사탐" : natural \? "과탐"/);
assert.match(uosData, /practicalEvaluationRequired: practical/);assert.match(uosData, /additionalEligibilityRequired: interview/);
assert.match(uosData, /studentRecordWeight/);
assert.match(uosData, /schoolViolencePenaltyByLevel: \{ 1:1, 2:1, 3:1, 4:10, 5:10, 6:20, 7:20, 8:30, 9:30 \}/);
assert.match(uosData, /schoolViolencePenaltyCap: 30/);
assert.match(uosData, /schoolViolenceMultipleActionHandlingRequired: false/);
assert.match(uosData, /schoolViolenceCommitteeReviewRequired: true/);
assert.match(uosData, /복수 조치사항은 중복 감점하되 최대 30점까지 적용/);
assert.match(uosData, /입학전형위원회가 정량 감점과 별도로 불합격 또는 합격 취소 등을 결정할 수 있어/);
assert.match(uosData, /calculationVerified: false/);

// 서울시립대 탐구표는 사탐·과탐·직탐을 분리해 백분위 100~0 전체를 보유해야 한다.
// 공개 점수 산출 프로그램과 직접 대조하기 전이므로 계산 검증 상태는 계속 false로 유지한다.
const uosModuleAudit2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-uos.ts", import.meta.url)));
const uosRowsAudit2027 = uosModuleAudit2027.uosAdmissions2027;
assert.equal(uosRowsAudit2027.length, 45, "서울시립대 실제 매핑 모집단위 45개");
const uosHumanities1Audit2027 = uosRowsAudit2027.find((row) => row.id === "uos-seoul-가-city-administration");
const uosNaturalAudit2027 = uosRowsAudit2027.find((row) => row.id === "uos-seoul-나-mathematics");
const uosHumanities2Audit2027 = uosRowsAudit2027.find((row) => row.id === "uos-seoul-나-administration");
assert.ok(uosHumanities1Audit2027 && uosNaturalAudit2027 && uosHumanities2Audit2027,
  "서울시립대 인문Ⅰ·자연·인문Ⅱ 실제 매핑 모집단위 확인");
for (const [type, top, bottom] of [["사탐",68.78,0],["과탐",69.75,0],["직탐",69.17,0]]) {
  const table = uosHumanities1Audit2027.inquiryConversionTablesByType?.[type];
  assert.equal(Object.keys(table ?? {}).length, 101, `서울시립대 ${type} 변환표 백분위 0~100 101개`);
  assert.equal(table?.["100"], top, `서울시립대 ${type} 백분위 100`);
  assert.equal(table?.["0"], bottom, `서울시립대 ${type} 백분위 0`);
  const values = Array.from({length:101},(_,index)=>table?.[String(100-index)]);
  assert.ok(values.every((value,index)=>typeof value==="number" && Number.isFinite(value) && (index===0 || value<=values[index-1])),
    `서울시립대 ${type} 변환표 유효성·단조감소`);
}
assert.equal(uosHumanities1Audit2027.inquiryConversionRequired, true);
assert.equal(uosHumanities1Audit2027.inquiryBonusRequiresSameType, "사탐");
assert.equal(uosNaturalAudit2027.inquiryBonusRequiresSameType, "과탐");
assert.equal(uosHumanities2Audit2027.inquiryBonusRequiresSameType, undefined);
assert.ok(uosRowsAudit2027.filter((row)=>row.inquiryConversionRequired).every((row)=>
  row.inquiryConversionPending===false && row.calculationVerified===false &&
  row.inquiryConversionSourceUrl?.includes("seq=1322")),
  "서울시립대 탐구표 등록과 산출 프로그램 교차검증 미완료 상태 분리");
const uosTypeIRun2027 = calculateRegularAdmission(uosHumanities1Audit2027, {
  ...sampleScore, inquiry1Percentile:93, inquiry2Percentile:96,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐",
  englishGrade:2, koreanHistoryGrade:3,
});
assert.ok(uosTypeIRun2027.appliedComponents.includes("탐구 변환표준점수표"),
  "서울시립대 인문Ⅰ 실제 계산에서 사탐 변환표 적용");
assert.ok(uosTypeIRun2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"),
  "서울시립대 인문Ⅰ 사탐 3% 가산 적용");
assert.equal(uosTypeIRun2027.calculationVerified, false,
  "서울시립대 공식 산출 프로그램 대조 전 실제 계산 결과도 미검증 유지");
const uosNaturalRun2027 = calculateRegularAdmission(uosNaturalAudit2027, {
  ...sampleScore, inquiry1Percentile:89, inquiry2Percentile:95,
  inquiry1Type:"과탐", inquiry2Type:"과탐", inquiryType:"과탐",
  englishGrade:2, koreanHistoryGrade:3,
});
assert.ok(uosNaturalRun2027.appliedComponents.includes("탐구 변환표준점수표"),
  "서울시립대 자연계 실제 계산에서 과탐 변환표 적용");
assert.ok(uosNaturalRun2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"),
  "서울시립대 자연계 과탐 3% 가산 적용");
assert.equal(uosNaturalRun2027.calculationVerified, false,
  "서울시립대 공식 산출 프로그램 직접 대조 전 자연계 최종 계산 미검증 유지");

 // 2027 성균관대 정시 수능위주 일반전형: 모집단위별 가·나·다군 정원 검증
const skkuData = readFileSync(new URL("../lib/regular/data2027-skku.ts", import.meta.url), "utf8");
const skkuRowsText = skkuData.slice(skkuData.indexOf("const SKKU_ROWS = ["), skkuData.indexOf("] as const;"));
const skkuRows = [...skkuRowsText.matchAll(/\{ id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), kind: "([^"]+)", group: "([^"]+)" \}/g)];
assert.equal(skkuRows.length, 30);
assert.equal(new Set(skkuRows.map((row) => row[1])).size, 30);
assert.equal(skkuRows.reduce((sum, row) => sum + Number(row[4]), 0), 1463);
assert.match(skkuData, /"free-major": "서울·경기"/, "성균관대 자유전공계열은 서울·수원 통합 모집으로 분류");
assert.match(skkuData, /"natural-science": "경기"/, "성균관대 자연과학계열은 수원 자연과학캠퍼스");
assert.match(skkuData, /"engineering": "경기"/, "성균관대 공학계열은 수원 자연과학캠퍼스");
assert.match(skkuData, /"pharmacy": "경기"/, "성균관대 약학과는 수원 자연과학캠퍼스");
assert.match(skkuData, /"clothing": "서울"/, "성균관대 의상학과는 서울 인문사회과학캠퍼스");
assert.match(skkuData, /"video": "서울"/, "성균관대 영상학과는 서울 인문사회과학캠퍼스");
const skkuRegionMapBlock = skkuData.match(/const SKKU_REGION_BY_ID: Record<string, string> = \{([\s\S]*?)\n\};/)?.[1] ?? "";
const skkuRegionIds = [...skkuRegionMapBlock.matchAll(/"([^"]+)": "(?:서울|경기|서울·경기)"/g)].map((match) => match[1]);
assert.equal(new Set(skkuRegionIds).size, 30, "성균관대 캠퍼스 지역 매핑 ID 30개 모두 고유");
assert.deepEqual(skkuRows.map((row) => row[1]).filter((id) => !skkuRegionIds.includes(id)), [], "성균관대 모든 모집단위에 캠퍼스 지역 매핑 존재");


assert.deepEqual(skkuRows.reduce((totals, row) => { totals[row[6]] = (totals[row[6]] ?? 0) + Number(row[4]); return totals; }, {}), { 가: 615, 나: 673, 다: 175 });
assert.deepEqual(skkuRows.reduce((totals, row) => { totals[row[5]] = (totals[row[5]] ?? 0) + Number(row[4]); return totals; }, {}), { a45: 306, a40: 190, n35: 288, n45: 385, d45: 90, d35: 85, aMed: 16, art: 75, sport: 28 });
assert.match(skkuData, /inquiryConversionRequired: !percentileGroup/);
assert.match(skkuData, /inquiryConversionPending: false/);
assert.match(skkuData, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]10, 2:1, 3:1, 4:1, 5:1, 6:1, 7:1, 8:1, 9:1 \}/);
assert.match(skkuData, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(skkuData, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(skkuData, /inquiryTypeBonusRate: percentileGroup && scienceBonus \? \{ 사탐: 0, 과탐: 0\.03, 직탐: 0 \} : undefined/);
assert.match(skkuData, /mathChoiceBonusRate: mathBonus/);
assert.match(skkuData, /additionalEligibilityRequired: additionalEligibility/);
assert.match(skkuData, /practicalEvaluationRequired: hasPractical/);
assert.match(skkuData, /학교폭력 조치사항: 1호 100점 감점, 2~9호는 전형 총점 0점 처리/);
assert.match(skkuData, /calculationVerified: true/);
assert.match(skkuData, /verifiedAt: "2026-12-28"/);
assert.ok(skkuData.includes('const SKKU_SOURCE = "https://admission.skku.edu/common/download.php?fname=%5B%EC%84%B1%EA%B7%A0%EA%B4%80%EB%8C%80%ED%95%99%EA%B5%90%5D+2027%ED%95%99%EB%85%84%EB%8F%84+%EC%A0%95%EC%8B%9C+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf&fpath=guide%2F2026121116164282B5CR.pdf";'));
assert.match(skkuData, /mathInquiryMode: groupA40 \? "고득점 우선" : undefined/);
assert.match(skkuData, /koreanWeight: 15, mathWeight: 40, englishWeight: 15, inquiryWeight: 30/);
assert.match(skkuData, /department: "글로벌AI융합학부"/);
assert.match(skkuData, /const scienceBonus = \[[^\]]*\][0,30.71]includes\(row[0,30.71]id\);/);

// 성균관대: 실제 모집단위 매핑 후 가·나·다군의 서로 다른 탐구 계산 경로를 실행한다.
const skkuModuleAudit2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-skku.ts", import.meta.url)));
const skkuMappedRowsAudit2027 = skkuModuleAudit2027.skkuAdmissions2027;
assert.equal(skkuMappedRowsAudit2027.length, 30);
const skkuByIdAudit2027 = (id) => skkuMappedRowsAudit2027.find((row) => row.id === id);
const skkuA45Audit2027 = skkuByIdAudit2027("skku-seoul-가-social-science");
const skkuA40Audit2027 = skkuByIdAudit2027("skku-seoul-가-natural-science");
const skkuN45Audit2027 = skkuByIdAudit2027("skku-seoul-나-engineering");
const skkuD45Audit2027 = skkuByIdAudit2027("skku-seoul-다-global-economics");
assert.ok(skkuA45Audit2027 && skkuA40Audit2027 && skkuN45Audit2027 && skkuD45Audit2027,
  "성균관대 가군 유형1·유형2, 나군 백분위, 다군 1과목 실제 매핑 확인");
for (const row of [skkuA45Audit2027, skkuA40Audit2027, skkuD45Audit2027]) {
  assert.equal(Object.keys(row.inquiryConversionTablesByType?.["사탐"] ?? {}).length, 101,
    `성균관대 ${row.department} 사탐 변환표 101개`);
  assert.equal(Object.keys(row.inquiryConversionTablesByType?.["과탐"] ?? {}).length, 101,
    `성균관대 ${row.department} 과탐 변환표 101개`);
  assert.ok(row.inquiryConversionMaximaByType?.["사탐"] > 0 && row.inquiryConversionMaximaByType?.["과탐"] > 0,
    `성균관대 ${row.department} 과목유형별 최고점 등록`);
}
assert.equal(skkuA45Audit2027.inquiryConversionTable, undefined);
assert.equal(skkuA40Audit2027.mathInquiryMode, "고득점 우선");
assert.equal(skkuN45Audit2027.calculationMode, "weighted-average");
assert.equal(skkuN45Audit2027.inquiryAggregation, "weighted-70-30");
assert.equal(skkuD45Audit2027.inquirySubjects, 1);
const skkuA45RunAudit2027 = calculateRegularAdmission(skkuA45Audit2027, {
  ...sampleScore, inquiry1Percentile:93, inquiry2Percentile:89,
  inquiry1Type:"과탐", inquiry2Type:"과탐", inquiryType:"과탐",
  englishGrade:2, koreanHistoryGrade:5,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(skkuA45RunAudit2027.appliedComponents.includes("탐구 변환표준점수표"));
assert.ok(skkuA45RunAudit2027.appliedComponents.includes("탐구 과목별 변환표준점수 최고점 정규화"));
assert.equal(skkuA45RunAudit2027.calculationVerified, true, `성균관대 가군 유형1 계산 보류 원인: ${skkuA45RunAudit2027.missingRules.join(" / ")}`);
const skkuN45RunAudit2027 = calculateRegularAdmission(skkuN45Audit2027, {
  ...sampleScore, koreanPercentile:91, mathPercentile:96,
  inquiry1Percentile:93, inquiry2Percentile:89,
  inquiry1Type:"과탐", inquiry2Type:"과탐", inquiryType:"과탐",
  englishGrade:2, koreanHistoryGrade:5,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(skkuN45RunAudit2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"));
assert.ok(skkuN45RunAudit2027.appliedComponents.includes("탐구 점수"));
assert.equal(skkuN45RunAudit2027.calculationVerified, true);
const skkuD45RunAudit2027 = calculateRegularAdmission(skkuD45Audit2027, {
  ...sampleScore, inquiry1Percentile:96, inquiry2Percentile:70,
  inquiry1Type:"과탐", inquiry2Type:"사탐", inquiryType:"혼합",
  englishGrade:2, koreanHistoryGrade:5,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(skkuD45RunAudit2027.appliedComponents.includes("탐구 변환표준점수표"));
assert.equal(skkuD45RunAudit2027.calculationVerified, true);
const skkuArtAudit2027 = skkuByIdAudit2027("skku-seoul-가-design");
assert.ok(skkuArtAudit2027?.practicalEvaluationRequired);
const skkuArtPendingAudit2027 = calculateRegularAdmission(skkuArtAudit2027, {
  ...sampleScore, englishGrade:2, koreanHistoryGrade:5,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(skkuArtPendingAudit2027.calculationVerified, false,
  "성균관대 예체능 실기점수 미입력 시 최종 계산 보류");
assert.ok(skkuArtPendingAudit2027.missingRules.some((rule)=>rule.includes("실기")));

const seoulBatchSource = readFileSync(new URL("../lib/regular/data2027-seoul-batch.ts", import.meta.url), "utf8");
const knsuRowsBlock = seoulBatchSource.match(/const KNSU_ROWS = \[([\s\S]*?)\n\] as const;/)?.[1] ?? "";
const knsuRows = [...knsuRowsBlock.matchAll(/\{\s*key:\s*"([^"]+)",\s*department:\s*"([^"]+)",\s*count:\s*(\d+),\s*csat:/g)];
assert.equal(knsuRows.length, 9, "한국체육대 정시 일반학생·수능성적우수자 모집단위 9개");
assert.equal(new Set(knsuRows.map((row) => row[1])).size, 9, "한국체육대 모집단위 ID 중복 금지");
assert.equal(knsuRows.reduce((sum, row) => sum + Number(row[3]), 0), 166, "한국체육대 정원 내 일반학생 152명 + 수능성적우수자 14명");
assert.match(seoulBatchSource, /공식 2027 정시모집요강 p[0,30.71]8~9, 30, 38 대조/);
assert.match(seoulBatchSource, /verifiedAt: "2026-12-08"/);
assert.match(seoulBatchSource, /topAreaWeights: \{ areas:\["korean","math","english"\], count:2, weight:35 \}/);
assert.match(seoulBatchSource, /inquiryWeight: 30/);
assert.match(seoulBatchSource, /calculationVerified: row[0,30.71]csat === 100/);
assert.match(seoulBatchSource, /KNSU_GENERAL_COUNT !== 152 \|\| KNSU_CSAT_COUNT !== 14/);
assert.match(seoulBatchSource, /const KNSU_ENGLISH = \{ 1:100, 2:95, 3:90, 4:85, 5:80, 6:75, 7:70, 8:65, 9:60 \}/);
assert.match(seoulBatchSource, /topAreaWeights: \{ areas:\["korean","math","english"\], count:2, weight:35 \}/);
assert.match(seoulBatchSource, /inquiryWeight: 30/);
assert.match(seoulBatchSource, /finalScoreMultiplier: row[0,30.71]csat \* 10/, "한국체육대는 모집단위별 수능 반영비율만 부분점수로 계산");
assert.match(seoulBatchSource, /koreanHistoryRequired: true,\s*koreanHistoryGradePoints: KNSU_HISTORY/);
assert.match(seoulBatchSource, /수능 \$\{row[0,30.71]csat\}% 반영분만 최대 \$\{row[0,30.71]csat \* 10\}점으로 계산/, "한국체육대 일반학생전형은 수능 외 전형요소 미입력 시 부분점수임을 명시");
assert.match(seoulBatchSource, /note: row[0,30.71]csat === 100[\s\S]*?수능성적우수자전형[\s\S]*?수능 100%/,
  "수능성적우수자전형은 수능 100% 반영으로 표시하고 판정 보류");
assert.match(seoulBatchSource, /특수체육교육과 면접 100점/);
assert.match(seoulBatchSource, /schoolViolencePenaltyByLevel: KNSU_VIOLENCE_PENALTY/);
assert.match(seoulBatchSource, /schoolViolenceDisqualificationLevels: \[[0,30.71][0,30.71][0,30.71]KNSU_VIOLENCE_DISQUALIFICATION\]/);
assert.match(seoulBatchSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(seoulBatchSource, /복수 조치 처리기준 모집요강 미기재/);
const knsuViolenceFixture = {
  ...normFixture,
  schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyByLevel:{1:5,2:5,3:10,4:20},
  schoolViolenceDisqualificationLevels:[5,6,7,8,9],
  schoolViolenceMultipleActionHandlingRequired:true,
};
const knsuViolenceBaseline = calculateRegularAdmission({
  ...knsuViolenceFixture,schoolViolencePenaltyRequired:false,
},sampleScore);
for (const [level,penalty] of [[1,5],[2,5],[3,10],[4,20]]) {
  const result=calculateRegularAdmission(knsuViolenceFixture,{
    ...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level],
  });
  assert.equal(knsuViolenceBaseline.totalScore-result.totalScore,penalty,
    `한국체육대 학교폭력 ${level}호 ${penalty}점 감점`);
}
const knsuViolenceDisqualified=calculateRegularAdmission(knsuViolenceFixture,{
  ...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[5],
});
assert.equal(knsuViolenceDisqualified.disqualified,true,"한국체육대 학교폭력 5~9호 부적격");
const knsuViolenceMultiple=calculateRegularAdmission(knsuViolenceFixture,{
  ...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[1,3],
});
assert.ok(knsuViolenceMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));
assert.equal(knsuViolenceMultiple.calculationVerified,false,"한국체육대 복수 조치 처리 기준 미기재 시 판정 보류");
const gangseoRowsBlock = seoulBatchSource.match(/const GANGSEO_ROWS = \[([\s\S]*?)\n\] as const;/)?.[1] ?? "";
const gangseoRows = [...gangseoRowsBlock.matchAll(/\{\s*key:\s*"([^"]+)",\s*department:\s*"([^"]+)",\s*group:\s*"([가나다])",\s*count:\s*(\d+),\s*field:/g)];
assert.ok(seoulBatchSource.includes('const GANGSEO_SOURCE = "https://entrance.gangseo.ac.kr/template/2027jungsi.pdf";'), "강서대는 공식 2027 정시모집요강을 출처로 사용");
assert.ok(seoulBatchSource.includes("공식 정시모집요강 p.29의 100점 만점 감점표"));
assert.match(seoulBatchSource, /finalScoreMultiplier: nursing \? 800 : 1000/);
assert.match(seoulBatchSource, /englishBonusRequired: !practical/);
assert.match(seoulBatchSource, /koreanHistoryRequired: !practical/);
assert.match(seoulBatchSource, /koreanHistoryGradePoints: practical \? undefined : GANGSEO_HISTORY/);
assert.match(seoulBatchSource, /calculationVerified: !practical/);
const gangseoPracticalDataStart = seoulBatchSource.indexOf("export const gangseoAdmissions2027");
const gangseoPracticalDataBlock = seoulBatchSource.slice(gangseoPracticalDataStart);
assert.match(gangseoPracticalDataBlock, /practicalEvaluationRequired: practical/);
assert.match(gangseoPracticalDataBlock, /koreanWeight: practical \? 0/);
assert.match(gangseoPracticalDataBlock, /mathWeight: practical \? 0/);
assert.match(gangseoPracticalDataBlock, /inquiryWeight: practical \? 0/);
assert.equal(gangseoRows.length, 7, "강서대 정시 신학과 제외 일반학생 6개 + 결원 조건부 자유전공 1개");
assert.equal(new Set(gangseoRows.map((row) => row[1])).size, 7, "강서대 모집단위 ID 중복 금지");
assert.equal(gangseoRows.reduce((sum, row) => sum + Number(row[4]), 0), 25, "강서대 신학과 제외 정원 내 정시 일반학생 25명(조건부 자유전공 0명)");
assert.match(seoulBatchSource, /free-major-conditional[\s\S]*?count:0[\s\S]*?conditional:true/);
assert.deepEqual(gangseoRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); return totals; }, { 가:0, 나:0, 다:0 }), { 가:0, 나:0, 다:25 });
assert.match(seoulBatchSource, /schoolViolencePenaltyByLevel: GANGSEO_VIOLENCE/);
assert.match(seoulBatchSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.ok(seoulBatchSource.includes("const GANGSEO_VIOLENCE = { 1:0, 2:0, 3:0, 4:100, 5:100, 6:200, 7:200, 8:300, 9:400 }"));
const gangseoEnglishFixture = {
  ...normFixture,
  scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  koreanWeight:40,mathWeight:30,englishWeight:0,inquiryWeight:30,
  inquirySubjects:1,inquiryAggregation:"best",
  englishGradeTable:{1:9,2:8,3:7,4:6,5:5,6:4,7:3,8:2,9:1},
  englishMaximumScore:9,englishBonusRequired:true,
  finalScoreMultiplier:1000,gradeAdjustmentsAfterFinalMultiplier:false,
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0},
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const gangseoOfficialHumanitiesExample = calculateRegularAdmission(gangseoEnglishFixture,{
  ...sampleScore,koreanPercentile:70,mathPercentile:60,inquiry1Percentile:80,inquiry2Percentile:80,englishGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(gangseoOfficialHumanitiesExample.totalScore,790,"강서대 공식 인문계 산식 예시 790점 재현");
const gangseoOfficialNursingExample = calculateRegularAdmission({...gangseoEnglishFixture, koreanWeight:30,mathWeight:40,finalScoreMultiplier:800},{
  ...sampleScore,koreanPercentile:70,mathPercentile:60,inquiry1Percentile:80,inquiry2Percentile:80,englishGrade:1,schoolViolenceStatus:"해당 없음",
});
assert.equal(gangseoOfficialNursingExample.totalScore,624,"강서대 공식 간호학과 수능 80% 적용 예시 624점 재현");
const gangseoViolenceFixture = { ...normFixture, schoolViolencePenaltyRequired: true, schoolViolencePenaltyByLevel: {1:0,2:0,3:0,4:100,5:100,6:200,7:200,8:300,9:400}, schoolViolenceMultipleActionHandlingRequired: true, calculationVerified: false };
const gangseoViolenceBaseline = calculateRegularAdmission({...gangseoViolenceFixture,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [level, penalty] of [[1,0],[3,0],[4,100],[5,100],[6,200],[7,200],[8,300],[9,400]]) {
  const result = calculateRegularAdmission(gangseoViolenceFixture,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.equal(gangseoViolenceBaseline.totalScore-result.totalScore,penalty,"강서대 학교폭력 호수별 감점 검증");
}
const gangseoMultipleViolence = calculateRegularAdmission(gangseoViolenceFixture,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[4,6]});
assert.ok(gangseoMultipleViolence.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));
assert.equal(gangseoMultipleViolence.calculationVerified,false,"강서대 복수 학교폭력 조치 처리 기준 미확인 시 판정 보류");
assert.match(seoulBatchSource, /간호학과 수능 80%\s*\(800점\)\s*\+\s*면접 20%/);
assert.match(seoulBatchSource, /실용음악학과 다군 실기 80%/);
assert.match(seoulBatchSource, /calculationVerified: row[0,30.71]csat === 100/);
assert.match(seoulBatchSource, /calculationVerified: !practical/);

const admissionDataFiles = [
  "../lib/regular/data2027.ts",
  "../lib/regular/data2027-catholic-seongui.ts",
  "../lib/regular/data2027-chugye.ts",
  "../lib/regular/data2027-dankook.ts",
  "../lib/regular/data2027-snu.ts",
  "../lib/regular/data2027-yonsei.ts",
  "../lib/regular/data2027-korea.ts",
  "../lib/regular/data2027-hanyang.ts",
  "../lib/regular/data2027-hanyang-special.ts",
  "../lib/regular/data2027-uos.ts",
  "../lib/regular/data2027-skku.ts",
  "../lib/regular/data2027Batch2.ts",
  "../lib/regular/data2027-extra-seoul.ts",
  "../lib/regular/data2027-myongji-yongin.ts",
  "../lib/regular/data2027-seoulwomen.ts",
  "../lib/regular/data2027-sejong.ts",
  "../lib/regular/data2027-hongik.ts",
  "../lib/regular/data2027-cau.ts",
  "../lib/regular/data2027-suwon.ts",
  "../lib/regular/data2027-eulji.ts",
  "../lib/regular/data2027-gyeonggi.ts",
  "../lib/regular/data2027-gachon.ts",
  "../lib/regular/data2027-incheon.ts",
  "../lib/regular/data2027-inha.ts",
  "../lib/regular/data2027-seoultech.ts",
  "../lib/regular/data2027-dongguk.ts",
  "../lib/regular/data2027-konkuk.ts",
  "../lib/regular/data2027-khu-international.ts",
  "../lib/regular/data2027-khu-seoul.ts",
  "../lib/regular/data2027-ewha.ts",
  "../lib/regular/data2027-sookmyung.ts",
  "../lib/regular/data2027-snue.ts",
  "../lib/regular/data2027-seokyeong.ts",
  "../lib/regular/data2027-sogang.ts",
  "../lib/regular/data2027-samyuk.ts",
  "../lib/regular/data2027-hufs.ts",
  "../lib/regular/data2027-seoul-batch.ts",
  "../lib/regular/data2027-skhu.ts",
];

const suwonSource = readFileSync(new URL("../lib/regular/data2027-suwon.ts", import.meta.url), "utf8");
const suwonRows = [...suwonSource.matchAll(/^  \["([^"]+)","([^"]+)","([^"]+)","(수능일반전형1|수능일반전형2)",(\d+),"([^"]+)"\],?$/gm)];
assert.equal(suwonRows.length, 39, "수원대 2027 수능일반전형1·2 모집단위 39행");
const suwonTotals = suwonRows.reduce((totals, row) => {
  totals[row[4]] += Number(row[5]);
  totals.total += Number(row[5]);
  return totals;
}, { 수능일반전형1: 0, 수능일반전형2: 0, total: 0 });
assert.deepEqual(suwonTotals, { 수능일반전형1: 319, 수능일반전형2: 231, total: 550 });
assert.match(suwonSource, /const fixedAreaRankedWeights = general1/);
assert.match(suwonSource, /rankedAreaWeights: general1 \? undefined : \[45, 35, 20\]/);
assert.match(suwonSource, /SUWON_ENGLISH = \{ 1: 100, 2: 97, 3: 94, 4: 91, 5: 88, 6: 81, 7: 71, 8: 56, 9: 41 \}/);
assert.match(suwonSource, /SUWON_HISTORY = \{ 1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 2, 7: 2, 8: 2, 9: 2 \}/);
assert.match(suwonSource, /schoolViolencePenaltyRequired: true/);
assert.match(suwonSource, /calculationVerified: false/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]suwonAdmissions2027/);

const euljiSource = readFileSync(new URL("../lib/regular/data2027-eulji.ts", import.meta.url), "utf8");
const euljiRows = [...euljiSource.matchAll(/^  \["([^"]+)","([^"]+)","([^"]+)","([가나다])","(일반전형Ⅰ|일반전형Ⅱ)",(\d+),"([^"]+)"\],?$/gm)];
assert.equal(euljiRows.length, 27, "을지대 2027 경기 성남·의정부 일반전형 모집단위 27행");
assert.match(euljiSource, /const EULJI_SOURCE = "https:\/\/admission[0,30.71]eulji[0,30.71]ac[0,30.71]kr\/"?/);
const euljiTotals = euljiRows.reduce((totals, row) => {
  totals[row[5]] += Number(row[6]);
  totals[row[4]] += Number(row[6]);
  totals.total += Number(row[6]);
  return totals;
}, { 일반전형Ⅰ: 0, 일반전형Ⅱ: 0, 가: 0, 나: 0, 다: 0, total: 0 });
assert.deepEqual(euljiTotals, { 일반전형Ⅰ: 147, 일반전형Ⅱ: 173, 가: 103, 나: 192, 다: 25, total: 320 });
assert.match(euljiSource, /fixedAreas: \[\{ area: "math" as const, weight: 40 \}, \{ area: "english" as const, weight: 30 \}\]/);
assert.match(euljiSource, /rankedAreaWeights: general1 \? undefined : \[50, 50\]/);
assert.match(euljiSource, /EULJI_ENGLISH = \{ 1: 100, 2: 95, 3: 90, 4: 80, 5: 70, 6: 60, 7: 50, 8: 30, 9: 10 \}/);
assert.match(euljiSource, /EULJI_HISTORY = \{ 1: 5, 2: 5, 3: 5, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 0 \}/);
assert.match(euljiSource, /studentRecordWeight: general1 \? 10 : 0/);
assert.match(euljiSource, /schoolViolencePenaltyRequired: true/);
assert.match(euljiSource, /calculationVerified: false/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]euljiAdmissions2027/);

const cauSource = readFileSync(new URL("../lib/regular/data2027-cau.ts", import.meta.url), "utf8");
assert.match(cauSource, /inquiryTypeBonusRequired: weightType === "humanities" \|\| natural/);
assert.match(cauSource, /"사탐":0[0,30.71]05, "과탐":0/);
assert.match(cauSource, /"사탐":0, "과탐":0[0,30.71]05/);
assert.match(cauSource, /inquiryConversionPending: false/);
assert.match(cauSource, /inquiryConversionSourceUrl: "https:\/\/admission[0,30.71]cau[0,30.71]ac[0,30.71]kr\/submenu[0,30.71]do\?menuurl=veJEDRas9jPuZlc1XLA3Yg%3D%3D"/);
assert.match(cauSource, /2026-12-21 중앙대 입학처 공식 탐구영역 통합 변환표준점수 PDF p\.1/);
assert.match(cauSource, /cauTotals[0,30.71]서울 !== 1444/);
const cauRows = [...cauSource.matchAll(/^\s*\["([^"]+)","(서울|다빈치)","([가나다])",(\d+),"([^"]+)","([^"]+)","([^"]+)"\],?$/gm)];
assert.equal(cauRows.length, 57, "중앙대 2027 수능 일반 모집단위 57개");
assert.equal(cauRows.filter(row=>row[2] === "서울").length, 44, "중앙대 서울캠퍼스 44개 모집단위");
assert.equal(cauRows.filter(row=>row[2] === "다빈치").length, 13, "중앙대 다빈치캠퍼스 기존 데이터 13개");
assert.match(cauSource,/CAU_SOURCE = "https:\/\/admission[0,30.71]cau[0,30.71]ac[0,30.71]kr\/file\/pdfDown[0,30.71]pdf\?ofn=cau2027[0,30.71]pdf&sfn=20260901055935966_c1b3b13829d64e208b27824d73e5eee2[0,30.71]pdf"/);
assert.match(cauSource,/verifiedAt: campus === "서울" \? "2026-12-21" : "2026-12-01"/);
const cauTotals = cauRows.reduce((totals,row)=>{totals[row[3]]+=Number(row[4]);totals[row[2]]+=Number(row[4]);totals.total+=Number(row[4]);return totals;},{가:0,나:0,다:0,서울:0,다빈치:0,total:0});
assert.deepEqual(cauTotals,{가:601,나:670,다:447,서울:1444,다빈치:274,total:1718});
assert.match(cauSource,/CAU_ENGLISH = \{ 1:100, 2:98, 3:95, 4:92, 5:86, 6:75, 7:64, 8:58, 9:50 \}/);
assert.match(cauSource,/CAU_HISTORY_HUMANITIES_NATURAL = \{ 1:10, 2:10, 3:10, 4:10, 5:9[0,30.71]6, 6:9[0,30.71]2, 7:8[0,30.71]8, 8:8[0,30.71]4, 9:8 \}/);
assert.match(cauSource,/CAU_HISTORY_ARTS = \{ 1:10, 2:10, 3:10, 4:10, 5:10, 6:9[0,30.71]6, 7:9[0,30.71]2, 8:8[0,30.71]8, 9:8[0,30.71]4 \}/);
assert.match(cauSource,/inquiryConversionRequired: true/);
assert.match(cauSource,/inquiryConversionPending: false/);
assert.match(cauSource,/subjectScoreMultiplier: 5/);
assert.match(cauSource,/finalScoreMultiplier: sportsDocument \? 0[0,30.71]8 : 0[0,30.71]9/);
assert.match(cauSource,/studentRecordWeight: sportsDocument \? 20 : 10/);
assert.match(cauSource,/schoolViolencePenaltyRequired: true/);
assert.match(cauSource,/schoolViolencePenaltyByLevel: \{ 1:10, 2:10, 3:10, 4:50, 5:50, 6:100, 7:100 \}/);
assert.match(cauSource,/schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(cauSource,/schoolViolenceUseMostSevereOnly: true/);
assert.match(cauSource,/복수 조치는 높은 호수 기준 적용/);
assert.match(cauSource,/calculationVerified: campus === "서울"/);
assert.equal(cauRows.filter((row) => row[2] === "서울").length, 44);
assert.equal(cauRows.filter((row) => row[2] === "다빈치").length, 13);
assert.match(cauSource,/attendanceScoreByAbsenceDays: sportsDocument \? undefined : CAU_ATTENDANCE/);
assert.match(cauSource,/curriculumEvaluationRequired: sportsDocument/);
assert.match(cauSource,/inquiryConversionPending: false/);
const cauModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-cau.ts", import.meta.url)));
const cauMappedRows2027 = cauModule2027.cauAdmissions2027;
assert.equal(cauMappedRows2027.filter((row) => row.region === "서울" && row.calculationVerified === true).length, 44);
assert.equal(cauMappedRows2027.filter((row) => row.region === "경기" && row.calculationVerified === false).length, 13);
const cauMappedHumanities2027 = cauMappedRows2027.find((row) => row.id === "cau-seoul-korean-literature");
assert.ok(cauMappedHumanities2027);
assert.equal(cauMappedHumanities2027.calculationVerified, true, "중앙대 서울 일반전형의 공식 수능·출결 환산식 검증");
const cauPendingScore2027 = calculateRegularAdmission(cauMappedHumanities2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, unexcusedAbsenceDays: 0,
  schoolViolenceStatus: "해당 없음",
});
assert.equal(cauPendingScore2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표")), false, "중앙대 공식 탐구 변환표 미등록 사유 해소");
assert.equal(cauMappedHumanities2027.inquiryConversionTable["100"], 71.06);
assert.equal(cauMappedHumanities2027.inquiryConversionTable["99"], 70.16);
assert.equal(cauMappedRows2027.find((row) => row.id === "cau-seoul-industrial-security").inquiryConversionTable["99"], 70.47);
assert.ok(cauMappedRows2027.filter((row) => row.region === "서울").every((row) => row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "중앙대 서울 공식 탐구 변환표 2종 101개 전수 적용");
const cauMappedBusiness2027 = cauMappedRows2027.find((row) => row.id === "cau-seoul-business");
assert.ok(cauMappedBusiness2027);
const cauFormulaFixture2027 = calculateRegularAdmission({
  ...cauMappedBusiness2027,
  inquiryConversionTable: { "80":65.34, "85":67.24 },
}, {
  ...sampleScore,
  korean:134, math:136, inquiry1Percentile:80, inquiry2Percentile:85,
  englishGrade:2, koreanHistoryGrade:5, unexcusedAbsenceDays:5,
  schoolViolenceStatus:"해당 없음",
});
assert.equal(cauFormulaFixture2027.calculationVerified, true, "중앙대 공식 예시 점수로 수능·출결 환산식 확인");
assert.equal(Number(cauFormulaFixture2027.totalScore.toFixed(3)), 801.023, "중앙대 공식 예시 수능 701.523점 + 출결 99.5점");

const cauViolenceFixture2027 = (levels) => calculateRegularAdmission({
  ...cauMappedBusiness2027,
  inquiryConversionTable: { "80":65.34, "85":67.24 },
}, {
  ...sampleScore,
  korean:134, math:136, inquiry1Percentile:80, inquiry2Percentile:85,
  englishGrade:2, koreanHistoryGrade:5, unexcusedAbsenceDays:5,
  schoolViolenceStatus: levels.length ? "조치 있음" : "해당 없음",
  schoolViolenceActionLevels: levels,
});
const cauViolenceBase2027 = cauViolenceFixture2027([]);
assert.equal(Number((cauViolenceBase2027.totalScore-cauViolenceFixture2027([1]).totalScore).toFixed(3)),10,"중앙대 학교폭력 1~3호 10점 감점");
assert.equal(Number((cauViolenceBase2027.totalScore-cauViolenceFixture2027([5]).totalScore).toFixed(3)),50,"중앙대 학교폭력 4~5호 50점 감점");
assert.equal(Number((cauViolenceBase2027.totalScore-cauViolenceFixture2027([7]).totalScore).toFixed(3)),100,"중앙대 학교폭력 6~7호 100점 감점");
assert.equal(Number((cauViolenceBase2027.totalScore-cauViolenceFixture2027([3,6]).totalScore).toFixed(3)),100,"중앙대 복수 조치는 누적하지 않고 가장 높은 호수만 적용");
assert.equal(cauViolenceFixture2027([8]).disqualified,true,"중앙대 학교폭력 8~9호 부적격");

const cauMappedSports2027 = cauMappedRows2027.find((row) => row.id === "cau-seoul-physical-education");
assert.ok(cauMappedSports2027);
assert.equal(cauMappedSports2027.calculationVerified, true);
const cauSportsPending2027 = calculateRegularAdmission(cauMappedSports2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "해당 없음",
});
assert.equal(cauSportsPending2027.calculationVerified, false, "중앙대 체육교육과 서류평가 점수 입력 전 최종 계산 보류");
assert.ok(cauSportsPending2027.missingRules.some((rule) => rule.includes("대학별 교과평가 점수 미입력")));
assert.equal(cauMappedHumanities2027.inquiryTypeBonusRate["사탐"], 0.05, "중앙대 인문대·사범대 사회탐구 과목별 5% 가산 규칙");
const cauMappedNaturalBonus2027 = cauMappedRows2027.find((row) => row.id === "cau-seoul-physics");
assert.ok(cauMappedNaturalBonus2027);
assert.equal(cauMappedNaturalBonus2027.inquiryTypeBonusRate["과탐"], 0.05, "중앙대 자연계열 과학탐구 과목별 5% 가산 규칙");

// 중앙대: 공식 일반·계약정원 표를 실제 계산 경로에 연결해 과목별 변환·가산을 확인한다.
const cauGeneralTableAudit2027 = cauMappedHumanities2027.inquiryConversionTable;
const cauContractRowAudit2027 = cauMappedRows2027.find((row)=>row.id==="cau-seoul-industrial-security");
assert.ok(cauContractRowAudit2027);
for (const [label, table, top, next] of [
  ["일반",cauGeneralTableAudit2027,71.06,70.16],
  ["계약정원",cauContractRowAudit2027.inquiryConversionTable,71.06,70.47],
]) {
  assert.equal(Object.keys(table ?? {}).length,101,`중앙대 ${label} 탐구표 백분위 0~100 101개`);
  assert.equal(table?.["100"],top,`중앙대 ${label} 백분위 100`);
  assert.equal(table?.["99"],next,`중앙대 ${label} 백분위 99`);
  const values=Array.from({length:101},(_,index)=>table?.[String(100-index)]);
  assert.ok(values.every((value,index)=>typeof value==="number" && Number.isFinite(value) && (index===0 || value<=values[index-1])),
    `중앙대 ${label} 변환표 유효성·단조감소`);
}
const cauOfficialTableRunAudit2027 = calculateRegularAdmission(cauMappedHumanities2027, {
  ...sampleScore, korean:134, math:136, inquiry1Percentile:80, inquiry2Percentile:85,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐",
  englishGrade:2, koreanHistoryGrade:5, unexcusedAbsenceDays:5,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(cauOfficialTableRunAudit2027.appliedComponents.includes("탐구 변환표준점수표"),
  "중앙대 공식 101개 탐구표가 실제 환산에 적용됨");
assert.ok(cauOfficialTableRunAudit2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"),
  "중앙대 공식 사회탐구 과목별 5% 가산이 실제 적용됨");
assert.equal(cauOfficialTableRunAudit2027.calculationVerified,true);
const cauOfficialContractRunAudit2027 = calculateRegularAdmission(cauContractRowAudit2027, {
  ...sampleScore, inquiry1Percentile:80, inquiry2Percentile:85,
  inquiry1Type:"과탐", inquiry2Type:"과탐", inquiryType:"과탐",
  englishGrade:2, koreanHistoryGrade:5, unexcusedAbsenceDays:0,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(cauOfficialContractRunAudit2027.appliedComponents.includes("탐구 변환표준점수표"),
  "중앙대 산업보안 계약정원 전용 탐구표 실제 적용");
assert.equal(cauOfficialContractRunAudit2027.calculationVerified,true);
assert.ok(engineSource.indexOf("let inquiry1 = inquiryValue") < engineSource.indexOf("if (admission.inquiryTypeBonusRequired)"), "탐구 가산은 대학별 변환점수 산출 이후 적용");
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"),/[0,30.71][0,30.71][0,30.71]cauAdmissions2027/);

const skhuSource = readFileSync(new URL("../lib/regular/data2027-skhu.ts", import.meta.url), "utf8");
const skhuRowsMatch = skhuSource.match(/const SKHU_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(skhuRowsMatch, "Success University rows must remain auditable");
const skhuRows = [...skhuRowsMatch[1].matchAll(/group:"([가나다])", count:(\d+)/g)];
assert.equal(skhuRows.length, 7);
assert.deepEqual(skhuRows.reduce((totals, match) => {
  totals[match[1]] += Number(match[2]);
  totals.total += Number(match[2]);
  return totals;
}, { 가:0, 나:0, 다:0, total:0 }), { 가:19, 나:25, 다:31, total:75 });
assert.match(skhuSource, /SKHU_ENGLISH = \{ 1:100, 2:97, 3:93, 4:86, 5:77, 6:66, 7:53, 8:38, 9:21 \}/);
assert.match(skhuSource, /SKHU_HISTORY = \{ 1:5, 2:5, 3:5, 4:4[0,30.71]5, 5:4, 6:3[0,30.71]5, 7:3, 8:2[0,30.71]5, 9:2 \}/);
assert.match(skhuSource, /schoolViolencePenaltyByLevel: \{ 1:0, 2:0, 3:0, 4:5, 5:5, 6:7[0,30.71]5, 7:7[0,30.71]5, 8:10, 9:10 \}/);
assert.match(skhuSource, /schoolViolenceUseMostSevereOnly: true/);
assert.match(skhuSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(skhuSource, /calculationVerified: true/);
assert.doesNotMatch(skhuSource, /학교폭력 조치사항 반영 및 지원자별 감점 적용 전 최종 판정 보류/);
assert.match(skhuSource, /지원자별 최종 판정에는 학교폭력 해당 여부 입력 필요/);
assert.equal((skhuSource.match(/verifiedAt: "2026-12-08"/g) ?? []).length, 1, "성공회대 2027 정시 공식 재검증일");

const skhuBestSubjectBase = {
  ...normFixture,
  scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  koreanWeight:16.7,
  mathWeight:16.7,
  englishWeight:0,
  inquiryWeight:0,
  subjectMaximumScores:{korean:100,math:100,inquiry:100},
  finalScoreMultiplier:500,
  finalScoreCap:500,
  languageMathBestSubjectOnly:true,
  mathScoreBonusRate:0,
  koreanHistoryRequired:false,
  schoolViolencePenaltyRequired:false,
};
const skhuBestSubjectScore = {...sampleScore,koreanPercentile:80,mathPercentile:90};
const skhuBestSubjectWithoutBonus = calculateRegularAdmission(skhuBestSubjectBase,skhuBestSubjectScore);
const skhuBestSubjectWithBonus = calculateRegularAdmission({...skhuBestSubjectBase,mathScoreBonusRate:0.10},skhuBestSubjectScore);
assert.ok(Math.abs((skhuBestSubjectWithBonus.totalScore-skhuBestSubjectWithoutBonus.totalScore)-15.03)<1e-9,
  "성공회대 자연계열 수학 백분위 10% 가산이 국어·수학 고득점 1개 영역 선택에 반영");
const skhuBestSubjectCapped = calculateRegularAdmission({...skhuBestSubjectBase,mathScoreBonusRate:0.10},
  {...skhuBestSubjectScore,koreanPercentile:90,mathPercentile:100});
assert.ok(skhuBestSubjectCapped.totalScore <= 500,
  "성공회대 수학 10% 가산은 백분위 100 및 500점 만점 상한을 초과하지 않음");

const skhuViolenceAdmission = { ...normFixture, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:0,2:0,3:0,4:5,5:5,6:7.5,7:7.5,8:10,9:10}, schoolViolenceUseMostSevereOnly:true, schoolViolenceMultipleActionHandlingRequired:true };
const skhuViolenceBase = calculateRegularAdmission({...skhuViolenceAdmission,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [levels, penalty] of [[[1,4],5],[[4,7],7.5],[[5,8],10],[[3,9],10]]) {
  const result = calculateRegularAdmission(skhuViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:levels});
  assert.equal(skhuViolenceBase.totalScore-result.totalScore,penalty,"성공회대 복수 학교폭력 조치는 가장 높은 호수 1건만 반영");
}


const hongikSource = readFileSync(new URL("../lib/regular/data2027-hongik.ts", import.meta.url), "utf8");
const hongikRows = [...hongikSource.matchAll(/\["([^"]+)","([^"]+)","([가나다])",(\d+),"([^"]+)"\]/g)];
assert.equal(hongikRows.length, 34, "홍익대 서울 수능우수자 모집단위 34개");
const hongikTotals = hongikRows.reduce((totals, row) => {
  totals[row[3]] += Number(row[4]);
  totals.total += Number(row[4]);
  return totals;
}, { 가:0, 나:0, 다:0, total:0 });
assert.deepEqual(hongikTotals, { 가:0, 나:80, 다:770, total:850 });
assert.match(hongikSource, /HONGIK_SOURCE = "https:\/\/www[0,30.71]hongik[0,30.71]ac[0,30.71]kr\/kr\/admission\/recruitment-regular[0,30.71]do\?articleNo=155914&attachNo=94256&mode=download"/);
assert.equal((hongikSource.match(/verifiedAt: "2026-12-17"/g) ?? []).length, 1, "홍익대 공통 매핑 공식 원문 재대조일");
assert.match(hongikSource, /schoolViolencePenaltyRateByLevel: \{ 1:0[0,30.71]01, 2:0[0,30.71]02, 3:0[0,30.71]03, 4:1 \}/);
assert.match(hongikSource, /schoolViolenceDisqualificationLevels: \[5,6,7,8,9\]/);
assert.match(hongikSource, /4호 100%\(0점 부여\), 5~9호 부적합/);
assert.match(hongikSource, /HONGIK_ENGLISH = \{ 1:100, 2:95, 3:88, 4:79, 5:68, 6:55, 7:40, 8:23, 9:4 \}/);
assert.match(hongikSource, /HONGIK_HISTORY = \{ 1:10, 2:10, 3:10, 4:9[0,30.71]9, 5:9[0,30.71]8, 6:9[0,30.71]7, 7:9[0,30.71]6, 8:9[0,30.71]5, 9:9[0,30.71]4 \}/);
assert.match(hongikSource, /topAreaWeights: art \? \{ areas:\["korean","math","inquiry"\], count:2, weight:40 \}/);
assert.match(hongikSource, /calculationMode: art \? "normalized-standard-sum" : "weighted-sum-with-additive-bonuses"/);
assert.match(hongikSource, /mathChoiceBonusRate: natural \? \{ "미적분":0[0,30.71]03, "기하":0[0,30.71]03, "확률과통계":0 \}/);
assert.match(hongikSource, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0[0,30.71]03, "직탐":0 \}/);
assert.match(hongikSource, /미적분·기하 수학 표준점수 3%, 과학탐구 과목별 표준점수 3% 가산/);
assert.match(hongikSource, /schoolViolencePenaltyRequired: true/);
assert.match(hongikSource, /calculationVerified: true/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]hongikSeoulAdmissions2027/);

const repositoryRegistrationSource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
const registeredDataFiles = [...new Set(
  [...repositoryRegistrationSource.matchAll(/from "[0,30.71]\/(data2027[^"]*)"/g)]
    .map((match) => `../lib/regular/${match[1]}.ts`)
    .filter((path) => !path.endsWith("types.ts") && !path.endsWith("data2027-khu-special.ts")),
)];
assert.deepEqual(
  [...registeredDataFiles].sort(),
  [...admissionDataFiles].sort(),
  "every repository data source must be covered by the cross-file ID audit",
);
// Every exported 2027 admission dataset array must be imported and spread into
// the active repository. This prevents source-only datasets from silently
// disappearing from recommendation results.
for (const path of admissionDataFiles) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const datasetExports = [...source.matchAll(/export\s+const\s+(\w*Admissions2027\w*)\b/g)].map((match) => match[1]);
  for (const datasetName of datasetExports) {
    const sourceFile = path.split("/").pop().replace(/[0,30.71]ts$/, "");
    const matchingImport = [...repositoryRegistrationSource.matchAll(
      /import\s*\{([^}]*)\}\s*from\s*["'][0,30.71]\/([^"']+)["']/g,
    )].some((match) =>
      match[2] === sourceFile &&
      match[1].split(",").some((name) => name.trim() === datasetName),
    );
    assert.ok(
      matchingImport,
      `${datasetName} must be imported into the active repository`,
    );
    assert.ok(
      repositoryRegistrationSource.includes(`...${datasetName}`),
      `${datasetName} must be spread into ALL_REGULAR_ADMISSIONS_2027`,
    );
  }
}
const ids = admissionDataFiles.filter((path) => !path.endsWith("data2027-gachon.ts")).flatMap((path) => {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  // Dankook builds IDs from keys in its multiline ROWS table.
  if (path.endsWith("data2027-dankook.ts")) {
    const rowsText = source.slice(source.indexOf("const ROWS = ["), source.indexOf("] as const;"));
    return [...rowsText.matchAll(/^[ \t]*\[[ \t]*\r?\n[ \t]*"([^"]+)",/gm)].map((match) => `dankook-jukjeon-${match[1]}`);
  }
  // SNU/Yonsei/Korea use local row keys inside mapping tables; audit their final
  // globally-prefixed admission IDs instead of those intentionally repeated keys.
  const generatedIds = [...source.matchAll(/\bid:\s*`([^`]*\$\{[^}]+\}[^`]*)`/g)].map((match) => match[1]);
  if (generatedIds.length > 0) return generatedIds;
  return [...source.matchAll(/\bid:\s*"([^"]+)"/g)].map((match) => match[1]);
});
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert.deepEqual([...new Set(duplicates)], [], "2027 admission IDs must be unique across source files");

// Audit API must expose group totals and non-exclusive practical/interview recruitment totals.
const regularAuditRoute = readFileSync(new URL("../app/api/regular-audit/route.ts", import.meta.url), "utf8");
assert.match(regularAuditRoute, /recruitmentTotalsByGroup/);
assert.match(regularAuditRoute, /recruitmentTotalsByRegion/);
assert.match(regularAuditRoute, /sourceCoverage/);
assert.match(regularAuditRoute, /formulaCoverage/);
assert.match(regularAuditRoute, /pendingMaximumScores: rows[0,30.71]filter/);
assert.match(regularAuditRoute, /missingInquiryConversion: rows[0,30.71]filter/);
assert.match(regularAuditRoute, /missingRecruitmentCount/);
assert.match(regularAuditRoute, /recruitmentByEvaluation/);
assert.match(regularAuditRoute, /practical: admissions[0,30.71]filter\(\(item\) => item[0,30.71]practicalEvaluationRequired === true\)/);
assert.match(regularAuditRoute, /interview: admissions[0,30.71]filter\(\(item\) => item[0,30.71]interviewEvaluationRequired === true\)/);
assert.match(regularAuditRoute, /additionalEligibility: admissions[0,30.71]filter\(\(item\) => item[0,30.71]additionalEligibilityRequired === true\)/);

console.log("Regular scoring smoke tests passed: Seoul admissions coverage including SNU, Yonsei, Korea, Sogang, Soongsil, Hanyang, UOS, SKKU, Kwangwoon, Sangmyung, Sungshin, Dongduk, Myongji, Hansung, Duksung, SNUE, Seokyeong, Samyook and HUFS, with mapped rows, group totals, weights, bonuses and pending-conversion guards.");

const hansungTopTwo = calculateRegularAdmission({
  ...normFixture,
  scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100}, inquirySubjects:1, inquiryAggregation:"best",
  koreanWeight:40, mathWeight:40, englishWeight:20, inquiryWeight:40,
  topAreaWeights:{areas:["korean","math","inquiry"],count:2,weight:40},
  englishGradeTable:{1:100,2:97,3:94,4:80,5:70,6:55,7:40,8:25,9:10},
  koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:8,6:6,7:4,8:2,9:0},
}, {...sampleScore,koreanPercentile:90,mathPercentile:80,inquiry1Percentile:70,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:5});
assert.equal(hansungTopTwo.calculationVerified,true);
assert.ok(Math.abs(hansungTopTwo.baseScore-(0.9*0.4+0.8*0.4+0.97*0.2)*1000)<0.000001);
assert.ok(hansungTopTwo.appliedComponents.includes("지정 영역 상위 2개 자동 선택 반영"));
assert.equal(hansungTopTwo.bonus, 8);

const hansungPainting = calculateRegularAdmission({
  ...normFixture, scoreMetric:"백분위",
  subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100}, inquirySubjects:1, inquiryAggregation:"best",
  koreanWeight:40, mathWeight:40, englishWeight:40, inquiryWeight:20,
  topAreaWeights:{areas:["korean","math"],count:1,weight:40},
  finalScoreMultiplier:300, englishGradeTable:{1:100,2:97,3:94,4:80,5:70,6:55,7:40,8:25,9:10},
  koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:8,6:6,7:4,8:2,9:0},
  schoolViolencePenaltyRequired:true, practicalEvaluationRequired:true,
}, {...sampleScore,koreanPercentile:90,mathPercentile:80,inquiry1Percentile:70,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:5});
assert.ok(Math.abs(hansungPainting.baseScore-(0.9*0.4+0.97*0.4+0.7*0.2)*300)<0.000001);
assert.equal(hansungPainting.bonus,8);
assert.equal(hansungPainting.calculationVerified,false);
assert.ok(hansungPainting.missingRules.some(rule=>rule.includes("실기")));

const hansungRepository=readFileSync(new URL("../lib/regular/repository.ts",import.meta.url),"utf8");
assert.match(hansungRepository, /import \{ hansungAdmissions2027 \} from "[0,30.71]\/data2027-extra-seoul"/);
assert.match(hansungRepository, /[0,30.71][0,30.71][0,30.71]hansungAdmissions2027/);
const hansungData=readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts",import.meta.url),"utf8");
const hansungRawRows=[...hansungData.matchAll(/key":"([^"]+)"[^}]*"group":"([가나다])"[^}]*"recruitmentCount":(\d+)/g)];
assert.equal(hansungRawRows.length,18);
assert.match(hansungData, /schoolViolencePenaltyRequired: true/);
assert.match(hansungData, /schoolViolencePenaltyByLevel: \{ 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 \}/);
assert.match(hansungData, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(hansungData, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hansungData, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(hansungData, /복수 입력 시 판정 보류/);
assert.match(hansungData, /calculationVerified: true/);
const hansungTotals=hansungRawRows.reduce((totals,row)=>{totals[row[2]]+=Number(row[3]);return totals;},{가:0,나:0,다:0});
assert.deepEqual(hansungTotals,{가:247,나:75,다:185});
const hansungPracticalRows=[...hansungData.matchAll(/"field":"practical"/g)];
assert.equal(hansungPracticalRows.length,2);
assert.match(hansungData, /finalScoreMultiplier:300/);
assert.match(hansungData, /practicalEvaluationRequired:true/);
assert.match(hansungData, /const HANSUNG_HISTORY = \{ 1:10, 2:10, 3:10, 4:10, 5:8, 6:6, 7:4, 8:2, 9:0 \}/);


// 서울여대 2027: 상위 3개 영역(영어 포함) 및 20% 수학 가산·누락 입력 방어



const interviewGuard = calculateRegularAdmission({
  ...normFixture,
  interviewEvaluationRequired: true,
  interviewEvaluationNote: "면접평가 점수 입력 필요",
}, sampleScore);
assert.equal(interviewGuard.calculationVerified, false);assert.ok(interviewGuard.missingRules.includes("면접평가 점수 입력 필요"));

const swuTopThree = calculateRegularAdmission({
  ...normFixture, scoreMetric:"백분위", subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100}, inquirySubjects:1, inquiryAggregation:"best",
  koreanWeight:40, mathWeight:40, englishWeight:20, inquiryWeight:0,
  rankedAreaWeights:[40,40,20], finalScoreMultiplier:60,
  englishGradeTable:{1:100,2:97,3:93,4:85,5:70,6:50,7:35,8:20,9:0},
  koreanHistoryGradePoints:{1:5,2:5,3:5,4:5,5:4.95,6:4.8,7:4.5,8:4,9:0},
  schoolViolencePenaltyRequired:true, practicalEvaluationRequired:true,
}, {...sampleScore,koreanPercentile:90,mathPercentile:80,inquiry1Percentile:70,inquiry2Percentile:undefined,englishGrade:2,koreanHistoryGrade:5});
assert.ok(Math.abs(swuTopThree.baseScore-(0.9*0.4+0.97*0.4+0.8*0.2)*60)<0.000001);
assert.equal(swuTopThree.calculationVerified,false);
assert.ok(swuTopThree.missingRules.some(rule=>rule.includes("실기평가")));
assert.ok(swuTopThree.missingRules.some(rule=>rule.includes("학교폭력")));
const swuData=readFileSync(new URL("../lib/regular/data2027-seoulwomen.ts",import.meta.url),"utf8");
assert.ok(swuData.includes('const SOURCE="https://admission.swu.ac.kr/bbs/pdf_view.php?bo_table=flashpaper&no=0&sca=%EC%A0%95%EC%8B%9C&wr_id=27980"'),"서울여대 공식 2027 정시 모집요강 원문 링크 유지");
assert.ok(swuData.includes('verifiedAt:"2026-12-15"'),"서울여대 공식 원문 재대조일 갱신");
const swuRows=[...swuData.matchAll(/\["([^"]+)","([^"]+)","([^"]+)","([가나다])",(\d+),"([^"]+)"\]/g)];
assert.equal(swuRows.length,44);
const swuActiveRows=swuRows.filter((row)=>Number(row[5])>0);
assert.equal(swuActiveRows.length,41,"서울여대 정원내 일반학생전형 실모집단위 41개");
assert.equal(new Set(swuRows.map((row)=>row[1])).size,44,"서울여대 전형별 모집단위 ID 중복 금지");
assert.equal(swuRows.filter((row)=>Number(row[5])===0 && row[6]==="conditional").length,3,"서울여대 정원외 자율모집 후보 3개는 현재 0명으로 구분");
assert.equal(swuActiveRows.filter((row)=>row[6]==="top3").length,5,"서울여대 실기계열 상위 3개 영역 반영 모집단위 5개");
assert.equal(swuActiveRows.filter((row)=>row[6]==="std").length,35,"서울여대 수능 100% 일반 모집단위 35개");
assert.equal(swuActiveRows.filter((row)=>row[6]==="math").length,1,"서울여대 수학과 별도 수학 선택과목 가산 모집단위 1개");
assert.ok(swuData.includes('["da-advanced-design","첨단미디어디자인전공","디자인","다",10,"std"]'),"첨단미디어디자인전공은 예체능 상위 3개 영역이 아닌 일반 4개 영역 반영");
const swuTotals=swuRows.reduce((a,r)=>(a[r[4]]+=Number(r[5]),a),{가:0,나:0,다:0});
assert.deepEqual(swuTotals,{가:277,나:190,다:261});
assert.ok(swuData.includes("finalScoreMultiplier:top3?60:400"));
assert.ok(swuData.includes("inquiryWeight:0"), "상위 3개 반영 전형은 탐구 가중치를 별도로 중복 반영하지 않아야 함");
assert.ok(swuData.includes('mathChoiceBonusRate:{미적분:0.2,기하:0.2'));

assert.ok(swuData.includes("schoolViolencePenaltyByLevel:{1:0,2:10,3:10,4:20,5:20,6:20}"));
assert.ok(swuData.includes("schoolViolenceDisqualificationLevels:[7,8,9]"));
assert.ok(swuData.includes("schoolViolenceMultipleActionHandlingRequired:true"));
const swuModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-seoulwomen.ts", import.meta.url)));
const swuAdmissions = swuModule.seoulwomenAdmissions2027;
const swuStandardRow = swuAdmissions.find((row) => row.id === "swu-seoul-ga-social-welfare");
const swuMathRow = swuAdmissions.find((row) => row.id === "swu-seoul-da-math");
assert.ok(swuStandardRow && swuMathRow);
assert.equal(swuStandardRow.calculationVerified, true, "서울여대 일반 수능전형 계산식 검증");
assert.equal(swuMathRow.calculationVerified, true, "서울여대 수학과 수학 가산 계산식 검증");

const swuTop3Row = swuAdmissions.find((row) => row.id === "swu-seoul-ga-industrial-design");
assert.ok(swuTop3Row);
assert.equal(Array.from(swuTop3Row.rankedAreaWeights ?? []).join(","), "40,40,20");
assert.equal(swuTop3Row.finalScoreMultiplier, 60);
assert.equal(swuTop3Row.practicalEvaluationRequired, true);
assert.equal(swuTop3Row.calculationVerified, true, "서울여대 실기계열도 수능 영역 환산식은 검증 완료");
const swuTop3Score = calculateRegularAdmission(swuTop3Row, {
  ...sampleScore, koreanPercentile:90, mathPercentile:80, inquiry1Percentile:70, inquiry2Percentile:undefined, englishGrade:2, koreanHistoryGrade:1, schoolViolenceStatus:"해당 없음",
});
const expectedSwuTop3 = (0.97*0.4 + 0.90*0.4 + 0.80*0.2)*60 + 5;
assert.ok(Math.abs(swuTop3Score.totalScore - expectedSwuTop3) < 0.000001, `서울여대 실기계열 수능 상위 3개 40·40·20 및 한국사 가산: expected=${expectedSwuTop3}, actual=${swuTop3Score.totalScore}, missing=${swuTop3Score.missingRules.join("|")}`);
assert.equal(swuTop3Score.calculationVerified, false, "실기 점수 미입력 시 서울여대 실기계열 최종 계산 보류");
assert.ok(swuTop3Score.missingRules.some((rule) => rule.includes("실기평가")));
const swuStandardScore = {
  ...sampleScore, koreanPercentile:90, mathPercentile:80, inquiry1Percentile:70, inquiry2Percentile:undefined,
  englishGrade:2, koreanHistoryGrade:5, schoolViolenceStatus:"해당 없음",
};
const swuStandardResult = calculateRegularAdmission({
  ...swuStandardRow, schoolViolencePenaltyRequired:false,
}, swuStandardScore);
const expectedSwuStandard = (0.97*0.35 + 0.90*0.30 + 0.80*0.20 + 0.70*0.15)*400 + 4.8;
assert.ok(Math.abs(swuStandardResult.totalScore - expectedSwuStandard) < 0.000001, `서울여대 4개 영역 성적순 가중치 공식: expected=${expectedSwuStandard}, actual=${swuStandardResult.totalScore}, base=${swuStandardResult.baseScore}, missing=${swuStandardResult.missingRules.join("|")}`);
const swuMathResult = calculateRegularAdmission({
  ...swuMathRow, schoolViolencePenaltyRequired:false,
}, { ...swuStandardScore, mathType:"미적분" });
const expectedSwuMath = (0.97*0.35 + 0.96*0.30 + 0.90*0.20 + 0.70*0.15)*400 + 4.8;
assert.ok(Math.abs(swuMathResult.totalScore - expectedSwuMath) < 0.000001, "서울여대 수학과 미적분·기하 20% 가산 공식");
assert.ok(swuMathResult.appliedComponents.includes("수학 선택과목 가산율"));
const swuSchoolViolence2 = calculateRegularAdmission(swuStandardRow, {
  ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2],
});
assert.ok(Math.abs(swuSchoolViolence2.totalScore - (expectedSwuStandard - 10)) < 0.000001, "서울여대 학교폭력 2~3호 10점 감점");
const swuSchoolViolence4 = calculateRegularAdmission(swuStandardRow, {
  ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4],
});
assert.ok(Math.abs(swuSchoolViolence4.totalScore - (expectedSwuStandard - 20)) < 0.000001, "서울여대 학교폭력 4~6호 20점 감점");
for (const [level, expectedPenalty] of [[1,0],[2,10],[3,10],[4,20],[5,20],[6,20]]) {
  const levelResult = calculateRegularAdmission(swuStandardRow, {
    ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[level],
  });
  assert.ok(
    Math.abs(levelResult.totalScore - (expectedSwuStandard - expectedPenalty)) < 0.000001,
    `서울여대 학교폭력 ${level}호 단일 조치 감점 ${expectedPenalty}점`,
  );
}
for (const level of [7,8,9]) {
  const levelResult = calculateRegularAdmission(swuStandardRow, {
    ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[level],
  });
  assert.equal(levelResult.disqualified, true, `서울여대 학교폭력 ${level}호 부적격`);
}
const swuSchoolViolenceDisqualified = calculateRegularAdmission(swuStandardRow, {
  ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[7],
});
assert.equal(swuSchoolViolenceDisqualified.disqualified, true, "서울여대 학교폭력 7~9호 부적격");
const swuMultipleViolence = calculateRegularAdmission(swuStandardRow, {
  ...swuStandardScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2,4],
});
assert.ok(swuMultipleViolence.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"));
assert.equal(swuMultipleViolence.calculationVerified, false, "서울여대 복수 학교폭력 조치 처리 기준 미확인 시 판정 보류");


// 서울시립대 2027: 모집인원·계열별 반영식·학교폭력 상한·추가평가 보류 검증
const uosDataSource = readFileSync(new URL("../lib/regular/data2027-uos.ts", import.meta.url), "utf8");
const uosSourceRowsBlock2027 = uosDataSource.match(/const UOS_ROWS = \[([\s\S]*?)\] as const;/)?.[1] ?? "";
const uosSourceRows2027 = [...uosSourceRowsBlock2027.matchAll(/id: "([^"]+)", department: "([^"]+)", majorGroup: "([^"]+)", recruitmentCount: (\d+), kind: "([^"]+)", group: "([가나다])"/g)]
  .map((row) => ({ id: row[1], count: Number(row[4]), kind: row[5], group: row[6] }));
assert.equal(uosSourceRows2027.length, 45, "서울시립대 2027 정시 모집단위 45개");
assert.equal(uosSourceRows2027.reduce((sum, row) => sum + row.count, 0), 785, "서울시립대 정시 모집인원 785명");
assert.deepEqual(uosSourceRows2027.reduce((totals, row) => { totals[row.group] += row.count; return totals; }, { 가:0, 나:0, 다:0 }), { 가:219, 나:566, 다:0 });
assert.deepEqual(uosSourceRows2027.reduce((totals, row) => { totals[row.kind] = (totals[row.kind] ?? 0) + 1; return totals; }, {}), {
  humanities1:6, humanities2:8, natural:24, sports:1, design:2, sculpture:1, music:3,
}, "서울시립대 계열별 모집단위 분류");
assert.match(uosDataSource, /https:\/\/admission\.uos\.ac\.kr\/admissionNew\/noticeBoard\/view\.do\?list_id=OB1/);
assert.match(uosDataSource, /UOS_ENGLISH_I = \{ 1: 100, 2: 97[0,30.71]33333333333333, 3: 90, 4: 80, 5: 63[0,30.71]33333333333333, 6: 50, 7: 30, 8: 10, 9: 0 \}/);
assert.match(uosDataSource, /UOS_ENGLISH_II = \{ 1: 100, 2: 97, 3: 92, 4: 80, 5: 65, 6: 50, 7: 30, 8: 10, 9: 0 \}/);
assert.match(uosDataSource, /UOS_ENGLISH_NATURAL = \{ 1: 100, 2: 97, 3: 90, 4: 80, 5: 65, 6: 50, 7: 30, 8: 10, 9: 0 \}/);
assert.match(uosDataSource, /UOS_ENGLISH_DESIGN = \{ 1: 100, 2: 97[0,30.71]5, 3: 90, 4: 80, 5: 63[0,30.71]33333333333333, 6: 50, 7: 30, 8: 10, 9: 0 \}/);
assert.match(uosDataSource, /UOS_ENGLISH_SPORTS = \{ 1: 100, 2: 96[0,30.71]8, 3: 89[0,30.71]6, 4: 80, 5: 63[0,30.71]2, 6: 49[0,30.71]6, 7: 29[0,30.71]6, 8: 9[0,30.71]6, 9: 0 \}/);
assert.match(uosDataSource, /UOS_HISTORY = \{ 1: 0, 2: 0, 3: 0, 4: 0, 5: -2, 6: -4, 7: -6, 8: -8, 9: -10 \}/);
assert.match(uosDataSource, /schoolViolencePenaltyCap: 30/);
assert.match(uosDataSource, /schoolViolenceMultipleActionHandlingRequired: false/);
assert.match(uosDataSource, /schoolViolenceCommitteeReviewRequired: true/);
assert.match(uosDataSource, /복수 조치사항은 중복 감점하되 최대 30점까지 적용/);
assert.doesNotMatch(uosDataSource, /복수 조치 합산 방식은 요강에 명시되지 않아 수동 확인 처리/);
const uosModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-uos.ts", import.meta.url)));
const uosMappedAdmissions2027 = uosModule.uosAdmissions2027;
assert.equal(uosMappedAdmissions2027.length, 45);
const uosById = (id) => uosMappedAdmissions2027.find((row) => row.id === id);
const uosHumanitiesI = uosById("uos-seoul-가-city-administration");
const uosHumanitiesII = uosById("uos-seoul-나-administration");
const uosNatural = uosById("uos-seoul-가-artificial-intelligence");
const uosSports = uosById("uos-seoul-나-sports-science");
const uosDesign = uosById("uos-seoul-가-visual-design");
const uosSculpture = uosById("uos-seoul-가-sculpture");
const uosMusic = uosById("uos-seoul-나-music-piano");
assert.ok([uosHumanitiesI, uosHumanitiesII, uosNatural, uosSports, uosDesign, uosSculpture, uosMusic].every(Boolean));
assert.deepEqual([uosHumanitiesI.koreanWeight, uosHumanitiesI.mathWeight, uosHumanitiesI.englishWeight, uosHumanitiesI.inquiryWeight], [35,35,15,15]);
assert.deepEqual([uosHumanitiesII.koreanWeight, uosHumanitiesII.mathWeight, uosHumanitiesII.englishWeight, uosHumanitiesII.inquiryWeight], [35,25,20,20]);
assert.deepEqual([uosNatural.koreanWeight, uosNatural.mathWeight, uosNatural.englishWeight, uosNatural.inquiryWeight], [30,40,10,20]);
assert.equal(uosHumanitiesI.inquiryBonusRequiresSameType, "사탐");
assert.equal(uosNatural.inquiryBonusRequiresSameType, "과탐");
assert.equal(uosHumanitiesI.inquiryConversionPending, false, "서울시립대 인문계열 공식 탐구 변환표 반영 완료");
assert.equal(uosNatural.inquiryConversionPending, false, "서울시립대 자연계열 공식 탐구 변환표 반영 완료");
assert.equal(uosDesign.inquiryConversionPending, false, "서울시립대 디자인계열은 탐구 변환표 미적용");
assert.equal(uosSports.finalScoreMultiplier, 500);
assert.equal(uosSports.studentRecordWeight, 20);
assert.equal(uosDesign.finalScoreMultiplier, 400);
assert.equal(uosDesign.additionalEligibilityRequired, true);
assert.equal(uosSculpture.finalScoreMultiplier, 300);
assert.equal(uosSculpture.additionalEligibilityRequired, true);
assert.equal(uosMusic.finalScoreMultiplier, 300);
assert.deepEqual([uosHumanitiesI, uosHumanitiesII, uosNatural, uosSports, uosDesign, uosSculpture, uosMusic].map((row) => row.englishMaximumScore ?? 100), [100,100,100,100,100,100,100], "서울시립대 영어 등급표는 이미 100점 기준으로 정규화되어 이중 축소하지 않음");
assert.deepEqual([uosSports.inquiryWeight, uosSports.inquirySubjects], [0,1]);
assert.deepEqual([uosMusic.inquiryWeight, uosMusic.inquirySubjects], [0,1]);
assert.equal(uosHumanitiesI.calculationMode, "normalized-standard-sum");
assert.deepEqual(JSON.parse(JSON.stringify(uosHumanitiesI.subjectMaximumScores)), { korean: 139, math: 139 });
assert.deepEqual(JSON.parse(JSON.stringify(uosNatural.subjectMaximumScores)), { korean: 139, math: 139 });
assert.deepEqual(JSON.parse(JSON.stringify(uosDesign.subjectMaximumScores)), { korean: 139 });
assert.deepEqual(JSON.parse(JSON.stringify(uosHumanitiesII.englishGradeTable)), {1:100,2:97,3:92,4:80,5:65,6:50,7:30,8:10,9:0});
assert.deepEqual(JSON.parse(JSON.stringify(uosNatural.englishGradeTable)), {1:100,2:97,3:90,4:80,5:65,6:50,7:30,8:10,9:0});
assert.deepEqual(JSON.parse(JSON.stringify(uosSports.englishGradeTable)), {1:100,2:96.8,3:89.6,4:80,5:63.2,6:49.6,7:29.6,8:9.6,9:0});
assert.deepEqual(JSON.parse(JSON.stringify(uosDesign.englishGradeTable)), {1:100,2:97.5,3:90,4:80,5:63.33333333333333,6:50,7:30,8:10,9:0});
assert.deepEqual(JSON.parse(JSON.stringify(uosSculpture.englishGradeTable)), JSON.parse(JSON.stringify(uosDesign.englishGradeTable)));
assert.equal(uosDesign.inquiryAggregation, "mean", "서울시립대 디자인 탐구는 두 백분위 평균을 반영");
assert.equal(uosSculpture.inquiryAggregation, "mean", "서울시립대 조각 탐구는 두 백분위 평균을 반영");
const uosDesignOfficialExample = calculateRegularAdmission(uosDesign, {
  korean:139, englishGrade:2,
  inquiry1:0, inquiry1Percentile:100,
  inquiry2:0, inquiry2Percentile:100,
  koreanHistoryGrade:1,
  schoolViolenceStatus:"해당 없음",
  schoolViolenceActionLevels:[],
  additionalEligibilityStatus:"충족",
});
assert.equal(uosDesignOfficialExample.baseScore, 397, "서울시립대 디자인 공식식: 국어 200 + 영어 117 + 탐구 80 = 397점 (영어 2등급, 탐구 백분위 각 100)");
const uosFinalScorePending = calculateRegularAdmission(uosHumanitiesI, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(uosFinalScorePending.calculationVerified, false, "서울시립대 공식식 검증과 입력자료 미확보에 따른 최종 산출 보류는 분리");

// UOS 2027 natural / AI department: preserve the independently reproducible engine
// result beside the user's official Uway screenshot. The official result is 937.7913103;
// this engine result is intentionally NOT marked verified until the discrepancy is resolved.
const uosAiOfficialComparison2027 = calculateRegularAdmission(uosNatural, {
  ...sampleScore,
  korean: 134, math: 136, mathType: "미적분",
  englishGrade: 2,
  inquiry1: 64, inquiry1Percentile: 96, inquiry1Type: "과탐",
  inquiry2: 67, inquiry2Percentile: 99, inquiry2Type: "과탐",
  inquiryType: "과탐",
  koreanHistoryGrade: 5,
  schoolViolenceStatus: "해당 없음",
  schoolViolenceActionLevels: [],
});
assert.ok(Math.abs(uosAiOfficialComparison2027.totalScore - 974.3987653747969) < 0.000001,
  `서울시립대 인공지능학과 동일 입력 엔진 재현값 기록(공식 Uway 937.7913103과 차이 조사 중): ${uosAiOfficialComparison2027.totalScore}`);
assert.equal(uosAiOfficialComparison2027.calculationVerified, false,
  "서울시립대 공식 Uway 결과와 불일치하므로 검증 완료 처리 금지");
assert.ok(Math.abs(uosAiOfficialComparison2027.totalScore - 937.7913103) > 1,
  "서울시립대 공식 Uway 기준값과 불일치가 해소되기 전까지 경고 유지");
assert.ok(Math.abs(uosAiOfficialComparison2027.baseScore - 976.3987653747969) < 0.000001,
  `서울시립대 인공지능학과 가산·감점 전 구성 점수 분리 검증: ${uosAiOfficialComparison2027.baseScore}`);
assert.equal(uosAiOfficialComparison2027.bonus, -2,
  "서울시립대 한국사 5등급 감점 -2점은 최종 총점에서 별도 반영");
assert.ok(uosAiOfficialComparison2027.appliedComponents.includes("탐구 과목별 변환표준점수 최고점 정규화"),
  "서울시립대 탐구 과목별 최고점 정규화가 실제 계산 경로에 적용됨");
assert.ok(uosAiOfficialComparison2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"),
  "서울시립대 과탐 2과목 3% 가산이 실제 계산 경로에 적용됨");
assert.ok(!uosFinalScorePending.missingRules.some((rule) => rule.includes("당해 연도 국어 표준점수 최고점 미확보")));
assert.ok(!uosFinalScorePending.missingRules.some((rule) => rule.includes("당해 연도 수학 표준점수 최고점 미확보")));
assert.ok(!uosFinalScorePending.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")));
assert.equal(Object.keys(uosHumanitiesI.inquiryConversionTablesByType["사탐"]).length, 101, "서울시립대 사탐 변환표 백분위 0~100 전체 등록");
assert.equal(Object.keys(uosNatural.inquiryConversionTablesByType["과탐"]).length, 101, "서울시립대 과탐 변환표 백분위 0~100 전체 등록");
assert.deepEqual([uosHumanitiesI.inquiryConversionTablesByType["사탐"]["100"], uosHumanitiesI.inquiryConversionTablesByType["사탐"]["50"], uosHumanitiesI.inquiryConversionTablesByType["사탐"]["0"]], [68.78,49.67,0]);
assert.deepEqual([uosNatural.inquiryConversionTablesByType["과탐"]["100"], uosNatural.inquiryConversionTablesByType["과탐"]["50"], uosNatural.inquiryConversionTablesByType["과탐"]["0"]], [69.75,48.59,0]);
assert.deepEqual([uosHumanitiesI.inquiryConversionMaximaByType["사탐"], uosNatural.inquiryConversionMaximaByType["과탐"]], [68.78,69.75]);
const uosConvertedCalculation = calculateRegularAdmission(uosHumanitiesI, { ...sampleScore, inquiry1Type:"사탐", inquiry2Type:"사탐", schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[] });
assert.ok(uosConvertedCalculation.appliedComponents.includes("탐구 과목별 변환표준점수 최고점 정규화"), "서울시립대 과목별 최고점 기준 탐구 정규화 적용");
assert.ok(!uosConvertedCalculation.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "서울시립대 공식 변환표 반영으로 탐구 미등록 보류 제거");
assert.deepEqual(JSON.parse(JSON.stringify(uosHumanitiesI.englishGradeTable)), {1:100,2:97.33333333333333,3:90,4:80,5:63.33333333333333,6:50,7:30,8:10,9:0});
assert.equal(uosSports.schoolViolenceMultipleActionHandlingRequired, false);
const uosComparableBenchmarkIds = new Set([
  "uos-seoul-나-economics",
  "uos-seoul-나-business",
  "uos-seoul-나-taxation",
]);
for (const row of uosMappedAdmissions2027) {
  assert.equal(row.schoolViolenceMultipleActionHandlingRequired, false, `서울시립대 복수 학교폭력 조치 누적 감점 상한 적용: ${row.id}`);
  assert.equal(row.schoolViolenceCommitteeReviewRequired, true, `서울시립대 위원회 심의 확인: ${row.id}`);
  assert.equal(row.calculationVerified, false, `서울시립대 12/23 공식 점수 산출 프로그램과의 교차검증 전까지 계산식 검증 보류: ${row.id}`);
  assert.equal(row.benchmarkComparable, uosComparableBenchmarkIds.has(row.id),
    `서울시립대 전년도 비교 가능 범위 확인: ${row.id}`);
  if (uosComparableBenchmarkIds.has(row.id)) {
    assert.equal(row.benchmarkYear, 2026, `서울시립대 전년도 기준연도: ${row.id}`);
    assert.equal(row.benchmarkTotalScore, 1000, `서울시립대 전년도 환산 총점: ${row.id}`);
    assert.equal(typeof row.benchmarkCutline70, "number", `서울시립대 전년도 70%컷: ${row.id}`);
    assert.ok((row.benchmarkSourceUrl ?? "").startsWith("https://www.adiga.kr/"),
      `서울시립대 전년도 공식 입결 출처: ${row.id}`);
  }
}
assert.equal(uosMappedAdmissions2027.filter((row) => row.benchmarkComparable).length, 3,
  "서울시립대 비교 가능 기준점은 공식적으로 확인된 3개 모집단위만 적용");
assert.ok(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8").includes("...uosAdmissions2027"), "서울시립대 정시 데이터가 전체 정시 데이터에 포함되어야 함");

const duksungData=readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts",import.meta.url),"utf8");
const duksungRows=[...duksungData.matchAll(/id:"duksung-seoul-[^"]+", universityId:"duksung-seoul"[^\n]*group:"([가나다])", recruitmentCount:(\d+)/g)];
const duksungRepositorySource=readFileSync(new URL("../lib/regular/repository.ts",import.meta.url),"utf8");
assert.ok(duksungRepositorySource.includes("...duksungAdmissions2027"), "덕성여대 정시 데이터가 전체 정시 데이터에 포함되어야 함");
assert.equal(duksungRows.length,10);
const duksungTotals=duksungRows.reduce((a,r)=>(a[r[1]]+=Number(r[2]),a),{가:0,나:0,다:0});
assert.deepEqual(duksungTotals,{가:159,나:225,다:100});
assert.equal((duksungData.match(/schoolViolencePenaltyByLevel:DUKSUNG_VIOLENCE/g)||[]).length,10,
  "덕성여대 정시 10개 모집단위 모두 학교폭력 호수별 감점표를 적용해야 함");
assert.equal((duksungData.match(/schoolViolenceDisqualificationLevels:\[8,9\]/g)||[]).length,10,
  "덕성여대 정시 8~9호 결격 기준은 10개 모집단위에 모두 적용해야 함");
assert.match(duksungData,/복수 조치사항은 누적 적용/);
const duksungViolenceFixture={
  ...normFixture,schoolViolencePenaltyRequired:true,
  schoolViolencePenaltyByLevel:{1:0,2:0,3:50,4:100,5:200,6:300,7:400},
  schoolViolenceDisqualificationLevels:[8,9],schoolViolenceMultipleActionHandlingRequired:false,
  calculationVerified:true,
};
const duksungViolenceBaseline=calculateRegularAdmission(
  {...duksungViolenceFixture,schoolViolencePenaltyRequired:false},sampleScore);
const duksungViolenceCumulative=calculateRegularAdmission(duksungViolenceFixture,{
  ...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[3,5],
});
assert.equal(duksungViolenceBaseline.totalScore-duksungViolenceCumulative.totalScore,250,
  "덕성여대 학교폭력 복수 조치는 3호 50점+5호 200점 누적 감점");
assert.equal(duksungViolenceCumulative.calculationVerified,true);
const duksungViolenceDisqualified=calculateRegularAdmission(duksungViolenceFixture,{
  ...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[8],
});
assert.equal(duksungViolenceDisqualified.disqualified,true,
  "덕성여대 학교폭력 8~9호는 결격 처리");
const duksungPharmacyFixture = {
  ...normFixture,scoreMetric:"백분위",subjectMetrics:{korean:"백분위",math:"백분위",inquiry:"백분위"},
  subjectMaximumScores:{korean:100,math:100,inquiry:100},koreanWeight:25,mathWeight:30,englishWeight:20,inquiryWeight:25,
  inquirySubjects:2,inquiryAggregation:"mean",calculationMode:"normalized-standard-sum",finalScoreMultiplier:1000,
  englishGradeTable:{1:100,2:98,3:96,4:80,5:70,6:60,7:50,8:40,9:0},
  koreanHistoryRequired:true,koreanHistoryGradePoints:{1:10,2:10,3:10,4:10,5:9,6:8,7:7,8:6,9:0},
  inquiryTypeBonusRequired:true,inquiryTypeBonusRate:{사탐:0,과탐:0,직탐:0},inquiryBonusRequiresSameType:"과탐",
  schoolViolencePenaltyRequired:false,calculationVerified:true,
};
const duksungPharmacyScore={...sampleScore,koreanPercentile:90,mathPercentile:80,inquiry1Percentile:90,inquiry2Percentile:80,englishGrade:2,koreanHistoryGrade:5,inquiry1Type:"과탐",inquiry2Type:"과탐"};
const duksungPharmacy=calculateRegularAdmission({
  ...duksungPharmacyFixture,inquiryWeightedAreaBonusRate:0.2,
},duksungPharmacyScore);
const duksungPharmacyWithoutBonus=calculateRegularAdmission(duksungPharmacyFixture,duksungPharmacyScore);
assert.ok(duksungPharmacy.appliedComponents.includes("탐구 영역 반영점수 비율 가산"));
assert.ok(Math.abs((duksungPharmacy.totalScore-duksungPharmacyWithoutBonus.totalScore)-4.25)<0.000001,
  "덕성여대 약학과 과탐 2과목 가산은 탐구 1단계 반영점수의 20%(백분위 평균 85일 때 4.25점)");
assert.equal(duksungPharmacy.calculationVerified,true);
const duksungPharmacyMaxScore = {
  ...duksungPharmacyScore, inquiry1Percentile:100, inquiry2Percentile:100,
};
const duksungPharmacyMaxBonus = calculateRegularAdmission({
  ...duksungPharmacyFixture, inquiryWeightedAreaBonusRate:0.2,
}, duksungPharmacyMaxScore);
const duksungPharmacyMaxBase = calculateRegularAdmission(duksungPharmacyFixture, duksungPharmacyMaxScore);
assert.ok(Math.abs((duksungPharmacyMaxBonus.totalScore - duksungPharmacyMaxBase.totalScore) - 5) < 0.000001,
  "덕성여대 약학과 과탐 2과목 가산은 1,000점 총점 기준 최대 5점");
const duksungPharmacyMixed=calculateRegularAdmission({
  ...duksungPharmacyFixture,inquiryWeightedAreaBonusRate:0.2,
},{...duksungPharmacyScore,inquiry2Type:"사탐"});
assert.ok(duksungPharmacyMixed.missingRules.some((rule)=>rule.includes("과탐 2과목 응시 필수")));
assert.match(regularAuditSource,/inquiryWeightedAreaBonusRate/);


// 수도권 전용 추천 범위 회귀 테스트: 비수도권 대학만 주어지면 후보를 생성하지 않는다.
const outOfScopeAdmissions = syntheticAdmissions.map((admission) => ({
  ...admission,
  region: "부산",
}));
assert.equal(
  recommendationModule.recommendRegular(syntheticProfile, outOfScopeAdmissions).length,
  0,
  "서울·경기·인천 외 대학은 정시 추천 후보에 포함되면 안 된다",
);

const samyukRanked = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 35, mathWeight: 25, englishWeight: 25, inquiryWeight: 15,
  inquirySubjects: 1, inquiryAggregation: "mean",
  calculationMode: "normalized-standard-sum",
  rankedAreaWeights: [35, 25, 25, 15],
  englishGradeTable: {1:98,2:95,3:92,4:87,5:82,6:70,7:50,8:40,9:30},
  finalScoreMultiplier: 1000,
}, {...sampleScore,koreanPercentile:90,mathPercentile:80,inquiry1Percentile:70,englishGrade:2});
assert.ok(samyukRanked.appliedComponents.includes("4개 영역 성적순 가중치 배정"));
assert.equal(samyukRanked.calculationVerified, true, "complete synthetic inputs should verify the ranked-area engine calculation");
const samyukNaturalBonus = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 35, mathWeight: 25, englishWeight: 25, inquiryWeight: 15,
  inquirySubjects: 1, calculationMode: "normalized-standard-sum",
  rankedAreaWeights: [35,25,25,15], englishGradeTable: {1:98,2:95,3:92,4:87,5:82,6:70,7:50,8:40,9:30},
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.03, 기하: 0.03, 확률과통계: 0 },
}, {...sampleScore,mathPercentile:80,mathType:"미적분",englishGrade:2});
assert.ok(samyukNaturalBonus.appliedComponents.includes("수학 선택과목 가산율"));
const samyukPharmacy = calculateRegularAdmission({
  ...normFixture,
  scoreMetric: "백분위",
  subjectMetrics: { korean: "백분위", math: "백분위", inquiry: "백분위" },
  subjectMaximumScores: { korean: 100, math: 100, inquiry: 100 },
  koreanWeight: 25, mathWeight: 30, englishWeight: 25, inquiryWeight: 20,
  inquirySubjects: 2, inquiryAggregation: "mean", calculationMode: "normalized-standard-sum",
  englishGradeTable: {1:98,2:95,3:92,4:87,5:82,6:70,7:50,8:40,9:30},
  mathChoiceBonusRequired: true, mathChoiceBonusRate: { 미적분: 0.05, 기하: 0.05, 확률과통계: 0 },
  inquiryTypeBonusRequired: true, inquiryTypeBonusRate: { 사탐: 0, 과탐: 0.03, 직탐: 0 },
  inquiryBonusRequiresSameType: "과탐",
}, {...sampleScore,mathType:"기하",inquiry1Type:"과탐",inquiry2Type:"과탐",englishGrade:2});
assert.ok(samyukPharmacy.appliedComponents.includes("수학 선택과목 가산율"));
assert.ok(samyukPharmacy.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"));

// 삼육대 실제 약학과 매핑의 가산율을 총점 변화량으로 검증한다.
const samyukPharmacyMapped = samyukMappedRows2027.find((row) => row.id === "samyuk-na-pharmacy");
assert.ok(samyukPharmacyMapped, "삼육대 약학과 실제 정시 매핑 존재");
const samyukPharmacyBonusFixture = {
  ...samyukPharmacyMapped,
  schoolViolencePenaltyRequired: false,
  mathChoiceBonusRequired: false,
  mathChoiceBonusRate: undefined,
  inquiryTypeBonusRequired: false,
  inquiryTypeBonusRate: undefined,
};
const samyukPharmacyBonusScore = {
  ...sampleScore,
  mathType: "기하",
  inquiry1Type: "과탐",
  inquiry2Type: "과탐",
};
const samyukPharmacyBonusBase = calculateRegularAdmission(samyukPharmacyBonusFixture, samyukPharmacyBonusScore);
const samyukPharmacyMathBonus = calculateRegularAdmission({
  ...samyukPharmacyBonusFixture,
  mathChoiceBonusRequired: true,
  mathChoiceBonusRate: samyukPharmacyMapped.mathChoiceBonusRate,
}, samyukPharmacyBonusScore);
const samyukPharmacyInquiryBonus = calculateRegularAdmission({
  ...samyukPharmacyBonusFixture,
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: samyukPharmacyMapped.inquiryTypeBonusRate,
  inquiryBonusRequiresSameType: "과탐",
}, samyukPharmacyBonusScore);
assert.ok(Math.abs((samyukPharmacyMathBonus.totalScore - samyukPharmacyBonusBase.totalScore) - 14.7) < 0.000001,
  "삼육대 약학과 미적분·기하 5% 가산은 수학 30% 반영에서 총점 14.7점 증가");
assert.ok(Math.abs((samyukPharmacyInquiryBonus.totalScore - samyukPharmacyBonusBase.totalScore) - 5.85) < 0.000001,
  "삼육대 약학과 과탐 2과목 각각 3% 가산은 탐구 평균 20% 반영에서 총점 5.85점 증가");
const samyukPharmacyMixedInquiry = calculateRegularAdmission({
  ...samyukPharmacyBonusFixture,
  inquiryTypeBonusRequired: true,
  inquiryTypeBonusRate: samyukPharmacyMapped.inquiryTypeBonusRate,
  inquiryBonusRequiresSameType: "과탐",
}, {
  ...samyukPharmacyBonusScore,
  inquiry2Type: "사탐",
});
assert.ok(samyukPharmacyMixedInquiry.missingRules.some((rule) => rule.includes("과탐 2과목 응시 필수")),
  "삼육대 약학과 탐구 혼합 응시 시 과탐 2과목 요건 확인");
assert.equal(samyukPharmacyMixedInquiry.calculationVerified, false,
  "삼육대 약학과 과탐 2과목 요건 불충족 시 최종 계산 보류");

const samyukViolenceAdmission = {
  ...normFixture,
  schoolViolencePenaltyRequired: true,
  schoolViolencePenaltyByLevel: { 1: 5, 2: 5, 3: 5, 4: 10, 5: 10, 6: 20, 7: 20, 8: 100, 9: 100 },
  schoolViolenceMultipleActionHandlingRequired: true,
  calculationVerified: true,
};
const samyukViolenceNoAction = calculateRegularAdmission(samyukViolenceAdmission, {
  ...sampleScore, schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
});
const samyukViolenceOneAction = calculateRegularAdmission(samyukViolenceAdmission, {
  ...sampleScore, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4],
});
assert.ok(Math.abs(samyukViolenceNoAction.totalScore - samyukViolenceOneAction.totalScore - 10) < 0.000001, "삼육대 학교폭력 4호 10점 감점");
const samyukViolenceMultiple = calculateRegularAdmission(samyukViolenceAdmission, {
  ...sampleScore, schoolViolenceStatus: "조치 있음", schoolViolenceActionLevels: [4, 6],
});
assert.ok(samyukViolenceMultiple.missingRules.includes("복수 학교폭력 조치의 대학별 반영 기준 확인 필요"), "삼육대 복수 조치 처리 기준 미확인 시 판정 보류");
assert.equal(samyukViolenceMultiple.calculationVerified, false);

const catholicSeonguiSource = readFileSync(new URL("../lib/regular/data2027-catholic-seongui.ts", import.meta.url), "utf8");
assert.match(catholicSeonguiSource, /id: "catholic-seongui-nursing-na"[\s\S]*?group: "나"[\s\S]*?recruitmentCount: 32/);
assert.match(catholicSeonguiSource, /id: "catholic-seongui-medicine-ga"[\s\S]*?group: "가"[\s\S]*?recruitmentCount: 37/);
assert.match(catholicSeonguiSource, /koreanWeight: 30/);
assert.match(catholicSeonguiSource, /mathWeight: 40/);
assert.match(catholicSeonguiSource, /inquiryWeight: 30/);
assert.match(catholicSeonguiSource, /inquiryConversionPending: false/);
assert.match(catholicSeonguiSource, /CATHOLIC_INQUIRY_CONVERSION: Record<string, number>/);
assert.match(catholicSeonguiSource, /"100": 69.24/);
assert.match(catholicSeonguiSource, /"0": 30.53/);
assert.match(catholicSeonguiSource, /interviewEvaluationRequired: true/);
assert.match(catholicSeonguiSource, /과목당 3% 가산/);
const catholicRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(catholicRepositorySource, /[0,30.71][0,30.71][0,30.71]catholicSeonguiAdmissions2027/);

const chugyeSource = readFileSync(new URL("../lib/regular/data2027-chugye.ts", import.meta.url), "utf8");
assert.match(chugyeSource, /id: "chugye-literary-creation-ga"[\s\S]*?group: "가"[\s\S]*?recruitmentCount: 16/);
assert.match(chugyeSource, /id: "chugye-content-creation-na"[\s\S]*?group: "나"[\s\S]*?recruitmentCount: 38/);
assert.match(chugyeSource, /koreanWeight: row[0,30.71]koreanWeight/);
assert.match(chugyeSource, /englishGradeTable: CHUGYE_ENGLISH/);
assert.match(chugyeSource, /schoolViolencePenaltyRequired: true/);
assert.match(chugyeSource, /calculationVerified: false/);

assert.match(chugyeSource, /CHUGYE_SOURCE = "https:\/\/enter[0,30.71]chugye[0,30.71]ac[0,30.71]kr\/BoardView[0,30.71]do\?categorySeq=236&dataSeq=218/);
assert.doesNotMatch(chugyeSource, /1682143878/, "추계예대 정시 데이터가 수시 모집요강 URL을 출처로 사용하지 않음");
assert.match(chugyeSource, /koreanHistoryRequired: true/);
assert.match(chugyeSource, /koreanHistoryGradePoints: \{ 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 \}/);
const chugyeModule = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-chugye.ts", import.meta.url)));
const chugyeRow = chugyeModule.chugyeAdmissions2027.find((row) => row.id === "chugye-literary-creation-ga");
assert.ok(chugyeRow);
const chugyeHistoryGradeOne = calculateRegularAdmission(chugyeRow, {
  ...sampleScore, koreanHistoryGrade:1, schoolViolenceStatus:"해당 없음",
});
const chugyeHistoryGradeNine = calculateRegularAdmission(chugyeRow, {
  ...sampleScore, koreanHistoryGrade:9, schoolViolenceStatus:"해당 없음",
});
assert.equal(chugyeHistoryGradeOne.totalScore, chugyeHistoryGradeNine.totalScore, "추계예대 한국사는 응시 필수이나 등급별 점수 미반영");
const chugyeMissingHistory = calculateRegularAdmission(chugyeRow, {
  ...sampleScore, koreanHistoryGrade:undefined, schoolViolenceStatus:"해당 없음",
});
assert.ok(chugyeMissingHistory.missingRules.includes("한국사 등급 입력 필요"), "추계예대 한국사 미응시/등급 미입력은 판정 보류");
const chugyeUnknownViolence = calculateRegularAdmission(chugyeRow, {
  ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1],
});
assert.ok(chugyeUnknownViolence.missingRules.includes(chugyeRow.schoolViolencePenaltyNote), "추계예대 학교폭력 감점 기준 미확보 시 판정 보류");

const chugyeContentRow = chugyeModule.chugyeAdmissions2027.find((row) => row.id === "chugye-content-creation-na");
assert.ok(chugyeContentRow);
assert.equal(chugyeModule.chugyeAdmissions2027.length, 2, "추계예대 수능위주 정시 모집단위 2개");
assert.equal(chugyeModule.chugyeAdmissions2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 54, "추계예대 수능위주 정시 모집인원 54명");
const chugyeScoreFixture = {
  ...sampleScore,
  korean:80,
  koreanPercentile:80,
  englishGrade:2,
  koreanHistoryGrade:5,
  schoolViolenceStatus:"해당 없음",
};
const chugyeLiteraryNumeric = calculateRegularAdmission(chugyeRow, chugyeScoreFixture);
const chugyeContentNumeric = calculateRegularAdmission(chugyeContentRow, chugyeScoreFixture);
assert.equal(chugyeLiteraryNumeric.totalScore, 872, "추계예대 문예창작과 국어 60%·영어 40% 환산");
assert.equal(chugyeContentNumeric.totalScore, 890, "추계예대 콘텐츠창작학부 국어 50%·영어 50% 환산");
assert.equal(chugyeLiteraryNumeric.calculationVerified, false, "학교폭력 반영 기준 미확인 상태에서는 최종 계산 검증 완료로 표시하지 않음");

const chugyeRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(chugyeRepositorySource, /[0,30.71][0,30.71][0,30.71]chugyeAdmissions2027/);


assert.match(seoulExtraSource, /KWANGWOON_HISTORY = \{ 1:10, 2:10, 3:10, 4:10, 5:9[0,30.71]8, 6:9[0,30.71]6, 7:9[0,30.71]4, 8:9[0,30.71]2, 9:9 \}/, "광운대 한국사 가산점은 1,000점 총점에 10~9점 가산");
assert.match(seoulExtraSource, /SANGMYUNG_HISTORY = \{ 1:10, 2:10, 3:10, 4:10, 5:9[0,30.71]8, 6:9[0,30.71]6, 7:9[0,30.71]4, 8:9[0,30.71]2, 9:9 \}/, "상명대 한국사 가산점은 공식 총점 기준 10~9점");
assert.match(seoulExtraSource, /SANGMYUNG_SOURCE = "https:\/\/admission[0,30.71]smu[0,30.71]ac[0,30.71]kr\/bbs\/fileview[0,30.71]php\?bbsid=seoul_mojib&file_seq=8635"/, "상명대 서울캠퍼스 2027 정시모집요강 공식 PDF 출처");
const sangmyungFormulaStart = seoulExtraSource.indexOf("const sangmyungAdmissions2027");
const sangmyungFormulaEnd = seoulExtraSource.indexOf("// 2027학년도 성신여자대학교", sangmyungFormulaStart);
const sangmyungFormulaBlock = seoulExtraSource.slice(sangmyungFormulaStart, sangmyungFormulaEnd);
assert.match(sangmyungFormulaBlock, /inquirySubjects: 2/);
assert.match(sangmyungFormulaBlock, /inquiryAggregation: "best"/);
assert.match(sangmyungFormulaBlock, /const bonusEligible = natural;/, "상명대 가산점은 자연계열에만 적용하고 애니메이션은 자연계열이 아니므로 제외");
assert.match(sangmyungFormulaBlock, /mathChoiceBonusRequired: bonusEligible/);
assert.match(sangmyungFormulaBlock, /inquiryTypeBonusRequired: bonusEligible/);
assert.ok(sangmyungFormulaBlock.includes("schoolViolencePenaltyByLevel: { 1:0, 2:0, 3:0, 4:0, 5:5, 6:5, 7:5, 8:10, 9:10 }"));
assert.match(sangmyungFormulaBlock, /schoolViolencePenaltyCap: 10/);
assert.match(sangmyungFormulaBlock, /schoolViolenceMultipleActionHandlingRequired: false/);
assert.match(sangmyungFormulaBlock, /학교폭력 조치 건수에 따라 누적 감점하되 총 감점은 최대 10점/);
const sangmyungViolenceAdmission = { ...normFixture, schoolViolencePenaltyRequired:true, schoolViolencePenaltyByLevel:{1:0,2:0,3:0,4:0,5:5,6:5,7:5,8:10,9:10}, schoolViolencePenaltyCap:10, schoolViolenceMultipleActionHandlingRequired:false };
const sangmyungViolenceBase = calculateRegularAdmission({...sangmyungViolenceAdmission,schoolViolencePenaltyRequired:false},{...sampleScore,schoolViolenceStatus:"해당 없음"});
for (const [level, penalty] of [[1,0],[2,0],[3,0],[4,0],[5,5],[6,5],[7,5],[8,10],[9,10]]) {
  const result = calculateRegularAdmission(sangmyungViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[level]});
  assert.equal(sangmyungViolenceBase.totalScore-result.totalScore,penalty,"상명대 학교폭력 호수별 감점 검증");
}
const sangmyungViolenceCapped = calculateRegularAdmission(sangmyungViolenceAdmission,{...sampleScore,schoolViolenceStatus:"조치 있음",schoolViolenceActionLevels:[5,8]});
assert.equal(sangmyungViolenceBase.totalScore-sangmyungViolenceCapped.totalScore,10,"상명대 복수 조치는 누적하되 총 감점 10점 상한 적용");
assert.match(sangmyungFormulaBlock, /calculationVerified: !animation/, "상명대 애니메이션은 산식 충돌로 최종 계산 검증 보류");
assert.match(sangmyungFormulaBlock, /verifiedAt: "2026-12-15"/, "상명대 공식 모집요강 재확인 날짜");
assert.match(sangmyungFormulaBlock, /practicalEvaluationNote: animation[\s\S]*?전형요소 비율·산식 확인 전 최종 환산·합격판정 보류/, "상명대 애니메이션 실기·산식 불일치 안내 유지");
assert.match(sangmyungFormulaBlock, /자연계열은 미적분·기하 수학 10%, 과탐 5% 가산/, "상명대 자연계열 가산점 안내 문구");

assert.match(seoulExtraSource, /mathChoiceBonusRate: natural && !info \? \{ "미적분":0[0,30.71]03, "기하":0[0,30.71]03, "확률과통계":0 \}/, "광운대 확통 선택 시 수학 가산율 0을 명시");
const regularRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.ok(regularRepositorySource.includes('.replace(/\\s+/g, "")'), "신학대학 제외 판정은 공백 정규화 후 수행");
assert.doesNotMatch(regularRepositorySource, /data2027-kwangwoon|data2027-sangmyung/, "기존 서울권 정시 데이터와 중복 모듈을 추가 연결하지 않음");


const koreaSpecialTrackSource = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
assert.match(koreaSpecialTrackSource, /export const koreaSpecialTrackPolicies2027: RegularTrackPolicy\[\]/);
assert.match(koreaSpecialTrackSource, /totalRecruitmentCap: 120/);
assert.match(koreaSpecialTrackSource, /totalRecruitmentCap: 69/);
assert.match(koreaSpecialTrackSource, /totalRecruitmentCap: 36/);
assert.match(koreaSpecialTrackSource, /totalRecruitmentCap: 25/);
assert.match(koreaSpecialTrackSource, /departmentRecruitmentRate: 0[0,30.71]04/);
assert.match(koreaSpecialTrackSource, /departmentRecruitmentCap: 1/);
assert.match(koreaSpecialTrackSource, /departmentRecruitmentCap: 2/);
assert.match(koreaSpecialTrackSource, /eligibilityMustBeConfirmedPerDepartment: true/);
assert.match(koreaSpecialTrackSource, /개별 학과 인원으로 임의 배분하지 않음/);
assert.match(koreaSpecialTrackSource, /reduce\(\(sum, policy\) => sum \+ policy[0,30.71]totalRecruitmentCap, 0\) !== 250/);
const koreaRepositoryPolicySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(koreaRepositoryPolicySource, /getRegularTrackPolicies2027/);
assert.match(koreaRepositoryPolicySource, /[0,30.71][0,30.71][0,30.71]koreaAdmissions2027/);
const koreaAuditRouteSource = readFileSync(new URL("../app/api/regular-audit/route.ts", import.meta.url), "utf8");
assert.doesNotMatch(koreaAuditRouteSource, /specialTrackPolicies|invalidSpecialTrackEligibilityIds/, "일반 정시 감사 API는 별도 지원자격 전형을 노출하지 않음");
assert.match(koreaAuditRouteSource, /item[0,30.71]rankedAreaWeights[0,30.71]length > 4/, "성적순 영역 가중치는 최대 4개 영역까지만 허용");

// 고려대 2027 특별전형 지원가능(◉) 모집단위는 공식 모집요강의 병합 셀 범위를 반영한 트랙별 ID 목록으로 관리한다.
const koreaDataSource = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
assert.match(koreaDataSource, /eligibleDepartmentIds: \[/);
assert.match(koreaDataSource, /korea-seoul-ga-specialized-high-school[\s\S]*?eligibleDepartmentIds: \[[^\]]*computer-science/);
assert.match(koreaDataSource, /korea-seoul-ga-special-education[\s\S]*?eligibleDepartmentIds: \[[^\]]*data-science/);
assert.match(koreaDataSource, /korea-seoul-ga-rural[\s\S]*?eligibleDepartmentIds: \[[^\]]*energy-convergence/);
assert.match(koreaDataSource, /korea-seoul-ga-social[\s\S]*?eligibleDepartmentIds: \[/);

assert.match(koreaDataSource, /중·고 전 교육과정 이수 유형/);
assert.match(koreaDataSource, /차상위계층/);
assert.match(koreaDataSource, /장애인 등록자/);
assert.match(koreaDataSource, /전문교과를 30단위/);

const koreaTrackProfileSource = readFileSync(new URL("../lib/regular/types.ts", import.meta.url), "utf8");
assert.match(koreaTrackProfileSource, /koreaSpecialTrackEligibility/);
const koreaTrackFormSource = readFileSync(new URL("../components/RegularProfileForm.tsx", import.meta.url), "utf8");
assert.doesNotMatch(koreaTrackFormSource, /대학별 특별전형 자격 확인/);
assert.doesNotMatch(koreaTrackFormSource, /korea-seoul-ga-rural/);
assert.doesNotMatch(koreaTrackFormSource, /korea-seoul-ga-specialized-high-school/);
const koreaTrackRecommendSource = readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8");
assert.match(koreaTrackRecommendSource, /getKoreaSpecialTrackCandidates/);
assert.match(koreaTrackRecommendSource, /majorFit\(profile[0,30.71]desiredMajor, admission\) > 0/);
const koreaTrackHomeSource = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
assert.doesNotMatch(koreaTrackHomeSource, /특별전형 자격별 참고/);
assert.doesNotMatch(koreaTrackHomeSource, /getRegularTrackPolicies2027/);


const khuSpecialTrackSource = readFileSync(new URL("../lib/regular/data2027-khu-special.ts", import.meta.url), "utf8");
assert.match(khuSpecialTrackSource, /export const khuSpecialTrackPolicies2027/);
assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 76/);
assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 38/);
assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 67/);
assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 28/);
assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 29/);assert.match(khuSpecialTrackSource, /totalRecruitmentCap: 24/);
assert.match(khuSpecialTrackSource, /개별 학과 적합 판정에는 사용하지 않음/);
assert.match(khuSpecialTrackSource, /totals[0,30.71]가 !== 172/);
assert.match(khuSpecialTrackSource, /totals[0,30.71]나 !== 90/);
const khuSpecializedGaIds = [
  "khu-seoul-ga-political-science", "khu-seoul-ga-public-administration", "khu-seoul-ga-sociology",
  "khu-seoul-ga-economics", "khu-seoul-ga-trade", "khu-seoul-ga-media", "khu-seoul-ga-business-accounting",
  "khu-seoul-ga-hospitality-management", "khu-seoul-ga-culinary-food-design", "khu-seoul-ga-tourism-entertainment",
  "khu-international-ga-electronic-engineering", "khu-international-ga-computer-engineering", "khu-international-ga-software-convergence",
];
const khuSpecializedNaIds = [
  "khu-international-na-mechanical-engineering", "khu-international-na-industrial-management-engineering",
  "khu-international-na-chemical-engineering", "khu-international-na-advanced-materials", "khu-international-na-architecture-5yr",
  "khu-international-na-industrial-design", "khu-international-na-visual-design-csat", "khu-international-na-landscape-design",
  "khu-international-na-clothing-design-csat", "khu-international-na-digital-content",
];
for (const id of [...khuSpecializedGaIds, ...khuSpecializedNaIds]) {
  assert.ok(khuSpecialTrackSource.includes(`"${id}"`), "경희대 특성화고 지원 가능 모집단위 ID 누락: " + id);
}
assert.equal(khuSpecializedGaIds.length, 13);
assert.equal(khuSpecializedNaIds.length, 10);
assert.match(readFileSync(new URL("../lib/regular/types.ts", import.meta.url), "utf8"), /"khu-rural" \| "khu-beneficiary" \| "khu-specialized"/);
assert.doesNotMatch(readFileSync(new URL("../components/RegularProfileForm.tsx", import.meta.url), "utf8"), /khu-specialized|특성화고교졸업자전형/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]khuSpecialTrackPolicies2027/);
const hanyangSpecialTrackSource = readFileSync(new URL("../lib/regular/data2027-hanyang-special.ts", import.meta.url), "utf8");
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 49/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 29/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 28/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 14/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 24/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 13/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 8/);
assert.match(hanyangSpecialTrackSource, /"totalRecruitmentCap": 5/);
assert.match(hanyangSpecialTrackSource, /"eligibilityMark": "◎"/);
assert.match(hanyangSpecialTrackSource, /"applicantEligibilityKey": "hanyang-seoul-rural"/);
assert.match(hanyangSpecialTrackSource, /"applicantEligibilityKey": "hanyang-seoul-balanced"/);
assert.match(hanyangSpecialTrackSource, /"applicantEligibilityKey": "hanyang-seoul-specialized"/);
assert.match(hanyangSpecialTrackSource, /"applicantEligibilityKey": "hanyang-seoul-special-education"/);
assert.match(readFileSync(new URL("../lib/regular/types.ts", import.meta.url), "utf8"), /hanyang-seoul-special-education/);
assert.doesNotMatch(readFileSync(new URL("../components/RegularProfileForm.tsx", import.meta.url), "utf8"), /한양대 특수교육대상자전형/);
assert.match(readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8"), /policy[0,30.71]applicantEligibilityKey \?\? policy[0,30.71]id/);
assert.match(hanyangSpecialTrackSource, /모집단위별 최대가능인원/);
assert.match(hanyangSpecialTrackSource, /전문교과 30단위 이상/);
assert.match(hanyangSpecialTrackSource, /기초생활보장법상 수급/);
assert.match(hanyangSpecialTrackSource, /상이등급자 본인/);
assert.match(hanyangSpecialTrackSource, /length !== 8/);
assert.match(hanyangSpecialTrackSource, /!== 109/);
assert.match(hanyangSpecialTrackSource, /!== 61/);
assert.match(hanyangSpecialTrackSource, /hanyang-seoul-가-architecture-five/);
assert.match(hanyangSpecialTrackSource, /hanyang-seoul-나-information-systems/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /[0,30.71][0,30.71][0,30.71]hanyangSpecialTrackPolicies2027/);

const hansungSeoulExtraSource = readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url), "utf8");
assert.match(hansungSeoulExtraSource, /schoolViolencePenaltyByLevel: \{ 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 \}/);
assert.match(hansungSeoulExtraSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(hansungSeoulExtraSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hansungSeoulExtraSource, /복수 입력 시 판정 보류/);

// Seoul university mapped-data regression bundle: Konkuk, Kookmin, Sejong and Hongik.
const konkukMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-konkuk.ts", import.meta.url)));
const konkukMappedBundleRows2027 = konkukMappedBundleModule2027.konkukAdmissions2027;
assert.equal(konkukMappedBundleRows2027.length, 54, "건국대 실제 매핑 모집단위 54개");
assert.equal(konkukMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1330, "건국대 실제 매핑 총원 1,330명");
assert.deepEqual(
  ["가","나","다"].map((group) => konkukMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)),
  [545,467,318],
  "건국대 실제 매핑 군별 인원",
);
const konkukMappedNaturalBundle2027 = konkukMappedBundleRows2027.find((row) => row.id === "konkuk-seoul-ga-physics");
const konkukMappedFreeBundle2027 = konkukMappedBundleRows2027.find((row) => row.id === "konkuk-seoul-ga-free");
const konkukMappedPracticalBundle2027 = konkukMappedBundleRows2027.find((row) => row.id === "konkuk-seoul-ga-modern-art");
assert.ok(konkukMappedNaturalBundle2027 && konkukMappedFreeBundle2027 && konkukMappedPracticalBundle2027);
assert.deepEqual([konkukMappedNaturalBundle2027.koreanWeight, konkukMappedNaturalBundle2027.mathWeight, konkukMappedNaturalBundle2027.englishWeight, konkukMappedNaturalBundle2027.inquiryWeight, konkukMappedNaturalBundle2027.finalScoreMultiplier], [30,40,10,20,1000]);
assert.equal(konkukMappedNaturalBundle2027.inquiryConversionPending, false);
assert.equal(Object.keys(konkukMappedNaturalBundle2027.inquiryConversionTable).length, 101, "건국대 탐구통합 변환표 백분위 100~0 전 구간 101개");
assert.equal(konkukMappedNaturalBundle2027.inquiryConversionTable["100"], 69.23);
assert.equal(konkukMappedNaturalBundle2027.inquiryConversionTable["93"], 64.81);
assert.equal(konkukMappedNaturalBundle2027.inquiryConversionTable["0"], 30.52);
assert.equal(konkukMappedNaturalBundle2027.subjectMaximumScores.inquiry, 69.23);
assert.ok(Array.from({length:100}, (_,i) => konkukMappedNaturalBundle2027.inquiryConversionTable[String(100-i)] >= konkukMappedNaturalBundle2027.inquiryConversionTable[String(99-i)]).every(Boolean), "건국대 탐구통합 변환표 단조 감소");
assert.equal(konkukMappedFreeBundle2027.languageMathMode, "고득점 우선");
assert.ok(konkukMappedFreeBundle2027.alternateWeighting);
assert.deepEqual([konkukMappedPracticalBundle2027.koreanWeight, konkukMappedPracticalBundle2027.englishWeight, konkukMappedPracticalBundle2027.finalScoreMultiplier, konkukMappedPracticalBundle2027.practicalEvaluationRequired], [45,25,600,true]);
assert.equal(JSON.stringify(konkukMappedPracticalBundle2027.topAreaWeights), JSON.stringify({ areas:["math","inquiry"], count:1, weight:30 }));
assert.equal(konkukMappedPracticalBundle2027.koreanWeight + konkukMappedPracticalBundle2027.englishWeight + konkukMappedPracticalBundle2027.topAreaWeights.count * konkukMappedPracticalBundle2027.topAreaWeights.weight, 100, "건국대 예체능 수능 영역 실질 반영비율 100%");
const konkukPracticalRowsForAudit2027 = konkukMappedBundleRows2027.filter((row) => row.practicalEvaluationRequired === true);
assert.ok(konkukPracticalRowsForAudit2027.length > 0);
for (const row of konkukPracticalRowsForAudit2027) {
  const selected = new Set(row.topAreaWeights?.areas ?? []);
  const fixedAreas = row.topAreaWeights?.fixedAreas ?? [];
  const fixedNames = new Set(fixedAreas.map((fixed) => fixed.area));
  const ordinary = {
    korean: row.koreanWeight, math: row.mathWeight,
    english: row.englishWeight, inquiry: row.inquiryWeight,
  };
  const remaining = Object.entries(ordinary)
    .filter(([area]) => !selected.has(area) && !fixedNames.has(area))
    .reduce((sum, [, weight]) => sum + weight, 0);
  const effective = fixedAreas.reduce((sum, fixed) => sum + fixed.weight, 0)
    + (row.topAreaWeights?.count ?? 0) * (row.topAreaWeights?.weight ?? 0)
    + remaining;
  assert.ok(Math.abs(effective - 100) <= 0.1,
    `건국대 실기 모집단위의 실질 수능 영역 비율은 100%여야 함: ${row.id}=${effective}`);
}
assert.equal(konkukMappedBundleRows2027.every((row) => row.calculationVerified === true), true);
assert.ok(konkukMappedBundleRows2027.every((row) => row.verifiedAt === "2026-12-19"), "건국대 공식 모집인원·변환표 상태 재확인일");
assert.equal(konkukMappedBundleRows2027.every((row) => row.inquiryConversionPending === false), true);
assert.ok(konkukMappedBundleRows2027.every((row) => row.inquiryConversionTable === konkukMappedNaturalBundle2027.inquiryConversionTable), "건국대 전 모집단위 공통 탐구통합 표 연결");
assert.equal(Object.keys(konkukMappedNaturalBundle2027.inquiryConversionTable ?? {}).length, 101, "건국대 공식 탐구통합 변환표 백분위 100~0 전수 확인");
assert.deepEqual(
  [konkukMappedNaturalBundle2027.inquiryConversionTable?.["100"], konkukMappedNaturalBundle2027.inquiryConversionTable?.["99"], konkukMappedNaturalBundle2027.inquiryConversionTable?.["96"], konkukMappedNaturalBundle2027.inquiryConversionTable?.["0"]],
  [69.23,68.44,66.24,30.52],
  "건국대 공식 변환표 주요 구간 값",
);
const konkukInquiryValues2027 = Array.from({length:101}, (_, index) => konkukMappedNaturalBundle2027.inquiryConversionTable?.[String(100-index)]);
assert.ok(konkukInquiryValues2027.every((value, index) => typeof value === "number" && Number.isFinite(value) && (index === 0 || value <= konkukInquiryValues2027[index-1])), "건국대 변환표 101개 유효성·단조감소 검증");
const konkukNaturalPending2027 = calculateRegularAdmission(konkukMappedNaturalBundle2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(konkukNaturalPending2027.formulaVerified, true);
assert.equal(konkukNaturalPending2027.calculationVerified, false, "탐구 변환표는 확보했으나 기타 미확인 항목으로 최종 환산 보류");
assert.ok(!konkukNaturalPending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "건국대 탐구 변환표 미등록 사유 해소");

const kookminMappedBundleRows2027 = kookminRowsForFormula;
assert.equal(kookminMappedBundleRows2027.length, 62, "국민대 실제 매핑 모집단위 62개");
assert.equal(kookminMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1175, "국민대 실제 매핑 총원 1,175명");
assert.deepEqual(
  ["가","나","다"].map((group) => kookminMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)),
  [510,481,184],
  "국민대 실제 매핑 군별 인원",
);

const sejongMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sejong.ts", import.meta.url)));
const sejongMappedBundleRows2027 = sejongMappedBundleModule2027.sejongAdmissions2027;
assert.equal(sejongMappedBundleRows2027.length, 38, "세종대 실제 매핑 모집단위 38개");
assert.equal(sejongMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 870, "세종대 실제 매핑 총원 870명");
assert.deepEqual(
  ["가","나","다"].map((group) => sejongMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)),
  [294,362,214],
  "세종대 실제 매핑 군별 인원",
);
const sejongMappedNaturalBundle2027 = sejongMappedBundleRows2027.find((row) => row.id === "sejong-seoul-ga-physics-astronomy");
const sejongMappedSportsBundle2027 = sejongMappedBundleRows2027.find((row) => row.id === "sejong-seoul-na-sports");
const sejongMappedCreativeBundle2027 = sejongMappedBundleRows2027.find((row) => row.id === "sejong-seoul-da-creative-design");
assert.ok(sejongMappedNaturalBundle2027 && sejongMappedSportsBundle2027 && sejongMappedCreativeBundle2027);
assert.deepEqual([sejongMappedNaturalBundle2027.koreanWeight, sejongMappedNaturalBundle2027.mathWeight, sejongMappedNaturalBundle2027.englishWeight, sejongMappedNaturalBundle2027.inquiryWeight], [20,35,20,25]);
assert.equal(sejongMappedNaturalBundle2027.mathChoiceBonusRate["미적분"], 0.05);
assert.equal(sejongMappedNaturalBundle2027.inquiryTypeBonusRate["과탐"], 0.05);
assert.equal(sejongMappedNaturalBundle2027.inquiryConversionPending, false);
assert.equal(sejongMappedNaturalBundle2027.sourceUrl, "https://ipsi.sejong.ac.kr/ipsi/regular/notice.do?articleNo=2779&attachNo=2887&mode=download", "세종대 2027 정시 모집요강 원문 출처");
assert.equal(sejongMappedNaturalBundle2027.inquiryConversionSourceUrl, "https://ipsi.sejong.ac.kr/ipsi/regular/notice.do?articleNo=2805&attachNo=2898&mode=download", "세종대 2027 공식 탐구 변환표 첨부파일 출처");
assert.equal(sejongMappedNaturalBundle2027.inquiryConversionTablesByType["과탐"]["96"], 66.25);
const sejongSocialConversion2027 = sejongMappedNaturalBundle2027.inquiryConversionTablesByType["사탐"];
const sejongScienceConversion2027 = sejongMappedNaturalBundle2027.inquiryConversionTablesByType["과탐"];
const sejongVocationalConversion2027 = sejongMappedNaturalBundle2027.inquiryConversionTablesByType["직탐"];
for (const [label, table, expectedSum, expectedWeightedSum] of [
  ["사회탐구", sejongSocialConversion2027, 505122, 28218382],
  ["과학탐구", sejongScienceConversion2027, 505122, 28218382],
  ["직업탐구", sejongVocationalConversion2027, 505193, 28209253],
]) {
  assert.equal(Object.keys(table).length, 101, `세종대 ${label} 변환표 백분위 0~100 전체 수록`);
  const percentiles = Array.from({ length: 101 }, (_, index) => String(100 - index));
  assert.deepEqual(Object.keys(table).sort((a,b) => Number(b)-Number(a)), percentiles, `세종대 ${label} 변환표 백분위 누락·중복 없음`);
  const values = percentiles.map((percentile) => table[percentile]);
  assert.ok(values.every((value, index) => Number.isFinite(value) && value > 0 && (index === 0 || value <= values[index-1])), `세종대 ${label} 변환점수 유효성·단조성`);
  assert.equal(values.reduce((sum,value) => sum + Math.round(value*100),0), expectedSum, `세종대 ${label} 공식표 전체 값 체크섬`);
  assert.equal(values.reduce((sum,value,index) => sum + (100-index)*Math.round(value*100),0), expectedWeightedSum, `세종대 ${label} 공식표 백분위 가중 체크섬`);
}
assert.deepEqual(
  [sejongSocialConversion2027["100"], sejongSocialConversion2027["90"], sejongSocialConversion2027["50"], sejongSocialConversion2027["0"]],
  [69.24,63.53,49.57,30.53],
);
assert.deepEqual(
  [sejongVocationalConversion2027["100"], sejongVocationalConversion2027["90"], sejongVocationalConversion2027["50"], sejongVocationalConversion2027["0"]],
  [69.17,64.14,49.15,30.17],
);
assert.equal(sejongSocialConversion2027["98"], 67.43);
assert.equal(sejongVocationalConversion2027["98"], 67.75, "직업탐구 변환표는 사탐·과탐 공통표와 별도 적용");

assert.deepEqual([sejongMappedSportsBundle2027.finalScoreMultiplier, sejongMappedSportsBundle2027.practicalEvaluationRequired, sejongMappedSportsBundle2027.studentRecordWeight], [500,true,20]);
assert.equal(sejongMappedSportsBundle2027.calculationVerified, true);
assert.deepEqual([sejongMappedCreativeBundle2027.koreanWeight, sejongMappedCreativeBundle2027.englishWeight, sejongMappedCreativeBundle2027.finalScoreMultiplier], [50,50,500]);
assert.equal(sejongMappedCreativeBundle2027.additionalEligibilityRequired, true);
assert.equal(sejongMappedCreativeBundle2027.koreanHistoryRequired, false);
assert.ok(sejongMappedBundleRows2027.every((row) => row.calculationVerified === true), "세종대 정시 공식 수능 환산식은 전 모집단위 검증 완료");
const sejongNaturalPending2027 = calculateRegularAdmission(sejongMappedNaturalBundle2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(sejongNaturalPending2027.calculationVerified, false, "세종대 지원자별 학교폭력 확인 전 최종 판정 보류");
assert.ok(sejongNaturalPending2027.appliedComponents.includes("탐구 변환표준점수표"), "세종대 공식 과탐 변환표 적용");
assert.ok(!sejongNaturalPending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "세종대 탐구 변환표 등록 상태 반영");
const sejongSportsPending2027 = calculateRegularAdmission(sejongMappedSportsBundle2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(sejongSportsPending2027.calculationVerified, false, "세종대 체육학과 실기·학생부 입력 전 최종 계산 보류");

const sejongViolenceBase2027 = calculateRegularAdmission(
  { ...sejongMappedNaturalBundle2027, schoolViolencePenaltyRequired:false },
  { ...sampleScore, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[] },
);
const sejongViolenceMultiple2027 = calculateRegularAdmission(
  sejongMappedNaturalBundle2027,
  { ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[2,4] },
);
assert.ok(
  Math.abs((sejongViolenceBase2027.totalScore - sejongViolenceMultiple2027.totalScore) - 30) < 1e-9,
  "세종대 일반학생 인문·자연 복수 학교폭력 2호·4호는 10점+20점 누적 감점",
);
const sejongCreativeDisqualified2027 = calculateRegularAdmission(
  sejongMappedCreativeBundle2027,
  { ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[6] },
);
assert.equal(sejongCreativeDisqualified2027.disqualified, true, "세종대 창의소프트학부는 학교폭력 6~9호 부적격");

const hongikMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hongik.ts", import.meta.url)));
const hongikMappedBundleRows2027 = hongikMappedBundleModule2027.hongikSeoulAdmissions2027;
assert.equal(hongikMappedBundleRows2027.length, 34, "홍익대 서울 실제 매핑 모집단위 34개");
assert.equal(hongikMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 850, "홍익대 서울 실제 매핑 총원 850명");
assert.deepEqual(
  ["가","나","다"].map((group) => hongikMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)),
  [0,80,770],
  "홍익대 서울 실제 매핑 군별 인원",
);
const hongikMappedNaturalBundle2027 = hongikMappedBundleRows2027.find((row) => row.id === "hongik-seoul-da-electrical-electronics");
const hongikMappedArtBundle2027 = hongikMappedBundleRows2027.find((row) => row.id === "hongik-seoul-na-design");
assert.ok(hongikMappedNaturalBundle2027 && hongikMappedArtBundle2027);
assert.deepEqual([hongikMappedNaturalBundle2027.koreanWeight, hongikMappedNaturalBundle2027.mathWeight, hongikMappedNaturalBundle2027.inquiryWeight, hongikMappedNaturalBundle2027.englishWeight], [20,35,30,15]);
assert.equal(hongikMappedNaturalBundle2027.mathChoiceBonusRate["미적분"], 0.03);
assert.equal(hongikMappedNaturalBundle2027.inquiryTypeBonusRate["과탐"], 0.03);
assert.deepEqual([hongikMappedArtBundle2027.koreanWeight, hongikMappedArtBundle2027.mathWeight, hongikMappedArtBundle2027.inquiryWeight, hongikMappedArtBundle2027.englishWeight], [0,0,0,20]);
assert.equal(hongikMappedArtBundle2027.topAreaWeights.count, 2);
assert.equal(hongikMappedBundleRows2027.every((row) => row.calculationVerified === true), true);
assert.deepEqual(Object.entries(hongikMappedNaturalBundle2027.schoolViolencePenaltyRateByLevel).sort(([a],[b]) => Number(a)-Number(b)), [["1",0.01],["2",0.02],["3",0.03],["4",1]]);



// 2027 서울권 4개 대학 실제 매핑 회귀검사: 성균관대·한국외대 서울·이화여대·숙명여대.
// 모집인원뿐 아니라 계열별 배점, 실기/자격 요건, 미공개 변환표 판정 보류가 매핑 결과까지 유지되는지 확인한다.
const skkuMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-skku.ts", import.meta.url)));
const skkuMappedBundleRows2027 = skkuMappedBundleModule2027.skkuAdmissions2027;
assert.equal(skkuMappedBundleRows2027.length, 30);
assert.equal(skkuMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1463);
assert.deepEqual(["가","나","다"].map((group) => skkuMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [615,673,175]);
assert.ok(skkuMappedBundleRows2027.every((row) => row.calculationVerified === true && row.benchmarkComparable === false));
assert.ok(skkuMappedBundleRows2027.filter((row) => row.inquiryConversionRequired === true).every((row) => row.inquiryConversionPending === false));
const skkuMappedNGroupRows2027 = skkuMappedBundleRows2027.filter((row) => row.group === "나");
assert.ok(skkuMappedNGroupRows2027.length > 0);
assert.ok(skkuMappedNGroupRows2027.every((row) => row.inquiryConversionRequired === false && row.inquiryConversionPending === false && row.scoreMetric === "백분위" && row.calculationMode === "weighted-average"),
  "성균관대 나군은 탐구 변환표가 아니라 백분위 직접 반영");
const skkuMappedAGroups2027 = skkuMappedBundleRows2027.filter((row) => row.group !== "나" && row.inquiryWeight > 0);
assert.ok(skkuMappedAGroups2027.every((row) => row.inquiryConversionRequired === true && row.inquiryConversionPending === false),
  "성균관대 가·다군 공식 탐구 변환표 등록 완료");
assert.ok(skkuMappedBundleRows2027.every((row) => row.englishConversionPending === false));
const skkuMappedA40Bundle2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-가-natural-science");
const skkuMappedGlobalConvergence2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-가-global-convergence");
assert.ok(skkuMappedA40Bundle2027 && skkuMappedGlobalConvergence2027);
assert.deepEqual([skkuMappedA40Bundle2027.koreanWeight, skkuMappedA40Bundle2027.mathWeight, skkuMappedA40Bundle2027.englishWeight, skkuMappedA40Bundle2027.inquiryWeight, skkuMappedA40Bundle2027.mathInquiryMode, skkuMappedA40Bundle2027.languageMathMode], [15,40,15,30,"고득점 우선",undefined]);
assert.equal(skkuMappedGlobalConvergence2027.department, "글로벌AI융합학부");
assert.equal(skkuMappedGlobalConvergence2027.inquiryTypeBonusRequired, false);
const skkuA40ActualPending2027 = calculateRegularAdmission(skkuMappedA40Bundle2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(skkuA40ActualPending2027.calculationVerified, false, "성균관대 수학·탐구 고득점 환산식 검증과 국어 표준점수 최고점 입력 요건을 분리");
assert.ok(!skkuA40ActualPending2027.missingRules.some((rule) => rule.includes("당해 연도 국어 표준점수 최고점 미확보")), "국어 선택과목이 입력되면 2027학년도 선택과목별 최고점을 정상 적용");
assert.ok(skkuA40ActualPending2027.missingRules.length > 0, "성균관대 고득점 우선 환산의 미검증 요건이 남아 있으면 최종 판정을 보류");
// 공식 탐구·영어 환산표 등록 완료 상태이므로 미등록 사유를 기대하지 않는다.
const skkuMappedBusinessBundle2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-나-business");
const skkuMappedMedicineBundle2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-가-medicine");
const skkuMappedArtBundle2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-가-design");
const skkuMappedSportBundle2027 = skkuMappedBundleRows2027.find((row) => row.id === "skku-seoul-가-sports-science");
assert.ok(skkuMappedBusinessBundle2027 && skkuMappedMedicineBundle2027 && skkuMappedArtBundle2027 && skkuMappedSportBundle2027);
const skkuNGroupPending2027 = calculateRegularAdmission(skkuMappedBusinessBundle2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(skkuNGroupPending2027.calculationVerified, false, "성균관대 나군 필수 입력 미충족 시 최종 판정은 보류");
assert.ok(!skkuNGroupPending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")),
  "성균관대 나군 백분위 직접 반영에 탐구 변환표 미등록 사유를 부여하지 않음");
assert.ok(!skkuNGroupPending2027.missingRules.some((rule) => rule.includes("영어 등급 환산표 미등록")), "성균관대 나군 공식 영어 환산표 등록 완료");

assert.deepEqual([skkuMappedBusinessBundle2027.koreanWeight, skkuMappedBusinessBundle2027.mathWeight, skkuMappedBusinessBundle2027.englishWeight, skkuMappedBusinessBundle2027.inquiryWeight], [45,30,10,15]);
assert.equal(skkuMappedBusinessBundle2027.mathChoiceBonusRate["미적분"], 0.03);
assert.equal(skkuMappedMedicineBundle2027.additionalEligibilityRequired, true);
assert.match(skkuMappedMedicineBundle2027.additionalEligibilityNote, /면접 P\/F/);
assert.deepEqual([skkuMappedArtBundle2027.finalScoreMultiplier, skkuMappedArtBundle2027.practicalEvaluationRequired], [600,true]);
assert.deepEqual([skkuMappedSportBundle2027.finalScoreMultiplier, skkuMappedSportBundle2027.inquirySubjects, skkuMappedSportBundle2027.inquiryAggregation, skkuMappedSportBundle2027.practicalEvaluationRequired], [700,1,"best",true]);

const hufsMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hufs.ts", import.meta.url)));
const hufsMappedSeoulBundleRows2027 = hufsMappedBundleModule2027.hufsAdmissions2027.filter((row) => row.region === "서울");
assert.equal(hufsMappedSeoulBundleRows2027.length, 47);
assert.equal(hufsMappedSeoulBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 547);
assert.deepEqual(["가","나","다"].map((group) => hufsMappedSeoulBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [160,312,75]);
assert.ok(hufsMappedSeoulBundleRows2027.every((row) => row.calculationVerified === true && row.benchmarkComparable === false && row.inquiryConversionPending === false), "한국외대 서울캠퍼스 공식 2027 탐구 변환표 반영 및 모집단위별 환산식 검증 상태");
const hufsMappedLanguageBundle2027 = hufsMappedSeoulBundleRows2027.find((row) => row.id === "hufs-seoul-가-malay-indonesia");
const hufsMappedBusinessBundle2027 = hufsMappedSeoulBundleRows2027.find((row) => row.id === "hufs-seoul-나-economics");
const hufsMappedScienceBundle2027 = hufsMappedSeoulBundleRows2027.find((row) => row.id === "hufs-seoul-가-ai-convergence-seoul");
assert.ok(hufsMappedLanguageBundle2027 && hufsMappedBusinessBundle2027 && hufsMappedScienceBundle2027);
assert.deepEqual([hufsMappedLanguageBundle2027.koreanWeight, hufsMappedLanguageBundle2027.mathWeight, hufsMappedLanguageBundle2027.englishWeight, hufsMappedLanguageBundle2027.inquiryWeight, hufsMappedLanguageBundle2027.englishMaximumScore], [30,30,20,20,200]);
assert.deepEqual([hufsMappedBusinessBundle2027.koreanWeight, hufsMappedBusinessBundle2027.mathWeight, hufsMappedBusinessBundle2027.englishWeight, hufsMappedBusinessBundle2027.inquiryWeight, hufsMappedBusinessBundle2027.englishMaximumScore], [30,35,15,20,150]);
assert.deepEqual([hufsMappedScienceBundle2027.koreanWeight, hufsMappedScienceBundle2027.mathWeight, hufsMappedScienceBundle2027.englishWeight, hufsMappedScienceBundle2027.inquiryWeight, hufsMappedScienceBundle2027.englishMaximumScore], [20,35,15,30,150]);
assert.equal(hufsMappedLanguageBundle2027.schoolViolenceDisqualificationLevels.includes(8), true);

const ewhaMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-ewha.ts", import.meta.url)));
const ewhaMappedBundleRows2027 = ewhaMappedBundleModule2027.ewhaAdmissions2027;
assert.equal(ewhaMappedBundleRows2027.length, 22);
assert.equal(ewhaMappedBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 815);
assert.deepEqual(["가","나","다"].map((group) => ewhaMappedBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [126,587,102]);
assert.equal(ewhaMappedBundleRows2027.filter((row) => row.calculationVerified === true).length, 22);
assert.equal(ewhaMappedBundleRows2027.filter((row) => row.calculationVerified === false).length, 0);
assert.ok(ewhaMappedBundleRows2027.every((row) => row.inquiryConversionPending === false));
assert.ok(ewhaMappedBundleRows2027.every((row) => row.inquiryConversionSourceUrl === "https://admission.ewha.ac.kr/upload/BBS0004/20261214161257P769KT.PDF"), "이화여대 공식 2027 탐구 변환표 원본 PDF 연결");
const ewhaMappedPharmacyBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-ga-pharmacy");
const ewhaMappedFuturePharmacyBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-ga-future-pharmacy");
const ewhaMappedNursingBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-na-nursing-dual");
const ewhaMappedHumanitiesBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-na-integrated-humanities");

const ewhaMappedEducationBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-na-education");
assert.ok(ewhaMappedEducationBundle2027);
assert.deepEqual([ewhaMappedEducationBundle2027.benchmarkYear, ewhaMappedEducationBundle2027.benchmarkCutline70, ewhaMappedEducationBundle2027.benchmarkTotalScore, ewhaMappedEducationBundle2027.benchmarkScoreComponent, ewhaMappedEducationBundle2027.benchmarkComparable], [2026,920.82,1000,"baseScore",true]);
const ewhaMappedNaturalBundle2027 = ewhaMappedBundleRows2027.find((row) => row.id === "ewha-seoul-na-integrated-natural");
assert.ok(ewhaMappedPharmacyBundle2027 && ewhaMappedFuturePharmacyBundle2027 && ewhaMappedNursingBundle2027 && ewhaMappedHumanitiesBundle2027 && ewhaMappedNaturalBundle2027);
assert.deepEqual([ewhaMappedPharmacyBundle2027.koreanWeight, ewhaMappedPharmacyBundle2027.mathWeight, ewhaMappedPharmacyBundle2027.englishWeight, ewhaMappedPharmacyBundle2027.inquiryWeight], [25,30,20,25]);
assert.equal(ewhaMappedPharmacyBundle2027.inquiryTypeBonusRate["과탐"], 0.06);
assert.deepEqual([ewhaMappedFuturePharmacyBundle2027.koreanWeight, ewhaMappedFuturePharmacyBundle2027.alternateWeighting.koreanWeight, ewhaMappedFuturePharmacyBundle2027.inquiryTypeBonusRequired, ewhaMappedFuturePharmacyBundle2027.koreanHistoryGradePoints[5], ewhaMappedFuturePharmacyBundle2027.alternateKoreanHistoryGradePoints[5]], [25,30,false,9.8,9.6]);
assert.deepEqual([ewhaMappedNursingBundle2027.koreanWeight, ewhaMappedNursingBundle2027.alternateWeighting.koreanWeight, ewhaMappedNursingBundle2027.inquiryTypeBonusRequired, ewhaMappedNursingBundle2027.inquiryTypeBonusRate["과탐"], ewhaMappedNursingBundle2027.alternateInquiryTypeBonusRate["과탐"]], [25,30,true,0.06,0]);
assert.equal(Array.from(ewhaMappedNursingBundle2027.schoolViolenceDisqualificationLevels).join(","), "8,9");
assert.equal(Object.keys(ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["사탐"]).length, 101);
assert.equal(Object.keys(ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["과탐"]).length, 101);
for (const inquiryType of ["사탐", "과탐"]) {
  const values = Array.from({length:101}, (_, index) => ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType[inquiryType][String(100-index)]);
  assert.ok(values.every((value, index) => typeof value === "number" && Number.isFinite(value) && (index === 0 || value <= values[index-1])), `이화여대 ${inquiryType} 변환표 101개 유효성·단조감소 검증`);
}
assert.deepEqual([ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["사탐"]["100"], ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["사탐"]["86"], ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["사탐"]["0"]], [68.78,61.90,30.33]);
assert.deepEqual([ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["과탐"]["100"], ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["과탐"]["92"], ewhaMappedHumanitiesBundle2027.inquiryConversionTablesByType["과탐"]["0"]], [69.75,64.72,30.75]);
assert.equal(ewhaMappedHumanitiesBundle2027.inquiryConversionMaximaByType["사탐"], 68.78);
assert.equal(ewhaMappedHumanitiesBundle2027.inquiryConversionMaximaByType["과탐"], 69.75);
assert.deepEqual([ewhaMappedHumanitiesBundle2027.koreanHistoryGradePoints[1], ewhaMappedNaturalBundle2027.koreanHistoryGradePoints[4], ewhaMappedNaturalBundle2027.koreanHistoryGradePoints[9]], [10,10,8.5], "이화여대 한국사 등급별 공식 가산점은 총점에 그대로 더함");

const ewhaOfficialExampleScore2027 = {
  korean:119, koreanChoice:"언어와 매체", math:129, mathType:"미적분", englishGrade:2,
  inquiry1:0, inquiry1Percentile:86, inquiry1Type:"사탐",
  inquiry2:0, inquiry2Percentile:92, inquiry2Type:"과탐",
  koreanHistoryGrade:2, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
};
const ewhaHumanitiesOfficialExample2027 = calculateRegularAdmission(ewhaMappedHumanitiesBundle2027, ewhaOfficialExampleScore2027);
assert.ok(Math.abs(ewhaHumanitiesOfficialExample2027.totalScore - 924.03742) < 0.00001, "이화여대 인문계 공식 예시 924.03742 재현");
assert.equal(ewhaHumanitiesOfficialExample2027.calculationVerified, true);
const ewhaNaturalOfficialExample2027 = calculateRegularAdmission(ewhaMappedNaturalBundle2027, {
  ...ewhaOfficialExampleScore2027, inquiry1Type:"과탐", inquiry2Type:"과탐",
});
assert.ok(Math.abs(ewhaNaturalOfficialExample2027.totalScore - 939.92848) < 0.00001, "이화여대 자연계 과탐 6% 가산 공식 예시 939.92848 재현");
assert.equal(ewhaNaturalOfficialExample2027.calculationVerified, true);

const ewhaFuturePharmacyOfficialExample2027 = calculateRegularAdmission(ewhaMappedFuturePharmacyBundle2027, ewhaOfficialExampleScore2027);
assert.ok(Math.abs(ewhaFuturePharmacyOfficialExample2027.totalScore - 926.92807) < 0.00001, "이화여대 미래산업약학 인문·자연 중 높은 점수 공식 예시 926.92807 재현");
assert.equal(ewhaFuturePharmacyOfficialExample2027.calculationVerified, true);
assert.ok(ewhaFuturePharmacyOfficialExample2027.appliedComponents.includes("인문·자연 산식별 한국사 점수 포함 최댓값 선택"));

const ewhaNursingOfficialExample2027 = calculateRegularAdmission(ewhaMappedNursingBundle2027, ewhaOfficialExampleScore2027);
assert.ok(Math.abs(ewhaNursingOfficialExample2027.totalScore - 933.88721) < 0.00001, "이화여대 간호학부 자연계열 과탐 6% 가산·인문/자연 최고점 공식 예시 933.88721 재현");
assert.equal(ewhaNursingOfficialExample2027.calculationVerified, true);

const ewhaFuturePharmacyHumanitiesWins2027 = calculateRegularAdmission(ewhaMappedFuturePharmacyBundle2027, {
  ...ewhaOfficialExampleScore2027, korean:139, math:100, inquiry1Percentile:50, inquiry2Percentile:50, inquiry1Type:"사탐", inquiry2Type:"사탐", englishGrade:9, koreanHistoryGrade:9,
});
const ewhaHumanitiesExpected2027 = ((139/139*30 + 100/139*30 + (50.1/68.78)*20 + 0.68*20)/100)*1000 + 8.5;
assert.ok(Math.abs(ewhaFuturePharmacyHumanitiesWins2027.totalScore - ewhaHumanitiesExpected2027) < 0.00001, "이화여대 미래산업약학은 인문 산식이 더 높을 때 인문 한국사 점수 포함 선택");
assert.equal(ewhaFuturePharmacyHumanitiesWins2027.calculationVerified, true);


const ewhaEducationBenchmarkProfile2027 = {
  ...syntheticProfile,
  desiredMajor: "교육학",
  schoolViolenceStatus: "해당 없음",
  schoolViolenceActionLevels: [],
};
const ewhaEducationRecommendation2027 = recommendationModule.recommendRegular(ewhaEducationBenchmarkProfile2027, [ewhaMappedEducationBundle2027])[0];
assert.ok(ewhaEducationRecommendation2027?.hasComparableBenchmark, "이화여대 교육학과 2026 70% 기준점 연결");
assert.ok(Math.abs(ewhaEducationRecommendation2027.benchmarkGap - (ewhaEducationRecommendation2027.score - 10 - 920.82)) < 0.06, "가산점 제외 1,000점 기본 환산점수로 전년도 70%컷 비교");
assert.ok(ewhaEducationRecommendation2027.reason.includes("가산점 제외 기준"), "비교 기준점의 점수 구성요소를 사용자에게 표시");

const ewhaEducationViolenceRecommendation2027 = recommendationModule.recommendRegular({
  ...ewhaEducationBenchmarkProfile2027,
  schoolViolenceStatus: "조치 있음",
  schoolViolenceActionLevels: [1],
}, [ewhaMappedEducationBundle2027])[0];
assert.equal(ewhaEducationViolenceRecommendation2027.hasComparableBenchmark, false, "학교폭력 감점 적용 시 가산점 제외 기준과 직접 비교하지 않음");
assert.equal(ewhaEducationViolenceRecommendation2027.benchmarkGap, null);
assert.ok(ewhaEducationViolenceRecommendation2027.reason.includes("학교폭력 감점 적용으로 전년도 기본점수 기준과 직접 비교 불가"));

const ewhaMultipleViolencePending2027 = calculateRegularAdmission(ewhaMappedHumanitiesBundle2027, {
  ...ewhaOfficialExampleScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,2],
});
assert.equal(ewhaMultipleViolencePending2027.calculationVerified, false, "이화여대 복수 학교폭력 조치 적용기준 미공개 시 판정 보류");
assert.ok(ewhaMultipleViolencePending2027.missingRules.some((rule) => rule.includes("복수 학교폭력")));

const sookmyungMappedBundleModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sookmyung.ts", import.meta.url)));
const sookmyungMappedBundleRows2027 = sookmyungMappedBundleModule2027.sookmyungAdmissions2027;
const sookmyungMappedActiveBundleRows2027 = sookmyungMappedBundleRows2027.filter((row) => row.recruitmentCount > 0);
assert.equal(sookmyungMappedActiveBundleRows2027.length, 52);
assert.equal(sookmyungMappedActiveBundleRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1056);
assert.deepEqual(["가","나","다"].map((group) => sookmyungMappedActiveBundleRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [648,408,0]);
assert.ok(sookmyungMappedBundleRows2027.every((row) => row.calculationVerified === true && row.inquiryConversionPending === false), "숙명여대 공식 탐구 변환표 반영 후 전체 모집단위 환산식 검증 완료");
assert.ok(sookmyungMappedBundleRows2027.filter((row) => row.inquiryConversionRequired).every((row) => Object.keys(row.inquiryConversionTable ?? {}).length === 101), "숙명여대 탐구 반영 모집단위 전체에 101개 변환점수 적용");
const sookmyungMappedHumanitiesBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-ga-korean");
const sookmyungMappedNaturalBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-ga-chemistry");
const sookmyungMappedSportBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-na-physical-education");
const sookmyungMappedMusicBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-ga-vocal");
const sookmyungMappedDanceBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-ga-dance-conditional");
const sookmyungMappedOrchestraBundle2027 = sookmyungMappedBundleRows2027.find((row) => row.id === "sookmyung-seoul-ga-orchestra");
assert.ok(sookmyungMappedOrchestraBundle2027);
assert.deepEqual([sookmyungMappedOrchestraBundle2027.finalScoreMultiplier, sookmyungMappedOrchestraBundle2027.practicalEvaluationRequired], [300,true], "숙명여대 관현악과는 수능 30% + 실기 70%");
assert.equal(sookmyungMappedOrchestraBundle2027.calculationVerified, true, "관현악과는 탐구 미반영이므로 수능 환산식 검증 완료");
assert.deepEqual([sookmyungMappedOrchestraBundle2027.inquiryWeight, sookmyungMappedOrchestraBundle2027.inquiryConversionRequired, sookmyungMappedOrchestraBundle2027.inquiryConversionPending], [0,false,false], "숙명여대 관현악과는 국어·영어만 반영");
assert.ok(sookmyungMappedHumanitiesBundle2027 && sookmyungMappedNaturalBundle2027 && sookmyungMappedSportBundle2027 && sookmyungMappedMusicBundle2027 && sookmyungMappedDanceBundle2027);
assert.deepEqual([sookmyungMappedHumanitiesBundle2027.koreanWeight, sookmyungMappedHumanitiesBundle2027.mathWeight, sookmyungMappedHumanitiesBundle2027.englishWeight, sookmyungMappedHumanitiesBundle2027.inquiryWeight], [35,25,15,25]);
assert.equal(sookmyungMappedHumanitiesBundle2027.inquiryTypeBonusRate["사탐"], 0.03);
assert.deepEqual([sookmyungMappedNaturalBundle2027.koreanWeight, sookmyungMappedNaturalBundle2027.mathWeight, sookmyungMappedNaturalBundle2027.inquiryWeight], [25,35,25]);
assert.equal(sookmyungMappedNaturalBundle2027.inquiryTypeBonusRate["과탐"], 0.03);
assert.deepEqual([sookmyungMappedSportBundle2027.finalScoreMultiplier, sookmyungMappedSportBundle2027.inquirySubjects, sookmyungMappedSportBundle2027.inquiryAggregation, sookmyungMappedSportBundle2027.practicalEvaluationRequired], [600,1,"best",true]);
assert.deepEqual([sookmyungMappedMusicBundle2027.finalScoreMultiplier, sookmyungMappedMusicBundle2027.inquiryWeight, sookmyungMappedMusicBundle2027.practicalEvaluationRequired], [200,0,true]);
assert.equal(sookmyungMappedMusicBundle2027.calculationVerified, true, "피아노·성악은 탐구 미반영이므로 환산식 검증 완료");
assert.equal(sookmyungMappedOrchestraBundle2027.finalScoreMultiplier, 300);
assert.equal(sookmyungMappedDanceBundle2027.recruitmentCount, 0, "숙명여대 무용과는 미충원 발생 시 선발하는 조건부 0명 행");
assert.equal(sookmyungMappedHumanitiesBundle2027.schoolViolencePenaltyCap, 100);

const seoulBatchRepositoryBundleSource2027 = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
for (const token of ["...skkuAdmissions2027","...ewhaAdmissions2027","...hufsAdmissions2027","...sookmyungAdmissions2027"]) {
  assert.ok(seoulBatchRepositoryBundleSource2027.includes(token), `서울권 정시 저장소 연결 누락: ${token}`);
}


// Exercise mapped Seoul-campus datasets, not only their source-row literals.
// Each university's own official conversion-table status is asserted independently.
const seoulCoreMappedModule2027 = loadTsModule(
  fileURLToPath(new URL("../lib/regular/data2027.ts", import.meta.url)),
  { "./data2027-kookmin": { kookminAdmissions2027: [] }, "./data2027-sogang": { sogangAdmissions2027: sogangAdmissionsRows2027 } },
);
const seoulCoreMappedRows2027 = seoulCoreMappedModule2027.regularAdmissions2027;
const sogangMappedRows2027 = seoulCoreMappedRows2027.filter((row) => row.universityId === "sogang-seoul");
assert.equal(sogangMappedRows2027.length, 23);
assert.equal(sogangMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 623);
assert.deepEqual(["가","나","다"].map((group) => sogangMappedRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [0,513,110]);
assert.ok(sogangMappedRows2027.every((row) => row.calculationVerified === false && row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "서강대 공식 탐구 변환표 연결, 기타 계산 검증은 미완료 상태 유지");
const sogangMappedBusiness2027 = sogangMappedRows2027.find((row) => row.id === "sogang-seoul-business");
const sogangMappedNatural2027 = sogangMappedRows2027.find((row) => row.id === "sogang-seoul-computer-science");
assert.ok(sogangMappedBusiness2027 && sogangMappedNatural2027);
assert.deepEqual([sogangMappedBusiness2027.koreanWeight, sogangMappedBusiness2027.mathWeight, sogangMappedBusiness2027.englishWeight, sogangMappedBusiness2027.inquiryWeight], [110,130,0,60]);
assert.equal(sogangMappedBusiness2027.languageMathMode, "고득점 우선");
assert.equal(sogangMappedBusiness2027.schoolViolenceMultipleActionHandlingRequired, true);
assert.equal(Array.from(sogangMappedBusiness2027.schoolViolenceDisqualificationLevels).join(","), "2,3,4,5,6,7,8,9");
assert.equal(sogangMappedNatural2027.inquiryConversionPending, false);
assert.equal(sogangMappedNatural2027.inquiryConversionTable["100"], 71.50);
const sogangTableProbe2027 = calculateRegularAdmission(sogangMappedBusiness2027, { ...sampleScore, inquiry1Percentile: 93, inquiry2Percentile: 98 });
assert.equal(sogangTableProbe2027.calculationVerified, false, "서강대 학교폭력 복수조치 등 미완료 검증이 남아 최종 확정은 보류");
assert.ok(!sogangTableProbe2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "서강대 공식 탐구 변환표 미등록 경고 해소");

// Guard the major Seoul-campus datasets whose 2027 inquiry conversion tables are not yet published.
// Formula coverage may be checked independently, but no final score may be presented as verified.
const konkukSourceStatus2027 = readFileSync(new URL("../lib/regular/data2027-konkuk.ts", import.meta.url), "utf8");
assert.match(konkukSourceStatus2027, /KONKUK_INQUIRY_NOTICE_SOURCE = "https:\/\/admission[0,30.71]konkuk[0,30.71]ac[0,30.71]kr\/bbs\/admission\/6282\/1215090\/artclView[0,30.71]do\?layout=unknown"/, "건국대 2027 탐구 변환표 공식 공지 경로 기록");
assert.match(konkukSourceStatus2027, /verifiedAt: "2026-12-19"/, "건국대 탐구표 게시 사실 재확인일");
assert.match(konkukSourceStatus2027, /KONKUK_INQUIRY_CONVERSION_2027/, "건국대 공식 탐구통합 변환표 연결");
assert.match(konkukSourceStatus2027, /inquiryConversionPending: false/, "건국대 탐구 변환표 확보 상태 표시");

const konkukRowsWithOfficialTable2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-konkuk.ts", import.meta.url))).konkukAdmissions2027;
assert.equal(konkukRowsWithOfficialTable2027.length, 54, "건국대 2027 일반전형 모집단위 수");
assert.ok(konkukRowsWithOfficialTable2027.every((row) => row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "건국대 전 모집단위 공식 탐구통합 변환표 연결");
const konkukCalculationProbe2027 = calculateRegularAdmission(konkukRowsWithOfficialTable2027.find((row) => row.inquiryWeight > 0), sampleScore);
assert.equal(konkukCalculationProbe2027.calculationVerified, false, "건국대 기타 미확인 요소에 따른 최종 점수 판정 보류");
assert.ok(!konkukCalculationProbe2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "건국대 탐구 변환표 미등록 사유 해소");

const koreaPublishedInquiryRows2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-korea.ts", import.meta.url))).koreaAdmissions2027.filter((row) => row.region === "서울" && row.inquiryConversionRequired === true);
assert.ok(koreaPublishedInquiryRows2027.length > 0, "고려대 서울 탐구 변환표 적용 모집단위 누락");
assert.ok(koreaPublishedInquiryRows2027.every((row) => row.inquiryConversionPending === false), "고려대 서울 2027 공식 탐구 변환표 확보 상태 표시");
assert.ok(koreaPublishedInquiryRows2027.every((row) => Object.values(row.inquiryConversionTablesByType ?? {}).some((table) => Object.keys(table).length === 101)), "고려대 서울 공식 탐구 변환표 101개 백분위 연결");

const publishedHanyangRows2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hanyang.ts", import.meta.url))).hanyangSeoulAdmissions2027
  .filter((row) => row.region === "서울" && row.inquiryConversionRequired === true);
assert.equal(publishedHanyangRows2027.length, 56, "한양대 서울 탐구 반영 일반전형 56개 모집단위 — 탐구 미반영 4개 제외");
assert.ok(publishedHanyangRows2027.every((row) => row.inquiryConversionPending === false &&
  Object.keys(row.inquiryConversionTable ?? {}).length === 101), "한양대 서울 공식 탐구 변환표 4종 반영 완료");
const hanyangPublishedProbe2027 = calculateRegularAdmission(
  publishedHanyangRows2027.find((row) => row.id === "hanyang-seoul-가-mechanical"),
  { ...sampleScore, inquiry1Type: "과탐", inquiry2Type: "과탐" },
);
assert.equal(hanyangPublishedProbe2027.calculationVerified, false, "한양대 학생부·학교폭력 등 미확인 요소로 최종 점수 판정 보류");
assert.ok(!hanyangPublishedProbe2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")),
  "한양대 공식 탐구 변환표 확보로 미등록 사유 해소");

const unpublishedSeoulModules2027 = [
  // 서강대는 2026-12-29 공식 탐구 변환표 3종을 등록해 별도 전수검사에서 검증한다.
  // 성균관대도 2026-12-28 공식 탐구 변환표 등록 완료.
];
for (const [label, relativePath, exportName] of unpublishedSeoulModules2027) {
  const module = loadTsModule(fileURLToPath(new URL(relativePath, import.meta.url)));
  const allRows = module[exportName];
  assert.ok(Array.isArray(allRows) && allRows.length > 0, `${label} 2027 일반 정시 데이터 누락`);
  const rows = allRows.filter((row) => row.region === "서울" && row.inquiryConversionRequired === true);
  assert.ok(rows.length > 0, `${label} 서울캠퍼스 탐구 변환표 적용 모집단위 누락`);
  assert.ok(rows.every((row) => row.inquiryConversionPending === true), `${label} 2027 탐구 변환표 미공개 상태 유지`);
  assert.ok(rows.every((row) => !row.inquiryConversionTable && !row.inquiryConversionTablesByType), `${label} 공식 미공개 탐구 변환표 임의 데이터 입력 금지`);
  const probe = calculateRegularAdmission(rows[0], sampleScore);
  assert.equal(probe.calculationVerified, false, `${label} 2027 탐구 변환표 미공개 상태에서 최종 점수 판정 보류`);
  if (rows[0].calculationVerified === true) {
    assert.equal(probe.formulaVerified, true, `${label} 공식 산식 검토 상태와 지원자 점수 계산 가능 상태를 분리`);
    assert.equal(probe.calculationVerified, false, `${label} 산식 검토가 끝나도 탐구표 미확보 시 최종 계산은 차단`);
  }
  assert.ok(probe.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), `${label} 2027 탐구 변환표 미확보 사유 표시`);
}

const soongsilMappedRows2027 = seoulCoreMappedRows2027.filter((row) => row.universityId === "soongsil-seoul");
assert.equal(soongsilMappedRows2027.length, 43);
assert.equal(soongsilMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1168);
assert.deepEqual(["가","나","다"].map((group) => soongsilMappedRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [433,323,412]);
assert.ok(soongsilMappedRows2027.every((row) => row.calculationVerified === true && row.inquiryConversionPending === false && row.inquirySubjects === 2 && Object.keys(row.inquiryConversionTable ?? {}).length === 101 && row.subjectMaximumScores?.inquiry === 138.48 && row.schoolViolencePenaltyRequired === true && row.schoolViolenceMultipleActionHandlingRequired === true));
assert.match(soongsilSource, /2026[0,30.71]12[0,30.71]11 숭실대 입학처 공개 2027학년도 일반전형 사탐·과탐 통합 변환표/);
assert.equal(soongsilMappedRows2027[0].inquiryConversionTable?.["100"], 69.24, "숭실대 2027 변환표 백분위 100 공식 최고점");
assert.equal(soongsilMappedRows2027[0].inquiryConversionTable?.["90"], 63.53, "숭실대 2027 변환표 백분위 90");
assert.equal(soongsilMappedRows2027[0].inquiryConversionTable?.["0"], 30.53, "숭실대 2027 변환표 백분위 0");
const soongsilMappedHumanities2027 = soongsilMappedRows2027.find((row) => row.id === "soongsil-seoul-korean-language-ga");
const soongsilMappedBusiness2027 = soongsilMappedRows2027.find((row) => row.id === "soongsil-seoul-business-ga");
const soongsilMappedNatural12027 = soongsilMappedRows2027.find((row) => row.id === "soongsil-seoul-math-da");
const soongsilMappedNatural22027 = soongsilMappedRows2027.find((row) => row.id === "soongsil-seoul-information-statistics-da");
const soongsilMappedFreeHumanities2027 = soongsilMappedRows2027.find((row) => row.id === "soongsil-seoul-free-humanities-da");
assert.ok(soongsilMappedHumanities2027 && soongsilMappedBusiness2027 && soongsilMappedNatural12027 && soongsilMappedNatural22027 && soongsilMappedFreeHumanities2027);
assert.deepEqual([soongsilMappedHumanities2027.koreanWeight, soongsilMappedHumanities2027.mathWeight, soongsilMappedHumanities2027.englishWeight, soongsilMappedHumanities2027.inquiryWeight], [35,20,20,25]);
assert.deepEqual([soongsilMappedBusiness2027.koreanWeight, soongsilMappedBusiness2027.mathWeight, soongsilMappedBusiness2027.englishWeight, soongsilMappedBusiness2027.inquiryWeight], [25,35,15,25]);
assert.equal(soongsilMappedBusiness2027.inquiryPercentileBonusRate["사탐"], 0.03);
assert.deepEqual([soongsilMappedNatural12027.mathChoiceBonusRate["미적분"], soongsilMappedNatural12027.inquiryPercentileBonusRate["과탐"]], [0.07,0.03]);
assert.deepEqual([soongsilMappedNatural22027.mathChoiceBonusRate["미적분"], soongsilMappedNatural22027.inquiryPercentileBonusRate["과탐"]], [0.05,0.03]);
assert.deepEqual([soongsilMappedFreeHumanities2027.koreanWeight, soongsilMappedFreeHumanities2027.mathWeight, soongsilMappedFreeHumanities2027.englishWeight, soongsilMappedFreeHumanities2027.inquiryWeight], [30,30,15,25]);
assert.equal(soongsilMappedHumanities2027.koreanHistoryGradePoints[5], -2, "숭실대 한국사 5등급 총점 -2점");
assert.equal(soongsilMappedHumanities2027.koreanHistoryGradePoints[9], -4, "숭실대 한국사 9등급 총점 -4점");
assert.deepEqual([soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[1], soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[3], soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[4], soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[5], soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[6], soongsilMappedHumanities2027.schoolViolencePenaltyByLevel[7]], [0,0,2,2,5,5]);
assert.equal(Array.from(soongsilMappedHumanities2027.schoolViolenceDisqualificationLevels).join(","), "8,9");

const soongsilProbeScore2027 = {
  ...sampleScore, koreanChoice:"화법과 작문", mathType:"확률과통계",
  inquiryType:"사탐", inquiry1Type:"사탐", inquiry2Type:"사탐",
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
};
const soongsilVerifiedProbe2027 = calculateRegularAdmission(soongsilMappedHumanities2027, soongsilProbeScore2027);
assert.equal(soongsilVerifiedProbe2027.calculationVerified, true, "숭실대 공개 탐구 변환표 포함 공식 수능 산식 검증");
const soongsilHistoryFour2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, koreanHistoryGrade:4 });
const soongsilHistoryFive2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, koreanHistoryGrade:5 });
assert.ok(Math.abs((soongsilHistoryFour2027.totalScore - soongsilHistoryFive2027.totalScore) - 2) < 1e-9, "숭실대 한국사 5등급 총점 -2점 적용");
const soongsilViolenceFour2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4] });
const soongsilViolenceSix2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[6] });
assert.ok(Math.abs((soongsilVerifiedProbe2027.totalScore - soongsilViolenceFour2027.totalScore) - 2) < 1e-9, "숭실대 학교폭력 4호 2점 감점");
assert.ok(Math.abs((soongsilVerifiedProbe2027.totalScore - soongsilViolenceSix2027.totalScore) - 5) < 1e-9, "숭실대 학교폭력 6호 5점 감점");
const soongsilViolenceMultiple2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4,6] });
assert.equal(soongsilViolenceMultiple2027.calculationVerified, false, "숭실대 복수 학교폭력 조치 누적 기준 미공개 시 최종 계산 보류");
assert.ok(soongsilViolenceMultiple2027.missingRules.some((rule) => rule.includes("복수 학교폭력")));
const soongsilViolenceDisqualified2027 = calculateRegularAdmission(soongsilMappedHumanities2027, { ...soongsilProbeScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[8] });
assert.equal(soongsilViolenceDisqualified2027.disqualified, true, "숭실대 학교폭력 8~9호 부적격");

const seoulExtraMappedModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url)));
const seoulExtraMappedRows2027 = seoulExtraMappedModule2027.regularAdmissions2027SeoulExtra;
const getSeoulExtraRows2027 = (universityId) => seoulExtraMappedRows2027.filter((row) => row.universityId === universityId);
const assertSeoulExtraTotals2027 = (universityId, count, total, groups) => {
  const rows = getSeoulExtraRows2027(universityId);
  assert.equal(rows.length, count, universityId + " mapped 모집단위 수");
  assert.equal(rows.reduce((sum, row) => sum + row.recruitmentCount, 0), total, universityId + " mapped 모집인원");
  assert.deepEqual(["가","나","다"].map((group) => rows.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), groups, universityId + " 군별 모집인원");
  assert.ok(rows.every((row) => row.region === "서울"), universityId + " 서울캠퍼스 범위");
  assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, universityId + " 모집단위 ID 중복 금지");
  return rows;
};

const kwangwoonMappedRows2027 = assertSeoulExtraTotals2027("kwangwoon-seoul",31,700,[164,111,425]);
assert.ok(kwangwoonMappedRows2027.every((row) => row.calculationVerified === true && row.inquiryConversionPending === false));
assert.ok(kwangwoonMappedRows2027.every((row) => row.inquiryConversionTable?.["100"] === 69.24 && row.inquiryConversionTable?.["99"] === 68.44 && row.inquiryConversionTable?.["80"] === 60.27 && row.inquiryConversionTable?.["0"] === 30.71 && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "광운대 일반학생전형 사탐·과탐 변환표 101개 공식값");
assert.ok(kwangwoonMappedRows2027.every((row) => row.schoolViolenceMultipleActionHandlingRequired === false && row.schoolViolencePenaltyByLevel[1] === 3 && row.schoolViolencePenaltyByLevel[4] === 30 && row.schoolViolencePenaltyByLevel[6] === 50 && row.schoolViolenceDisqualificationLevels.includes(8)), "광운대 일반학생전형 학교폭력 누적 감점·결격 기준");
assert.ok(kwangwoonMappedRows2027.every((row) => row.schoolViolencePenaltyNote.includes("일반학생전형")), "광운대 학교폭력 안내는 일반학생전형으로 범위 한정");
assert.ok(kwangwoonMappedRows2027.every((row) => row.verifiedAt === "2026-12-21" && row.inquiryConversionSourceUrl === "https://iphak.kw.ac.kr/help/notice_view.php?bn=45044"), "광운대 공식 탐구 변환표 공지 및 원문 대조 기록");
const kwangwoonMappedHumanities2027 = kwangwoonMappedRows2027.find((row) => row.id === "kwangwoon-seoul-na-korean");
const kwangwoonMappedNatural2027 = kwangwoonMappedRows2027.find((row) => row.id === "kwangwoon-seoul-da-autonomous-natural");
const kwangwoonMappedSports2027 = kwangwoonMappedRows2027.find((row) => row.id === "kwangwoon-seoul-da-sports");
assert.ok(kwangwoonMappedHumanities2027 && kwangwoonMappedNatural2027 && kwangwoonMappedSports2027);
assert.deepEqual([kwangwoonMappedHumanities2027.koreanWeight, kwangwoonMappedHumanities2027.mathWeight, kwangwoonMappedHumanities2027.englishWeight, kwangwoonMappedHumanities2027.inquiryWeight], [30,25,20,25]);
assert.equal(kwangwoonMappedHumanities2027.englishMaximumScore, 200);
assert.equal(kwangwoonMappedNatural2027.mathChoiceBonusRate["미적분"], 0.03);
assert.equal(kwangwoonMappedNatural2027.inquiryTypeBonusRate["과탐"], 0.03);
assert.deepEqual([kwangwoonMappedSports2027.koreanWeight, kwangwoonMappedSports2027.mathWeight, kwangwoonMappedSports2027.englishWeight, kwangwoonMappedSports2027.inquiryWeight, kwangwoonMappedSports2027.studentRecordWeight, kwangwoonMappedSports2027.practicalEvaluationRequired, kwangwoonMappedSports2027.finalScoreMultiplier], [40,0,30,30,30,true,400]);
assert.equal(kwangwoonMappedSports2027.inquirySubjects, 2, "광운대 스포츠융합과학과 탐구 2과목 반영");
const kwangwoonRegularPending2027 = calculateRegularAdmission(kwangwoonMappedHumanities2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5, schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
});
assert.equal(kwangwoonRegularPending2027.calculationVerified, true, "광운대 일반 모집단위는 공식 탐구 변환표 반영 후 환산 가능");
assert.ok(!kwangwoonRegularPending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")));
const kwangwoonSportsPending2027 = calculateRegularAdmission(kwangwoonMappedSports2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(kwangwoonSportsPending2027.calculationVerified, false, "광운대 스포츠융합과학과는 수능 400점 환산식 검증과 학생부·실기 입력 대기를 분리");
assert.ok(!kwangwoonSportsPending2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")));
assert.ok(kwangwoonSportsPending2027.missingRules.some((rule) => rule.includes("실기평가 점수 미입력")));
assert.ok(kwangwoonSportsPending2027.missingRules.some((rule) => rule.includes("학생부 성적 미입력")));

const kwangwoonViolenceBase2027 = calculateRegularAdmission(
  { ...kwangwoonMappedHumanities2027, schoolViolencePenaltyRequired:false },
  { ...sampleScore, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[] },
);
const kwangwoonViolenceMultiple2027 = calculateRegularAdmission(
  kwangwoonMappedHumanities2027,
  { ...sampleScore, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[4,6] },
);
assert.ok(
  Math.abs((kwangwoonViolenceBase2027.totalScore - kwangwoonViolenceMultiple2027.totalScore) - 80) < 1e-9,
  "광운대 일반학생전형 복수 학교폭력 4호·6호는 30점+50점 누적 감점",
);

const sangmyungMappedRows2027 = assertSeoulExtraTotals2027("sangmyung-seoul",29,489,[0,489,0]);
assert.ok(sangmyungMappedRows2027.filter((row) => row.id !== "sangmyung-seoul-animation").every((row) => row.calculationVerified === true));
assert.equal(sangmyungMappedRows2027.find((row) => row.id === "sangmyung-seoul-animation").calculationVerified, false, "상명대 애니메이션 산식 상충으로 계산 검증 보류");
const sangmyungMappedHumanities2027 = sangmyungMappedRows2027.find((row) => row.id === "sangmyung-seoul-free-humanities");
const sangmyungMappedNatural2027 = sangmyungMappedRows2027.find((row) => row.id === "sangmyung-seoul-free-science");
const sangmyungMappedAnimation2027 = sangmyungMappedRows2027.find((row) => row.id === "sangmyung-seoul-animation");
assert.ok(sangmyungMappedHumanities2027 && sangmyungMappedNatural2027 && sangmyungMappedAnimation2027);
assert.deepEqual([sangmyungMappedHumanities2027.koreanWeight, sangmyungMappedHumanities2027.mathWeight, sangmyungMappedHumanities2027.englishWeight, sangmyungMappedHumanities2027.inquiryWeight], [35,25,20,20]);
assert.deepEqual([sangmyungMappedNatural2027.mathChoiceBonusRate["미적분"], sangmyungMappedNatural2027.inquiryTypeBonusRate["과탐"]], [0.10,0.05]);
assert.equal(sangmyungMappedAnimation2027.mathChoiceBonusRequired, false);
assert.equal(sangmyungMappedHumanities2027.schoolViolencePenaltyCap, 10);
assert.equal(sangmyungMappedAnimation2027.practicalEvaluationRequired, true, "상명대 애니메이션전공은 실기전형");
assert.equal(sangmyungMappedAnimation2027.finalScoreMultiplier, 1000, "상명대 애니메이션은 전형요소 비율 상충으로 임시 점수 기준만 보존");
assert.deepEqual(Array.from(sangmyungMappedAnimation2027.topAreaWeights.areas), ["korean","math","english"]);
assert.equal(sangmyungMappedAnimation2027.topAreaWeights.count, 2);
assert.equal(sangmyungMappedAnimation2027.topAreaWeights.weight, 40);
assert.equal(sangmyungMappedRows2027.filter((row) => !row.practicalEvaluationRequired).reduce((sum,row)=>sum+row.recruitmentCount,0), 480, "상명대 행별 확정 수능전형 480명");
assert.equal(sangmyungMappedRows2027.filter((row) => row.practicalEvaluationRequired).reduce((sum,row)=>sum+row.recruitmentCount,0), 9, "상명대 애니메이션 실기전형 9명");
const sangmyungConditional2027 = seoulExtraMappedRows2027.find((row) => row.department.includes("국가안보학과"));
assert.equal(sangmyungConditional2027.recruitmentCount, 0, "상명대 국가안보학과 이월 인원은 미확정으로 보류");
const sangmyungNaturalExample2027 = calculateRegularAdmission(sangmyungMappedNatural2027, {
  korean:0, koreanPercentile:88, math:0, mathPercentile:90, englishGrade:1,
  inquiry1:0, inquiry1Percentile:86, inquiry2:0, inquiry2Percentile:86,
  inquiry1Type:"과탐", inquiry2Type:"과탐", mathType:"미적분", koreanHistoryGrade:1,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.ok(Math.abs(sangmyungNaturalExample2027.totalScore - 957.1) < 1e-9, "상명대 공식 자연계열 예시 957.100점과 일치");
assert.equal(sangmyungNaturalExample2027.calculationVerified, true);
const sangmyungViolenceExample2027 = calculateRegularAdmission(sangmyungMappedNatural2027, {
  korean:0, koreanPercentile:88, math:0, mathPercentile:90, englishGrade:1,
  inquiry1:0, inquiry1Percentile:86, inquiry2:0, inquiry2Percentile:86,
  inquiry1Type:"과탐", inquiry2Type:"과탐", mathType:"미적분", koreanHistoryGrade:1,
  schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[5,8],
});
assert.ok(Math.abs(sangmyungViolenceExample2027.totalScore - 947.1) < 1e-9, "상명대 학교폭력 누적 감점은 최대 10점 상한 적용");
const sangmyungAnimationPending2027 = calculateRegularAdmission(sangmyungMappedAnimation2027, {
  korean:0, koreanPercentile:88, math:0, mathPercentile:90, englishGrade:1,
  inquiry1:0, inquiry1Percentile:86, inquiry2:0, inquiry2Percentile:90,
  koreanHistoryGrade:1, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(sangmyungAnimationPending2027.formulaVerified, false, "상명대 애니메이션 공식표와 산출 예시 상충으로 산식 검증 보류");
assert.equal(sangmyungAnimationPending2027.calculationVerified, false, "상명대 애니메이션 실기점수 입력 전 최종 계산 보류");
assert.ok(sangmyungAnimationPending2027.missingRules.some((rule) => rule.includes("실기")));


const dongdukMappedRows2027 = assertSeoulExtraTotals2027("dongduk-seoul",7,328,[160,168,0]);
assert.ok(dongdukMappedRows2027.every((row) => row.calculationVerified === true));
const dongdukMappedPharmacy2027 = dongdukMappedRows2027.find((row) => row.id === "dongduk-seoul-ga-pharmacy");
const dongdukMappedStandard2027 = dongdukMappedRows2027.find((row) => row.id === "dongduk-seoul-na-humanities-social-culture");
assert.ok(dongdukMappedPharmacy2027 && dongdukMappedStandard2027);
assert.deepEqual([dongdukMappedPharmacy2027.koreanWeight, dongdukMappedPharmacy2027.mathWeight, dongdukMappedPharmacy2027.inquirySubjects, dongdukMappedPharmacy2027.inquiryAggregation], [25,35,2,"mean"]);
assert.equal(dongdukMappedPharmacy2027.inquiryBonusRequiresSameType, "과탐");
assert.equal(dongdukMappedStandard2027.languageMathMode, "고득점 우선");
assert.equal(dongdukMappedStandard2027.inquiryAggregation, "best");
assert.equal(dongdukMappedStandard2027.schoolViolenceMultipleActionHandlingRequired, true);
assert.ok(dongdukMappedRows2027.every((row) => row.verifiedAt === "2026-12-15"), "동덕여대 2027 일반 정시 공식 공지 재확인일");

const myongjiMappedRows2027 = assertSeoulExtraTotals2027("myongji-seoul",6,428,[150,196,82]);
const myongjiMappedHumanities2027 = myongjiMappedRows2027.find((row) => row.id === "myongji-seoul-ga-autonomous-humanities");
const myongjiMappedNatural2027 = myongjiMappedRows2027.find((row) => row.id === "myongji-seoul-da-ai-software-college");
assert.ok(myongjiMappedHumanities2027 && myongjiMappedNatural2027);
assert.deepEqual([myongjiMappedHumanities2027.koreanWeight, myongjiMappedHumanities2027.mathWeight, myongjiMappedHumanities2027.englishWeight, myongjiMappedHumanities2027.inquiryWeight], [35,25,20,20]);
assert.deepEqual([myongjiMappedNatural2027.koreanWeight, myongjiMappedNatural2027.mathWeight, myongjiMappedNatural2027.inquiryTypeBonusRate["과탐"]], [25,35,0.10]);
assert.equal(myongjiMappedNatural2027.calculationVerified, true);

const sungshinMappedRows2027 = assertSeoulExtraTotals2027("sungshin-seoul",51,721,[411,274,36]);
const sungshinMappedMath2027 = sungshinMappedRows2027.find((row) => row.id === "sungshin-seoul-ga-math-fintech");
const sungshinMappedNursingHuman2027 = sungshinMappedRows2027.find((row) => row.id === "sungshin-seoul-ga-nursing-human");
const sungshinMappedNursing2027 = sungshinMappedRows2027.find((row) => row.id === "sungshin-seoul-ga-nursing-natural");
const sungshinMappedArt2027 = sungshinMappedRows2027.find((row) => row.id === "sungshin-seoul-na-craft");
assert.ok(sungshinMappedMath2027 && sungshinMappedNursingHuman2027 && sungshinMappedNursing2027 && sungshinMappedArt2027);
assert.equal(sungshinMappedMath2027.calculationVerified, true);
assert.deepEqual([sungshinMappedMath2027.koreanWeight, sungshinMappedMath2027.mathWeight, sungshinMappedMath2027.englishWeight, sungshinMappedMath2027.inquiryWeight], [20,30,20,30]);
assert.equal(sungshinMappedMath2027.inquiryTopSubjectBonusRate, 0.10);
assert.equal(sungshinMappedNursingHuman2027.calculationVerified, true);
assert.equal(JSON.stringify(sungshinMappedNursingHuman2027.requiredInquiryTypeCombinations), JSON.stringify([["사탐","사탐"],["사탐","과탐"]]));
const sungshinNursingHumanValid2027 = calculateRegularAdmission(sungshinMappedNursingHuman2027, {
  ...sampleScore, inquiry1Type:"사탐", inquiry2Type:"과탐", schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(sungshinNursingHumanValid2027.disqualified, false, "성신여대 간호학과 인문 사탐·과탐 조합 허용");
assert.equal(sungshinNursingHumanValid2027.calculationVerified, true, "성신여대 간호학과 인문 허용 탐구 조합 자동검증");
const sungshinNursingHumanInvalid2027 = calculateRegularAdmission(sungshinMappedNursingHuman2027, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐",
});
assert.equal(sungshinNursingHumanInvalid2027.disqualified, true, "성신여대 간호학과 인문 과탐·과탐 조합 지원 불가");
assert.equal(JSON.stringify(sungshinMappedNursing2027.requiredInquiryTypeCombinations), JSON.stringify([["과탐","과탐"]]));
const sungshinNursingNaturalValid2027 = calculateRegularAdmission(sungshinMappedNursing2027, {
  ...sampleScore, inquiry1Type:"과탐", inquiry2Type:"과탐", schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(sungshinNursingNaturalValid2027.calculationVerified, true, "성신여대 간호학과 자연 과탐 2과목 자동검증");
const sungshinNursingNaturalInvalid2027 = calculateRegularAdmission(sungshinMappedNursing2027, {
  ...sampleScore, inquiry1Type:"사탐", inquiry2Type:"과탐",
});
assert.equal(sungshinNursingNaturalInvalid2027.disqualified, true, "성신여대 간호학과 자연 사탐 혼합 조합 지원 불가");
assert.deepEqual([sungshinMappedArt2027.finalScoreMultiplier, sungshinMappedArt2027.practicalEvaluationRequired], [275,true]);
const sungshinPracticalRows2027 = sungshinMappedRows2027.filter((row) => row.practicalEvaluationRequired === true);
assert.ok(sungshinPracticalRows2027.length > 0);
assert.ok(sungshinPracticalRows2027.every((row) => row.calculationVerified === true), "성신여대 실기 모집단위도 수능 환산식은 검증 완료");
const sungshinPracticalFormulaResult2027 = calculateRegularAdmission(sungshinMappedArt2027, {
  ...sampleScore, schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(sungshinPracticalFormulaResult2027.calculationVerified, false, "성신여대 실기점수 미입력 시 최종 계산은 계속 보류");
assert.equal(sungshinPracticalFormulaResult2027.formulaVerified, true, "성신여대 수능 환산식 검증 상태는 실기 입력과 분리");
assert.ok(sungshinPracticalFormulaResult2027.missingRules.some((rule) => rule.includes("실기")));

const hansungMappedRows2027 = seoulExtraMappedModule2027.hansungAdmissions2027;
assert.equal(hansungMappedRows2027.length, 18);
assert.equal(hansungMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 507);
assert.deepEqual(["가","나","다"].map((group) => hansungMappedRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [247,75,185]);
const hansungMappedEngineering2027 = hansungMappedRows2027.find((row) => row.id === "hansung-seoul-ga-it-engineering");
const hansungMappedPractical2027 = hansungMappedRows2027.find((row) => row.id === "hansung-seoul-da-painting-oriental");
assert.ok(hansungMappedEngineering2027 && hansungMappedPractical2027);
assert.deepEqual([hansungMappedEngineering2027.koreanWeight, hansungMappedEngineering2027.mathWeight, hansungMappedEngineering2027.englishWeight, hansungMappedEngineering2027.inquiryWeight], [25,35,20,20]);
assert.equal(hansungMappedEngineering2027.calculationVerified, true);
assert.deepEqual([hansungMappedPractical2027.finalScoreMultiplier, hansungMappedPractical2027.practicalEvaluationRequired], [300,true]);
assert.equal(hansungMappedPractical2027.calculationVerified, true, "한성대 실기전형도 수능 환산식 자체는 검증 완료");

const duksungMappedRows2027 = seoulExtraMappedModule2027.duksungAdmissions2027;
assert.equal(duksungMappedRows2027.length, 10);
assert.equal(duksungMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 484);
assert.deepEqual(["가","나","다"].map((group) => duksungMappedRows2027.filter((row) => row.group === group).reduce((sum, row) => sum + row.recruitmentCount, 0)), [159,225,100]);
const duksungMappedScience2027 = duksungMappedRows2027.find((row) => row.id === "duksung-seoul-ga-science-technology");
const duksungMappedPharmacy2027 = duksungMappedRows2027.find((row) => row.id === "duksung-seoul-ga-pharmacy");
const duksungMappedArts2027 = duksungMappedRows2027.find((row) => row.id === "duksung-seoul-na-art");
const duksungMappedSports2027 = duksungMappedRows2027.find((row) => row.id === "duksung-seoul-na-sports");
assert.ok(duksungMappedScience2027 && duksungMappedPharmacy2027 && duksungMappedArts2027 && duksungMappedSports2027);
assert.equal(duksungMappedScience2027.calculationVerified, true);
assert.deepEqual([duksungMappedPharmacy2027.koreanWeight, duksungMappedPharmacy2027.mathWeight, duksungMappedPharmacy2027.inquiryWeight, duksungMappedPharmacy2027.inquiryWeightedAreaBonusRate], [25,30,25,0.2]);
assert.equal(duksungMappedArts2027.practicalEvaluationRequired, true);
assert.equal(duksungMappedSports2027.practicalEvaluationRequired, true);
const duksungMappedFreeMajor2027 = duksungMappedRows2027.find((row) => row.id === "duksung-seoul-da-free-major");
assert.ok(duksungMappedFreeMajor2027);
assert.deepEqual([duksungMappedFreeMajor2027.finalScoreMultiplier, duksungMappedFreeMajor2027.studentRecordWeight, duksungMappedFreeMajor2027.calculationVerified], [900,10,true]);
const duksungFreeMajorPending2027 = calculateRegularAdmission(duksungMappedFreeMajor2027, {
  ...sampleScore, englishGrade: 2, koreanHistoryGrade: 5,
});
assert.equal(duksungFreeMajorPending2027.calculationVerified, false, "덕성여대 자유전공은 수능 900점 공식식 검증과 학생부 100점 입력 대기를 분리");
assert.ok(duksungFreeMajorPending2027.missingRules.some((rule) => rule.includes("학생부 반영 점수 미입력")));
assert.equal(duksungMappedPharmacy2027.schoolViolencePenaltyByLevel[7], 400);

const khuSeoulAuditModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-khu-seoul.ts", import.meta.url)), khuInquiryModuleStubs2027);
const khuSeoulAuditRows2027 = khuSeoulAuditModule2027.khuSeoulAdmissions2027;
assert.equal(khuSeoulAuditRows2027.length, 42, "경희대 서울 2027 일반 정시 모집단위 42개");
assert.equal(khuSeoulAuditRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1057, "경희대 서울 2027 일반 정시 모집인원 1,057명");
assert.deepEqual(khuSeoulAuditRows2027.reduce((totals, row) => { totals[row.group] += row.recruitmentCount; return totals; }, { 가:0, 나:0 }), { 가:845, 나:212 }, "경희대 서울 모집군별 일반 정시 인원");
assert.deepEqual(khuSeoulAuditRows2027.reduce((totals, row) => { const type = row.practicalEvaluationRequired ? "arts-practical" : row.majorGroup === "사회·상경" ? "social" : row.majorGroup === "인문·어문" ? "humanities" : row.majorGroup === "자연·공학" ? "natural" : "unclassified"; totals[type] = (totals[type] ?? 0) + row.recruitmentCount; return totals; }, {}), { social:467, humanities:107, natural:316, "arts-practical":167 }, "경희대 서울 수능위주·실기위주 모집유형 인원");
assert.ok(khuSeoulAuditRows2027.every((row) => row.calculationVerified === true && row.inquiryConversionPending === false), "경희대 서울 수능 산식 공식 환산 검증 및 탐구 변환표 등록");
assert.ok(khuSeoulAuditRows2027.every((row) => row.verifiedAt === "2026-12-22"), "경희대 서울 2027 공식 모집단위·인원 재대조일");
assert.ok(khuSeoulAuditRows2027.every((row) => row.inquiryConversionSourceUrl?.includes("iphak.khu.ac.kr/file/download.do") && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "경희대 서울 전 모집단위에 공식 탐구 변환표 101개 연결");
assert.deepEqual([khuSeoulAuditRows2027[0].inquiryConversionTable?.["100"], khuSeoulAuditRows2027[0].inquiryConversionTable?.["99"], khuSeoulAuditRows2027[0].inquiryConversionTable?.["93"], khuSeoulAuditRows2027[0].inquiryConversionTable?.["58"], khuSeoulAuditRows2027[0].inquiryConversionTable?.["0"]], [69.24,68.44,64.82,52.75,30.53], "경희대 공식 PDF 주요 구간 값");
const khuInquiryValues2027 = Array.from({length:101}, (_, index) => khuSeoulAuditRows2027[0].inquiryConversionTable?.[String(100-index)]);
assert.ok(khuInquiryValues2027.every((value, index) => typeof value === "number" && Number.isFinite(value) && (index === 0 || value <= khuInquiryValues2027[index-1])), "경희대 탐구 변환표 101개 유효성·단조감소 검증");
assert.equal(khuSeoulAuditRows2027.find((row) => row.majorGroup === "자연·공학")?.inquiryTypeBonusPerSubject?.["과탐"], 4, "경희대 자연계열 과탐 과목당 4점 가산");
const khuArtsRow2027 = khuSeoulAuditRows2027.find((row) => row.practicalEvaluationRequired);
assert.ok(khuArtsRow2027, "경희대 예술체육 실기 모집단위 확인");
assert.equal(khuArtsRow2027.inquiryAggregation, "best", "경희대 예술체육은 두 탐구 중 백분위 우수 1과목 반영");
const khuArtsBestProbe2027 = calculateRegularAdmission(khuArtsRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:80, inquiry2Percentile:95,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
const khuArtsBestProbeSwapped2027 = calculateRegularAdmission(khuArtsRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:95, inquiry2Percentile:80,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
const khuArtsLowOnlyProbe2027 = calculateRegularAdmission(khuArtsRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:80, inquiry2Percentile:80,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
assert.ok(Math.abs(khuArtsBestProbe2027.baseScore-khuArtsBestProbeSwapped2027.baseScore)<1e-9, "경희대 예체능은 탐구 입력 순서와 무관하게 높은 백분위 1과목 선택");
assert.ok(khuArtsBestProbe2027.baseScore>khuArtsLowOnlyProbe2027.baseScore, "경희대 예체능은 높은 탐구 백분위 95를 선택");
const khuSocialRow2027 = khuSeoulAuditRows2027.find((row) => row.majorGroup === "사회·상경" && row.practicalEvaluationRequired !== true);
const khuOfficialWorkbookProbe2027 = calculateRegularAdmission(khuSocialRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:93, inquiry2Percentile:98,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
assert.ok(Math.abs(khuOfficialWorkbookProbe2027.baseScore - 379.425) < 1e-9, "경희대 공식 엑셀 사회계열 예시 환산점수 379.425 일치");

const khuHumanitiesRow2027 = khuSeoulAuditRows2027.find((row) => row.majorGroup === "인문·어문" && row.practicalEvaluationRequired !== true);
const khuNaturalRow2027 = khuSeoulAuditRows2027.find((row) => row.majorGroup === "자연·공학" && row.practicalEvaluationRequired !== true);
assert.ok(khuHumanitiesRow2027 && khuNaturalRow2027, "경희대 인문·자연 대표 모집단위 확인");
const khuHumanitiesFormulaProbe2027 = calculateRegularAdmission(khuHumanitiesRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:93, inquiry2Percentile:98,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
assert.ok(Math.abs(khuHumanitiesFormulaProbe2027.baseScore - 380.2125) < 1e-9, "경희대 인문계열 국어40·수학25·탐구35 환산식 검산");
const khuNaturalFormulaProbe2027 = calculateRegularAdmission(khuNaturalRow2027, {
  ...sampleScore, korean:123, math:125, inquiry1Percentile:93, inquiry2Percentile:98,
  inquiry1Type:"과탐", inquiry2Type:"과탐", inquiryType:"과탐", englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[]
});
assert.ok(Math.abs(khuNaturalFormulaProbe2027.baseScore - 389.5125) < 1e-9, `경희대 자연계열 환산식 검산: actual=${khuNaturalFormulaProbe2027.baseScore}, inquiry=${khuNaturalFormulaProbe2027.inquiryScore}, applied=${khuNaturalFormulaProbe2027.appliedComponents?.join("|")}`);

// KHU Seoul: the verified CSAT formula is finalizable only when every personal condition is resolved.
const khuNoActionReadyScore2027 = {
  ...sampleScore,
  korean:123, math:125, inquiry1Percentile:93, inquiry2Percentile:98,
  inquiry1Type:"사탐", inquiry2Type:"사탐", inquiryType:"사탐",
  englishGrade:2, koreanHistoryGrade:2,
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
};
const khuNoActionReadyProbe2027 = calculateRegularAdmission(khuSocialRow2027, khuNoActionReadyScore2027);
assert.equal(khuNoActionReadyProbe2027.formulaVerified, true, "경희대 사회계열 공식 환산식 검증 상태");
assert.equal(khuNoActionReadyProbe2027.calculationVerified, true, "경희대 사회계열 필수 입력 완료 시 최종 환산 가능");
assert.equal(khuNoActionReadyProbe2027.missingRules.length, 0, "경희대 사회계열 필수 조건 충족 시 미확정 규칙 없음");

const khuViolenceUnknownProbe2027 = calculateRegularAdmission(khuSocialRow2027, {
  ...khuNoActionReadyScore2027, schoolViolenceStatus:"미확인", schoolViolenceActionLevels:[],
});
assert.equal(khuViolenceUnknownProbe2027.calculationVerified, false, "경희대 학교폭력 해당 여부 미확인 시 최종 환산 차단");
assert.ok(khuViolenceUnknownProbe2027.missingRules.some((rule) => rule.includes("학교폭력 조치사항 해당 여부 입력 필요")));

const khuViolenceMultipleProbe2027 = calculateRegularAdmission(khuSocialRow2027, {
  ...khuNoActionReadyScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[1,4],
});
assert.equal(khuViolenceMultipleProbe2027.calculationVerified, false, "경희대 복수 학교폭력 조치 기준 미확정 시 최종 환산 차단");
assert.ok(khuViolenceMultipleProbe2027.missingRules.some((rule) => rule.includes("복수 학교폭력 조치")));

const khuViolenceDisqualificationProbe2027 = calculateRegularAdmission(khuSocialRow2027, {
  ...khuNoActionReadyScore2027, schoolViolenceStatus:"조치 있음", schoolViolenceActionLevels:[9],
});
assert.equal(khuViolenceDisqualificationProbe2027.disqualified, true, "경희대 학교폭력 9호 지원 결격");
assert.equal(khuViolenceDisqualificationProbe2027.calculationVerified, false, "경희대 학교폭력 9호 결격 시 최종 환산 불가");

const khuArtsNoPracticalProbe2027 = calculateRegularAdmission(khuArtsRow2027, khuNoActionReadyScore2027);
assert.equal(khuArtsNoPracticalProbe2027.formulaVerified, true, "경희대 예체능 수능 산식 검증 상태");
assert.equal(khuArtsNoPracticalProbe2027.calculationVerified, false, "경희대 실기점수 미입력 시 예체능 최종 환산 차단");
assert.ok(khuArtsNoPracticalProbe2027.missingRules.includes(khuArtsRow2027.practicalEvaluationNote), "경희대 예체능은 해당 모집단위의 공식 실기 유의사항을 미입력 규칙으로 반환");



const khuInternationalAuditModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-khu-international.ts", import.meta.url)), khuInquiryModuleStubs2027);
const khuInternationalAuditRows2027 = khuInternationalAuditModule2027.khuInternationalAdmissions2027;
assert.equal(khuInternationalAuditRows2027.length, 49, "경희대 국제 2027 일반 정시 모집단위 49개");
assert.ok(khuInternationalAuditRows2027.every((row) => row.calculationVerified === false && row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "경희대 국제 탐구표 반영 및 별도 미검증 항목으로 최종 판정 보류");
assert.ok(khuInternationalAuditRows2027.every((row) => row.verifiedAt === "2026-12-21"), "경희대 국제캠퍼스 공식 변환표 전수 대조일");
assert.equal(khuInternationalAuditRows2027.find((row) => row.key === undefined && row.department === "자유전공학부")?.inquiryTypeBonusRequired, false, "경희대 국제 자유전공학부 과탐 가산점 제외");
const khuInquiryProbe2027 = calculateRegularAdmission(khuSeoulAuditRows2027.find((row) => row.inquiryConversionRequired), sampleScore);
assert.ok(!khuInquiryProbe2027.missingRules.some((rule) => rule.includes("탐구 변환표준점수표 미등록")), "경희대 공식 탐구 변환표 연결 후 미등록 오류 제거");
assert.equal(khuInquiryProbe2027.calculationVerified, false, "경희대 탐구표 공개만으로 학교폭력 등 미검증 요소를 통과 처리하지 않음");

const seoulBatchMappedModuleForWeightAudit2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-seoul-batch.ts", import.meta.url)));
const practicalWeightAuditRows2027 = [
  ...konkukMappedBundleRows2027.filter((row) => row.practicalEvaluationRequired === true),
  ...duksungMappedRows2027.filter((row) => row.practicalEvaluationRequired === true),
  ...seoulBatchMappedModuleForWeightAudit2027.gangseoAdmissions2027.filter((row) => row.practicalEvaluationRequired === true),
];
assert.equal(practicalWeightAuditRows2027.length, 15, "건국대 12개·덕성여대 2개·강서대 1개 실기 모집단위 배점 감사 대상 15개");
assert.deepEqual(
  practicalWeightAuditRows2027.reduce((counts, row) => {
    counts[row.universityId] = (counts[row.universityId] ?? 0) + 1;
    return counts;
  }, {}),
  { "konkuk-seoul": 12, "duksung-seoul": 2, "gangseo-seoul": 1 },
  "배점 감사 15건은 건국대 12개·덕성여대 2개·강서대 1개로 정확히 구성되어야 함",
);


const hasInvalidPercentageWeightTotal2027 = (item) => {
  if ((item.calculationMode ?? "weighted-average") === "weighted-sum-with-additive-bonuses") return false;
  if (item.practicalEvaluationRequired === true &&
      [item.koreanWeight, item.mathWeight, item.englishWeight, item.inquiryWeight].every((weight) => weight === 0)) return false;
  if (item.rankedAreaWeights != null) {
    return item.rankedAreaWeights.length === 0 ||
      Math.abs(item.rankedAreaWeights.reduce((sum, weight) => sum + weight, 0) - 100) > 0.1;
  }
  if (item.topAreaWeights) {
    const config = item.topAreaWeights;
    const fixedAreas = config.fixedAreas ?? [];
    const selected = new Set(config.areas);
    const fixedNames = new Set(fixedAreas.map((fixed) => fixed.area));
    const ordinaryWeights = {
      korean: item.koreanWeight, math: item.mathWeight,
      english: item.englishWeight, inquiry: item.inquiryWeight,
    };
    const remaining = Object.entries(ordinaryWeights)
      .filter(([area]) => !selected.has(area) && !fixedNames.has(area))
      .reduce((sum, [, weight]) => sum + weight, 0);
    const effective = fixedAreas.reduce((sum, fixed) => sum + fixed.weight, 0)
      + config.count * config.weight + remaining;
    return Number.isFinite(effective) && Math.abs(effective - 100) > 0.1;
  }
  const weights = [item.koreanWeight, item.mathWeight, item.englishWeight, item.inquiryWeight];
  return weights.every(Number.isFinite) && Math.abs(weights.reduce((sum, weight) => sum + weight, 0) - 100) > 0.1;
};
assert.deepEqual(
  practicalWeightAuditRows2027.filter(hasInvalidPercentageWeightTotal2027).map((row) => row.id),
  [],
  "건국·덕성·강서 실기 15개 모집단위의 수능 영역 배점은 각 대학별 실제 반영 방식 기준으로 100% 또는 실기전형 별도 배점이어야 함",
);


const seoulExtraRepositoryCoverageSource2027 = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
for (const token of ["...regularAdmissions2027SeoulExtra","...hansungAdmissions2027","...duksungAdmissions2027"]) {
  assert.ok(seoulExtraRepositoryCoverageSource2027.includes(token), "서울권 정시 저장소 연결 누락: " + token);
}

const regionalRepositoryCoverageSource2027 = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
const requiredRegionalRepositoryExports2027 = [
  "...regularAdmissions2027Gyeonggi",
  "...regularAdmissions2027Gachon",
  "...regularAdmissions2027Incheon",
  "...inhaAdmissions2027",
  "...suwonAdmissions2027",
  "...euljiAdmissions2027",
  "...dankookJukjeonAdmissions2027",
  "...myongjiYonginAdmissions2027",
  "...khuInternationalAdmissions2027",
];
for (const token of requiredRegionalRepositoryExports2027) {
  assert.ok(regionalRepositoryCoverageSource2027.includes(token), "경기·인천 정시 저장소 연결 누락: " + token);
}
for (const [file, exportName, region] of [
  ["data2027-gyeonggi.ts", "regularAdmissions2027Gyeonggi", "경기"],
  ["data2027-gachon.ts", "regularAdmissions2027Gachon", "경기"],
  ["data2027-incheon.ts", "regularAdmissions2027Incheon", "인천"],
  ["data2027-inha.ts", "inhaAdmissions2027", "인천"],
  ["data2027-suwon.ts", "suwonAdmissions2027", "경기"],
  ["data2027-eulji.ts", "euljiAdmissions2027", "경기"],
  ["data2027-dankook.ts", "dankookJukjeonAdmissions2027", "경기"],
  ["data2027-myongji-yongin.ts", "myongjiYonginAdmissions2027", "경기"],
  ["data2027-khu-international.ts", "khuInternationalAdmissions2027", "경기"],
]) {
  const source = readFileSync(new URL("../lib/regular/" + file, import.meta.url), "utf8");
  assert.match(source, new RegExp("export const " + exportName), file + " export 누락");
  assert.ok(source.includes(`region: "${region}"`) || source.includes(`region:"${region}"`), file + " 지역 표기 확인");
  assert.match(source, /sourceUrl|const SOURCE|const INHA_SOURCE|const SUWON_SOURCE|const EULJI_SOURCE|const MYONGJI_SOURCE/, file + " 공식 출처 연결 누락");
}


const inhaConversionStatusSource2027 = readFileSync(new URL("../lib/regular/data2027-inha.ts", import.meta.url), "utf8");
assert.ok(
  inhaConversionStatusSource2027.includes('const INHA_INQUIRY_CONVERSION_SOURCE = "https://admission.inha.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=1351&BOARD_SEQ=1&CONTENTS_NO=1&MENU_ID=240&SITE_NO=2"'),
  "인하대 2027 탐구 변환표 공식 공지 링크 누락",
);
assert.ok(!/inquiryConversionPending\s*:\s*true/.test(inhaConversionStatusSource2027), "인하대 2027 탐구 변환표 공개 후 미공개 대기 상태를 유지하면 안 됨");
assert.ok(inhaConversionStatusSource2027.includes("2026-12-15 공개 확인"), "인하대 2027 탐구 변환표 공개 확인일 표기 누락");
assert.ok(inhaConversionStatusSource2027.includes("계산 미검증·최종 판정 보류"), "인하대 변환표 값 전산 반영 전 계산 보류 안내 누락");


const hanyangEricaStatusSource2027 = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const hanyangEricaConversionBlock2027 = hanyangEricaStatusSource2027.slice(
  hanyangEricaStatusSource2027.indexOf("const HANYANG_ERICA_SOURCE"),
  hanyangEricaStatusSource2027.indexOf("export const regularAdmissions2027Gyeonggi"),
);
assert.ok(hanyangEricaConversionBlock2027.includes('const HANYANG_ERICA_INQUIRY_NOTICE_SOURCE = "https://goerica.hanyang.ac.kr/admission/html/regular/notice_view.asp?idx=2849"'), "한양대 ERICA 2027 탐구 변환표 공식 공지 페이지 누락");
assert.ok(hanyangEricaConversionBlock2027.includes('const HANYANG_ERICA_INQUIRY_SOURCE = "https://goerica.hanyang.ac.kr/upload/BBS0004/20261210200402SYH8Q8.PDF"'), "한양대 ERICA 2027 탐구 변환표 공식 PDF 링크 누락");
assert.ok(/inquiryConversionPending\s*:\s*false/.test(hanyangEricaConversionBlock2027), "한양대 ERICA 탐구 변환표 공개 후 대기 상태 해제 누락");
assert.ok(hanyangEricaConversionBlock2027.includes("2026-12-15 공개 확인"), "한양대 ERICA 탐구 변환표 공개 확인일 누락");
assert.ok(hanyangEricaConversionBlock2027.includes("계산 미검증·최종 판정 보류"), "한양대 ERICA 공식 변환표 전산 반영 전 판정 보류 누락");

const ajouStatusSource2027 = readFileSync(new URL("../lib/regular/data2027-gyeonggi.ts", import.meta.url), "utf8");
const ajouStatusBlock2027 = ajouStatusSource2027.slice(
  ajouStatusSource2027.indexOf("const AJOU_BASE"),
  ajouStatusSource2027.indexOf("type AjouRow"),
);
assert.ok(ajouStatusBlock2027.includes('inquiryConversionPending: true'), "아주대 2027 탐구 변환표 미공개 상태 유지");
assert.ok(ajouStatusBlock2027.includes('verifiedAt: "2026-12-18"'), "아주대 정시 공지 재확인일 갱신");
assert.ok(ajouStatusSource2027.includes("2026-12-18 공식 정시 공지사항을 재확인"), "아주대 2027 변환표 미공개 근거 갱신");
assert.ok(ajouStatusSource2027.includes('ajouInquiry: "https://www.iajou.ac.kr/notice/?m_type=JEONGSI"'), "아주대 공식 정시 공지목록 출처 유지");



const uos2027StatusSource = readFileSync(new URL("../lib/regular/data2027-uos.ts", import.meta.url), "utf8");
assert.match(uos2027StatusSource, /verifiedAt: "2026-12-23"/, "서울시립대 공식 정시 공지 재확인일");
assert.match(uos2027StatusSource, /UOS_INQUIRY_CONVERSION_SOURCE/, "서울시립대 탐구 변환표 공식 공지 출처 연결");
assert.match(uos2027StatusSource, /seq=1324/, "서울시립대 12/23 공식 수능·학생부 점수 산출 프로그램 공지 출처 연결");
assert.match(uos2027StatusSource, /scoreCalculatorSourceUrl: UOS_SCORE_CALCULATOR_URL/, "서울시립대 공식 점수 산출 프로그램 URL을 데이터에 보존");
assert.match(uos2027StatusSource, /calculationVerified: false/, "서울시립대 산출 프로그램 직접 대조 전 계산식 미검증 상태 유지");
assert.match(uos2027StatusSource, /12\/23 산출 프로그램과의 교차검증 전까지 계산식 검증 완료로 표시하지 않는다/, "서울시립대 점수 산출 프로그램 교차검증 보류 상태 기록");
assert.match(uos2027StatusSource, /inquiryConversionPending: false/, "서울시립대 공식 탐구 변환표 반영 상태");
assert.match(uos2027StatusSource, /inquiryConversionTablesByType: UOS_INQUIRY_TABLES/, "서울시립대 과목 유형별 공식 탐구 변환표 연결");
const cau2027StatusSource = readFileSync(new URL("../lib/regular/data2027-cau.ts", import.meta.url), "utf8");
assert.match(cau2027StatusSource, /서울캠퍼스, 2026-12-21 탐구 변환표 추가 반영/);
assert.match(cau2027StatusSource, /campus === "서울" \? "2026-12-21" : "2026-12-01"/);
assert.match(cau2027StatusSource, /inquiryConversionPending: false/);
const hanyang2027Source = readFileSync(new URL("../lib/regular/data2027-hanyang.ts", import.meta.url), "utf8");
const hanyang2027Module = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-hanyang.ts", import.meta.url)));
const hanyang2027Rows = hanyang2027Module.hanyangSeoulAdmissions2027;
assert.equal(hanyang2027Rows.length, 60, "한양대 서울 일반전형 60개 모집단위");
assert.equal(hanyang2027Rows.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), 1297, "한양대 서울 일반전형 모집인원 1,297명");
for (const [group, expected] of [["가", 628], ["나", 619], ["다", 50]]) {
  assert.equal(hanyang2027Rows.filter((row) => row.group === group).reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), expected, `한양대 서울 ${group}군 일반전형 모집인원 ${expected}명`);
}
assert.ok(hanyang2027Rows.every((row) => row.calculationVerified === false), "한양대 2027 수능 산출식·탐구 변환표·과목별 가산점 공식 공지 전 최종 환산 검증 보류");
assert.ok(hanyang2027Rows.filter((row) => row.inquiryConversionRequired).every((row) => row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "한양대 공식 탐구 변환표 100~0 전수 반영");
assert.ok(hanyang2027Rows.every((row) => row.calculationVerified === false), "한양대 표 반영 후에도 공식 계산기 대조 전 최종 검증 보류");
assert.match(hanyang2027Source, /2026-12-24 산출식·변환표 공지 PDF/);
assert.match(hanyang2027Source, /verifiedAt: "2026-12-28"/, "한양대 공식 산출식·변환표 최신 재확인일");


const sogangSource2027 = readFileSync(new URL("../lib/regular/data2027-sogang.ts", import.meta.url), "utf8");
const sogangModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sogang.ts", import.meta.url)));
const sogangRows2027 = sogangModule2027.sogangAdmissions2027;
assert.equal(sogangRows2027.length, 23, "서강대 2027 정시 일반전형 모집단위 23개(조건부 미선발 행 제외)");
assert.ok(sogangRows2027.every((row) => row.universityId === "sogang-seoul" && row.region === "서울" && row.group !== "가"), "서강대 서울 나·다군 일반전형만 등록");
assert.equal(sogangRows2027.reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), 623, "서강대 일반전형 정원 내외 총 623명");
assert.equal(sogangRows2027.filter((row) => row.group === "나").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), 513, "서강대 나군 513명");
assert.equal(sogangRows2027.filter((row) => row.group === "다").reduce((sum, row) => sum + (row.recruitmentCount ?? 0), 0), 110, "서강대 다군 110명");
assert.equal(sogangRows2027.find((row) => row.department === "시스템반도체공학과")?.recruitmentCount, 10, "서강대 정원외 계약학과 시스템반도체공학과 10명");
assert.deepEqual(
  Object.fromEntries(sogangRows2027.map((row) => [row.department, row.recruitmentCount])),
  {
    "인문학부":37,"영문학부":27,"유럽문화학과":18,"중국문화학과":13,"사회과학부":22,"경제학과":57,
    "경영학부":90,"글로벌한국학부":7,"지식융합미디어학부":28,"수학과":17,"물리학과":16,"화학과":17,
    "생명과학과":16,"전자공학과":24,"화공생명공학과":33,"기계공학과":25,"반도체공학과":14,
    "컴퓨터공학과":32,"인공지능학과":10,"시스템반도체공학과":10,
    "인문학기반자유전공학부":49,"SCIENCE기반자유전공학부":25,"AI기반자유전공학부":36,
  },
  "서강대 2027 정시 모집단위별 인원 공식 재대조"
);
assert.ok(sogangRows2027.every((row) => row.inquiryConversionRequired === true && row.inquiryConversionPending === false && Object.keys(row.inquiryConversionTable ?? {}).length === 101), "서강대 2027 공식 탐구 변환표 모집단위별 101개 백분위 등록");
assert.ok(sogangRows2027.every((row) => row.calculationMode === "weighted-sum-with-additive-bonuses" && row.languageMathMode === "고득점 우선"), "서강대 A/B 가중치 중 고득점 산식 적용");
assert.ok(sogangRows2027.every((row) => row.koreanWeight === 110 && row.mathWeight === 130 && row.inquiryWeight === 60 && row.inquirySubjects === 2 && row.inquiryAggregation === "sum"), "서강대 A/B 국어·수학·탐구 가중치와 탐구 2과목 합산");
assert.ok(sogangRows2027.every((row) => row.englishGradeTable?.[1] === 100 && row.englishGradeTable?.[9] === 82 && row.koreanHistoryGradePoints?.[1] === 10 && row.koreanHistoryGradePoints?.[9] === 7.5), "서강대 영어·한국사 등급별 가산점");
assert.ok(sogangRows2027.every((row) => row.schoolViolencePenaltyByLevel?.[1] === 100 && row.schoolViolenceDisqualificationLevels?.length === 8 && row.schoolViolenceMultipleActionHandlingRequired === true), "서강대 학교폭력 1호 감점·2~9호 과락 및 복수조치 보류");
assert.ok(sogangRows2027.every((row) => row.calculationVerified === false), "서강대 공식 탐구 변환표 등록 후 기타 검증 미완료로 최종 환산 검증 보류");
assert.match(sogangSource2027, /2027학년도 정시모집요강/);
assert.ok(sogangSource2027.includes("https://admission3.sogang.ac.kr/upload/GUIDES/20261127091537FVYX5F.pdf"), "서강대 2027 공식 정시 모집요강 PDF 출처 연결");
assert.match(sogangSource2027, /모집단위\/군\/인원은 2027 정시모집요강/);
const sogangRepositorySource2027 = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(sogangRepositorySource2027, /import \{ sogangAdmissions2027 \} from "[0,30.71]\/data2027-sogang"/);
assert.match(sogangRepositorySource2027, /[0,30.71][0,30.71][0,30.71]sogangAdmissions2027/);

const sogangFormulaTestRow2027 = {
  ...sogangRows2027[0],
  inquiryConversionPending: false,
  inquiryConversionTable: { "93":64.3, "98":67.4 },
};
const sogangFormulaTest = loadTsModule(fileURLToPath(new URL("../lib/regular/engine2027.ts", import.meta.url)))
  .calculateRegularAdmission(sogangFormulaTestRow2027, {
    korean:128, math:135, englishGrade:2,
    inquiry1:0, inquiry1Percentile:93,
    inquiry2:0, inquiry2Percentile:98,
    koreanHistoryGrade:3,
    schoolViolenceStatus:"해당 없음",
    schoolViolenceActionLevels:[],
  });
assert.equal(sogangFormulaTest.totalScore, 504.82, "서강대 모집요강 p.35 A형 산출 예시 504.82점과 일치");
assert.ok(sogangFormulaTest.appliedComponents.includes("국어·수학 고득점 가중치 선택"), "서강대 A/B형 중 높은 점수 자동 선택");


// Yonsei 2027 official inquiry conversion table: audit every percentile, not only the pending flag.
const yonseiModuleAudit2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url)));
const yonseiRowsAudit2027 = yonseiModuleAudit2027.yonseiAdmissions2027;
assert.equal(yonseiRowsAudit2027.length, 69, "연세대 서울 2027 정시 일반전형 69개 모집단위");
const yonseiRowsWithConversion2027 = yonseiRowsAudit2027.filter((row) => row.inquiryConversionRequired);
assert.ok(yonseiRowsWithConversion2027.length > 0, "연세대 일반 모집단위 탐구 변환 적용");
assert.ok(yonseiRowsWithConversion2027.every((row) => row.inquiryConversionPending === false), "연세대 공식 2027 탐구 변환표 공개 상태");
assert.ok(yonseiRowsWithConversion2027.every((row) => row.inquiryConversionSourceUrl === "https://www2.yonsei.ac.kr/entrance/2027/jungsi/docu/2027ksat.pdf"), "연세대 탐구표 공식 원문 URL");
assert.ok(yonseiRowsWithConversion2027.every((row) => Object.keys(row.inquiryConversionTable ?? {}).length === 101), "연세대 백분위 100~0 변환값 101개");
const yonseiConversionAudit2027 = yonseiRowsWithConversion2027[0].inquiryConversionTable;
assert.equal(yonseiConversionAudit2027?.["100"], 69.24, "연세대 백분위 100 변환점수");
assert.equal(yonseiConversionAudit2027?.["96"], 66.25, "연세대 백분위 96 공식 예시");
assert.equal(yonseiConversionAudit2027?.["93"], 64.82, "연세대 백분위 93 공식 예시");
assert.equal(yonseiConversionAudit2027?.["50"], 49.57, "연세대 백분위 50 변환점수");
assert.equal(yonseiConversionAudit2027?.["0"], 30.53, "연세대 백분위 0 변환점수");
assert.ok(Array.from({length:101}, (_, index) => yonseiConversionAudit2027?.[String(100-index)]).every((value, index, values) =>
  typeof value === "number" && Number.isFinite(value) && (index === 0 || value <= values[index-1])
), "연세대 변환점수 101개 유효성·단조감소 검증");

// Reproduce the official Type I example in the admission office's 2027 score guide (PDF p.1).
const yonseiOfficialExampleRow2027 = yonseiRowsAudit2027.find((row) => row.id === "yonsei-seoul-가-korean-language");
assert.ok(yonseiOfficialExampleRow2027, "연세대 유형 I 공식 예시 모집단위 확인");
const yonseiOfficialExample2027 = calculateRegularAdmission(yonseiOfficialExampleRow2027, {
  korean:131, math:128, englishGrade:2,
  inquiry1:0, inquiry1Percentile:93, inquiry1Type:"사탐",
  inquiry2:0, inquiry2Percentile:96, inquiry2Type:"사탐",
  koreanHistoryGrade:3,
  schoolViolenceStatus:"해당 없음",
  schoolViolenceActionLevels:[],
});
assert.ok(Math.abs(yonseiOfficialExample2027.totalScore - 658.4712) < 0.0001, "연세대 공식 유형 I 산출 예시 658.4712점 재현");


// Sogang 2027 official inquiry conversion tables: verify all 303 values and department routing.
const sogangAuditModule2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-sogang.ts", import.meta.url)));
const sogangAuditRows2027 = sogangAuditModule2027.sogangAdmissions2027;
assert.ok(sogangAuditRows2027.every((row) => row.inquiryConversionPending === false), "서강대 공식 탐구 변환표 등록 후 미확보 상태 해제");
assert.ok(sogangAuditRows2027.every((row) => Object.keys(row.inquiryConversionTable ?? {}).length === 101), "서강대 모집단위별 탐구 변환표 백분위 0~100 전수 등록");
const sogangHumanitiesAudit2027 = sogangAuditRows2027.find((row) => row.id === "sogang-seoul-inmun");
const sogangNaturalAudit2027 = sogangAuditRows2027.find((row) => row.id === "sogang-seoul-mathematics");
const sogangFreeMajorAudit2027 = sogangAuditRows2027.find((row) => row.id === "sogang-seoul-free-major-humanities");
assert.equal(sogangHumanitiesAudit2027.inquiryConversionTable["100"], 70.50, "서강대 나군 인문·인문/자연계열 백분위 100");
assert.equal(sogangHumanitiesAudit2027.inquiryConversionTable["49"], 53.31, "서강대 나군 인문·인문/자연계열 백분위 49");
assert.equal(sogangHumanitiesAudit2027.inquiryConversionTable["0"], 30.53, "서강대 나군 인문·인문/자연계열 백분위 0");
assert.equal(sogangNaturalAudit2027.inquiryConversionTable["100"], 71.50, "서강대 나군 자연계열 백분위 100");
assert.equal(sogangNaturalAudit2027.inquiryConversionTable["50"], 57.40, "서강대 나군 자연계열 백분위 50");
assert.equal(sogangNaturalAudit2027.inquiryConversionTable["0"], 30.53, "서강대 나군 자연계열 백분위 0");
assert.equal(sogangFreeMajorAudit2027.inquiryConversionTable["100"], 70.00, "서강대 다군 자유전공학부 백분위 100");
assert.equal(sogangFreeMajorAudit2027.inquiryConversionTable["49"], 50.00, "서강대 다군 자유전공학부 백분위 49");
assert.equal(sogangFreeMajorAudit2027.inquiryConversionTable["0"], 30.53, "서강대 다군 자유전공학부 백분위 0");
assert.ok(sogangAuditRows2027.filter((row) => row.group === "다").every((row) => row.inquiryConversionTable["100"] === 70.00), "서강대 다군 자유전공학부 전용 변환표 연결");
assert.ok(sogangAuditRows2027.filter((row) => ["mathematics","physics","chemistry","life-science","electronic-engineering","chemical-biomolecular-engineering","mechanical-engineering","semiconductor","computer-science","artificial-intelligence","system-semiconductor"].some((key) => row.id.endsWith(key))).every((row) => row.inquiryConversionTable["100"] === 71.50), "서강대 나군 자연계열 전용 변환표 연결");
for (const row of sogangAuditRows2027) {
  const values = Array.from({ length: 101 }, (_, index) => row.inquiryConversionTable[String(100 - index)]);
  assert.ok(values.every(Number.isFinite), `서강대 ${row.department}: 탐구 변환점수 101개 유효성`);
  assert.ok(values.every((value, index) => index === 0 || value <= values[index - 1]), `서강대 ${row.department}: 백분위 하락에 따른 변환점수 비증가`);
}

const pendingInquiryGuardModules2027 = [
  { name: "서강대", rows: sogangAuditRows2027 },
];

// SKKU's official 2027 English conversion tables are registered and verified above;
 // no unpublished-English guard applies to SKKU anymore.
assert.ok(
  pendingInquiryGuardModules2027.every(({ rows }) => rows
    .filter((row) => row.koreanHistoryRequired === true)
    .every((row) => row.koreanHistoryGradePoints && [1,2,3,4,5,6,7,8,9].every((grade) =>
      Number.isFinite(row.koreanHistoryGradePoints[grade])))),
  "6개 서울 주요 대학 한국사 필수 모집단위의 등급 1~9 환산표 누락 방지",
);

// Korea University 2027: official Excel conversion table and sample calculations have been cross-checked against the calculator engine.
const koreaSource2027 = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
const koreaRowsForSource2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-korea.ts", import.meta.url))).koreaAdmissions2027;
assert.ok(koreaSource2027.includes('BBS_SEQ=1829'), "고려대 2027 공식 변환점수·점수산출 안내 출처 연결");
assert.ok(koreaSource2027.includes("공식 엑셀 원본의 101개 백분위 변환표"), "고려대 공식 엑셀 원본의 101개 백분위 변환표 검증 기록");
assert.equal(koreaRowsForSource2027.length, 64, "고려대 서울 일반전형 64개 모집단위 유지");
assert.ok(koreaRowsForSource2027.every((row) => row.inquiryConversionPending === false), "고려대 공식 변환표 대조 완료 후 탐구 계산 허용");
assert.ok(koreaRowsForSource2027.every((row) => row.inquiryConversionSourceUrl?.includes("BBS_SEQ=1829")), "고려대 공식 엑셀 원본 다운로드 출처 연결");

// Korea University 2027: English and Korean-history deductions are applied after the 1,000-point normalization.
// Compare the official post-multiplier setting with a deliberately incorrect pre-multiplier variant.
const koreaRowsForGradeOrder2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-korea.ts", import.meta.url))).koreaAdmissions2027;
const koreaBusinessGradeOrderRow2027 = koreaRowsForGradeOrder2027.find((row) => row.id === "korea-seoul-ga-business");
assert.ok(koreaBusinessGradeOrderRow2027, "고려대 경영학과 일반전형 산식 검증 행 확인");
const koreaGradeOrderScore2027 = {
  korean: 130, math: 125,
  inquiry1: 0, inquiry1Percentile: 96,
  inquiry2: 0, inquiry2Percentile: 99,
  englishGrade: 2, koreanHistoryGrade: 5,
  schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
};
const koreaGradeOrderRowReady2027 = {
  ...koreaBusinessGradeOrderRow2027,
  inquiryConversionPending: false,
  inquiryConversionTable: { "96": 64, "99": 67 },
};
const koreaGradeOrderCorrect2027 = calculateRegularAdmission(
  { ...koreaGradeOrderRowReady2027, gradeAdjustmentsAfterFinalMultiplier: true },
  koreaGradeOrderScore2027,
);
const koreaGradeOrderIncorrect2027 = calculateRegularAdmission(
  { ...koreaGradeOrderRowReady2027, gradeAdjustmentsAfterFinalMultiplier: false },
  koreaGradeOrderScore2027,
);
const koreaGradeOrderMultiplier2027 = koreaBusinessGradeOrderRow2027.finalScoreMultiplier;
assert.equal(koreaGradeOrderMultiplier2027, 1000 / 560, "고려대 인문계열 560점 기준 1,000점 환산 배율");
assert.ok(Math.abs(koreaGradeOrderCorrect2027.bonus - (-3 - 0.2)) < 1e-9,
  "고려대 영어 2등급 -3점과 한국사 5등급 -0.2점은 환산 후 별도 차감");
assert.ok(Math.abs(
  (koreaGradeOrderCorrect2027.totalScore - koreaGradeOrderIncorrect2027.totalScore)
  - ((3 + 0.2) * (koreaGradeOrderMultiplier2027 - 1))
) < 1e-8, "고려대 영어·한국사 감점은 1,000점 환산 이후 적용되어야 함");
assert.ok(Math.abs(koreaGradeOrderCorrect2027.baseScore - koreaGradeOrderIncorrect2027.baseScore) < 1e-9,
  "고려대 등급 감점 적용 순서 변경은 수능 기본점수에 영향 없음");

// Central University 2027 official p.56: add 5% to each eligible inquiry conversion score,
// sum both adjusted subjects, add English/history points, then apply the 90% CSAT share.
const cauNaturalFormulaRow2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-cau.ts", import.meta.url)))
  .cauAdmissions2027.find((row) => row.id === "cau-seoul-physics");
assert.ok(cauNaturalFormulaRow2027, "중앙대 서울 자연계열 공식 산식 테스트 모집단위");
const cauNaturalFormulaProbe2027 = calculateRegularAdmission({
  ...cauNaturalFormulaRow2027,
  inquiryConversionPending: false,
  inquiryConversionTable: { "96":64, "99":67 },
  studentRecordWeight: 0,
  attendanceScoreByAbsenceDays: undefined,
  schoolViolencePenaltyRequired: false,
}, {
  ...sampleScore,
  inquiry1Percentile: 96,
  inquiry2Percentile: 99,
  inquiry1Type: "과탐", inquiry2Type: "과탐", inquiryType: "과탐",
  englishGrade: 2, koreanHistoryGrade: 5,
  schoolViolenceStatus: "해당 없음", schoolViolenceActionLevels: [],
});
const cauNaturalExpected2027 = ((134*0.30 + 136*0.35 + ((64*1.05)+(67*1.05))*0.35)*5 + 98 + 9.6)*0.9;
assert.ok(Math.abs(cauNaturalFormulaProbe2027.totalScore - cauNaturalExpected2027) < 1e-8,
  "중앙대 탐구 과목별 5% 가산→2과목 합산→영어·한국사 가산→수능 90% 순서");
assert.ok(cauNaturalFormulaProbe2027.appliedComponents.includes("탐구 과목별 선택유형 가산율·과목별 고정 가산점"),
  "중앙대 과탐 과목별 가산 적용 기록");
