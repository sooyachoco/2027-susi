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
const regularRecommendationSource = readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8");
const regularProfileFormSource = readFileSync(new URL("../components/RegularProfileForm.tsx", import.meta.url), "utf8");
const regularMainPageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const cutlineFunctionSource = regularRecommendationSource.match(/function getCutline\([\s\S]*?\n\}/)?.[0] ?? "";
assert.match(cutlineFunctionSource, /benchmarkCutline70 \?\? admission\.expectedCutline70 \?\? admission\.expectedCutline/);
assert.doesNotMatch(cutlineFunctionSource, /benchmarkCutline95|expectedCutline95/);
assert.match(regularRecommendationSource, /keywords: \["체육", "스포츠", "운동"\], groups: \["예체능·체육"\]/);
assert.match(regularRecommendationSource, /keywords: \["공연", "연극", "영화", "연기", "뮤지컬"\], groups: \["예체능·공연"\]/);
assert.match(regularRecommendationSource, /schoolViolenceStatus: profile\.schoolViolenceStatus \?\? "미확인"/);
assert.match(regularRecommendationSource, /additionalEligibilityStatus: profile\.additionalEligibilityStatus \?\? "미확인"/);
assert.match(engineSource, /schoolViolenceStatus !== "해당 없음"/);
assert.match(engineSource, /englishBonusRequired/);
assert.match(engineSource, /additionalEligibilityStatus !== "충족"/);
assert.match(engineSource, /지원자격 미충족으로 해당 전형 지원 불가/);
assert.match(regularProfileFormSource, /학교폭력 조치사항/);
assert.match(regularProfileFormSource, /별도 지원자격/);
assert.match(regularMainPageSource, /rec\.formulaVerified/);
assert.match(regularMainPageSource, /최종 점수 산출 보류/);
assert.match(regularMainPageSource, /공식 환산식 확인 여부와 최종 점수 산출 가능 여부를 구분/);
assert.match(regularAuditSource, /const effectiveTotal = fixedAreas\.reduce/);
assert.match(regularAuditSource, /\+ config\.count \* config\.weight/);
assert.match(regularAuditSource, /item\.fixedAreaRankedWeights\.rankedAreas\.length !== item\.fixedAreaRankedWeights\.rankedWeights\.length/);
assert.match(regularAuditSource, /item\.fixedAreaRankedWeights\.rankedWeights\.reduce/);
assert.match(regularAuditSource, /item\.rankedAreaWeights\.reduce/);
assert.match(regularAuditSource, /item\.fixedAreaRankedWeights\?\.rankedAreas\.includes\("inquiry"\)/);
assert.match(regularAuditSource, /item\.fixedAreaRankedWeights\?\.fixedAreas\.some/);
assert.match(regularAuditSource, /item\.topAreaWeights\?\.areas\.includes\("inquiry"\)/);
assert.match(regularAuditSource, /item\.topAreaWeights\?\.fixedAreas\?\.some/);
assert.match(regularAuditSource, /config\.areas\.includes\("english"\) \|\| fixedNames\.includes\("english"\) \? 0 : item\.englishWeight/);
assert.match(regularAuditSource, /config\.areas\.includes\("inquiry"\) \|\| fixedNames\.includes\("inquiry"\) \? 0 : item\.inquiryWeight/);
assert.match(engineSource, /config\.areas\.includes\("inquiry"\) \|\| fixedAreaNames\.includes\("inquiry"\) \? 0 : \(inquiryNormalized \?\? 0\) \* admission\.inquiryWeight/);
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
assert.match(regularAuditSource, /const hasComparableBenchmark70/);
assert.match(regularAuditSource, /benchmarkCutline70 \?\? item\.expectedCutline70 \?\? item\.expectedCutline/);
assert.match(regularAuditSource, /benchmarkComparable: admissions\.filter\(hasComparableBenchmark70\)\.length/);
assert.match(regularAuditSource, /requiresInterviewEvaluation/);
assert.match(regularAuditSource, /studentRecordEvaluationRequired/);
assert.match(regularAuditSource, /requiresStudentRecordEvaluation/);
assert.match(regularAuditSource, /calculationUnverified: unverifiedCalculation\.length/);
assert.match(regularAuditSource, /calculationUnverified: summarize\(unverifiedCalculation\)/);
assert.match(regularAuditSource, /sourceUrl: item\.sourceUrl/);
assert.match(regularAuditSource, /verifiedAt: item\.verifiedAt/);
assert.match(regularAuditPageSource, /마지막 확인일 \{entry\.verifiedAt\}/);
assert.match(regularAuditPageSource, /등록된 출처 열기/);
assert.match(regularAuditPageSource, /calculationUnverified: "환산식 검증 미완료"/);
assert.match(regularAuditPageSource, /requiresStudentRecordEvaluation/);
assert.match(regularAuditPageSource, /recruitmentByEvaluation\.studentRecord/);
assert.match(regularAuditPageSource, /학생부 별도 산출 점수 입력 필요/);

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
assert.match(sookmyungSource, /const SOURCE = "https:\/\/admission\.sookmyung\.ac\.kr\/upload\/BBS0021\/20260917112125PB7VLW\.PDF"/, "숙명여대 2027 정시 모집요강 원문을 대표 출처로 사용");
assert.match(sookmyungSource, /const INQUIRY_CONVERSION_SOURCE = "https:\/\/admission\.sookmyung\.ac\.kr\/admission\/html\/regular\/noticeView\.asp\?p_board_idx=54906"/, "숙명여대 2027 탐구 변환표 공지는 별도 출처로 관리");
assert.match(sookmyungSource, /inquiryConversionSourceUrl: INQUIRY_CONVERSION_SOURCE/);
assert.equal((sookmyungSource.match(/verifiedAt: "2026-12-14"/g) ?? []).length, 1, "숙명여대 공식 변환표 공개 공지 확인일");
assert.ok(sookmyungSource.includes("activeRows.length !== 52 || totals.가 !== 648 || totals.나 !== 408 || totals.다 !== 0"));
assert.match(sookmyungSource, /학교폭력 정량감점/);
assert.match(sookmyungSource, /schoolViolencePenaltyByLevel: \{ 1:1, 2:10, 3:10, 4:30, 5:40, 6:50, 7:50, 8:100, 9:100 \}/);
assert.match(sookmyungSource, /schoolViolencePenaltyCap: 100/);
assert.match(sookmyungSource, /const HISTORY = \{ 1:3, 2:3, 3:3, 4:3, 5:2, 6:2, 7:1, 8:1, 9:1 \}/, "숙명여대 한국사 가산점 1~4등급 +3, 5~6등급 +2, 7~9등급 +1");
assert.ok(!sookmyungSource.includes("subjectMaximumScores:"), "숙명여대 국어·수학·탐구 최고점은 해당 연도 공식 점수 미확보 상태에서 임의값을 넣지 않음");
assert.match(sookmyungSource, /const inquirySubjects = \["sports","design"\]\.includes\(field\) \? 1 : 2;/, "숙명여대 체육·미술은 상위 1과목, 일반계열은 2과목");
assert.match(sookmyungSource, /const inquiryUsed = !\["painting","music","orchestra","composition","dance"\]\.includes\(field\);/, "숙명여대 예체능2 탐구 미반영");
assert.match(sookmyungSource, /inquiryAggregation: \["sports","design"\]\.includes\(field\) \? "best"/, "숙명여대 체육교육과·미술대학은 탐구 상위 1과목 반영");
assert.match(sookmyungSource, /전형별 최대 100점 범위 내 중복 감점/);
assert.match(sookmyungSource, /inquiryConversionTable: inquiryUsed \? INQUIRY_CONVERSION : undefined/);
assert.match(sookmyungSource, /inquiryConversionPending: false/);
assert.match(sookmyungSource, /const INQUIRY_CONVERSION: Record<string, number>/);
assert.match(sookmyungSource, /100: 69\.23/);
assert.match(sookmyungSource, /0: 30\.52/);
assert.match(sookmyungSource, /2026\.12\.11\. 입학처 공개 원본 PDF/);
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
assert.equal(sookmyungMappedRows2027.find((row) => row.id === "sookmyung-seoul-ga-piano").inquiryConversionRequired, false);
const sookmyungRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.ok(sookmyungRepositorySource.includes("...sookmyungAdmissions2027"), "숙명여대 정시 데이터가 전체 정시 데이터에 포함되어야 함");

const soongsilSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
const soongsilTableMatch = soongsilSource.match(/const SOONGSIL_INQUIRY_CONVERSION: Record<string, number> = Object\.fromEntries\((\[[\s\S]*?\])\);/);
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
assert.match(soongsilSource, /subjectMaximumScores:\{ inquiry:138\.48 \}/, "숭실대 탐구 2과목 변환 최고점 69.24×2");assert.match(soongsilSource, /inquiryConversionTable:SOONGSIL_INQUIRY_CONVERSION, inquiryConversionSourceUrl:SOONGSIL_INQUIRY_SOURCE, inquiryConversionPending:false/);
assert.match(soongsilSource, /const SOONGSIL_INQUIRY_SOURCE = "https:\/\/admission\.ssu\.ac\.kr\/board\/notice_view\.asp\?flag=&keyword=&number=2356&page=1&page_no=2_1_&srchoption="/, "숭실대 탐구 변환표 출처는 2027 공식 입학처 공지로 연결");
assert.match(soongsilSource, /원본 첨부 재확인 전 계산 검증 상태는 미완료로 유지/);
const snueSource = readFileSync(new URL("../lib/regular/data2027-snue.ts", import.meta.url), "utf8");
assert.match(snueSource, /subjectMaximumScores: \{ korean: 160, math: 160, inquiry: 160 \}/, "서울교대 영역별 표준점수 160점 상한");
assert.match(snueSource, /capSubjectScoresAtMaximum: true/);
assert.match(engineSource, /admission\.capSubjectScoresAtMaximum \? Math\.min\(normalizedValue, 1\) : normalizedValue/);
assert.match(snueSource, /recruitmentCount: 108/);
assert.match(snueSource, /schoolViolenceDisqualificationLevels: \[1,2,3,4,5,6,7,8,9\]/);
const seoultechDataSource = readFileSync(new URL("../lib/regular/data2027-seoultech.ts", import.meta.url), "utf8");
assert.match(seoultechDataSource, /rows.length !== 49/);
assert.match(seoultechDataSource, /seoultechGroupTotals\.가 !== 304/);
assert.match(seoultechDataSource, /seoultechGroupTotals\.나 !== 403/);
assert.match(seoultechDataSource, /seoultechGroupTotals\.다 !== 61/);
assert.match(seoultechDataSource, /seoultechPracticalTotal !== 126/);
assert.match(seoultechDataSource, /seoultechRegularTotal !== 642/);
assert.match(seoultechDataSource, /SEOULTECH_ENGLISH = \{ 1:135, 2:132, 3:128, 4:120, 5:100, 6:80, 7:60, 8:30, 9:0 \}/);
assert.match(seoultechDataSource, /SEOULTECH_HISTORY = \{ 1:0, 2:0, 3:0, 4:-1, 5:-2, 6:-3, 7:-4, 8:-5, 9:-10 \}/);
assert.match(seoultechDataSource, /inquiryTypeBonusRate: type === "natural" \? \{ 사탐: 0, 과탐: 0\.07, 직탐: 0 \}/);
assert.match(seoultechDataSource, /schoolViolencePenaltyByLevel: \{ 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 \}/);
assert.match(seoultechDataSource, /calculationVerified: false/);
assert.match(seoultechDataSource, /국어·수학 최고점 139점 확인/);
assert.match(seoultechDataSource, /fileId=198607518/);
assert.match(seoultechDataSource, /subjectMaximumScores: \{ korean: 139, math: 139 \}/);
assert.match(seoultechDataSource, /복수 입력 시 판정 보류/);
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
assert.match(hansungSection, /export const hansungAdmissions2027: RegularAdmission\[\] = HANSUNG_ROWS\.map/);

const myongjiSection = extraSeoulSource.slice(extraSeoulSource.indexOf("const MYONGJI_ROWS = ["), extraSeoulSource.indexOf("export const regularAdmissions2027SeoulExtra"));
assert.ok(myongjiSection.includes('universityId: "myongji-seoul"'));
assert.ok(myongjiSection.includes('sourceUrl: MYONGJI_SOURCE'));
const myongjiAuditSection = extraSeoulSource.slice(extraSeoulSource.indexOf("// 명지대학교 2027 정시 최종"), extraSeoulSource.indexOf("const MYONGJI_ROWS"));
assert.match(myongjiAuditSection, /p\.16, p\.44~47 공식 원문 재대조 \(인문캠퍼스 서울, 2026-12-07\)/);
assert.match(myongjiAuditSection, /6개 모집단위 428명: 가군 150명, 나군 196명, 다군 82명/);
assert.match(myongjiAuditSection, /https:\/\/iphak\.mju\.ac\.kr\/pages\/\?b=B_1_1&bn=30405/);
assert.match(myongjiSection, /verifiedAt: "2026-12-07"/);
assert.match(myongjiSection, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(extraSeoulSource, /const MYONGJI_ENGLISH = \{ 1:100, 2:98, 3:96, 4:90, 5:80, 6:60, 7:40, 8:20, 9:0 \}/);
assert.match(myongjiSection, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0\.10, "직탐":0 \}/);
assert.match(myongjiSection, /calculationVerified: true/);
assert.match(myongjiSection, /myongjiAdmissions2027\.length !== 6/);
assert.match(myongjiSection, /reduce\(\(sum,row\)=>sum\+\(row\.recruitmentCount \?\? 0\),0\) !== 428/);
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
assert.match(duksungSource, /inquiryWeightedAreaBonusRate:0\.2/);
assert.match(duksungSource, /finalScoreMultiplier:1000/);
const duksungAuditSection = duksungSource.slice(duksungSource.indexOf("// 덕성여자대학교 2027 정시모집요강"), duksungSource.indexOf("// 광운대학교 2027 정시"));
assert.match(duksungAuditSection, /2026-12-09/);
assert.match(duksungAuditSection, /10개 모집단위, 484명 \(가159·나225·다100\)/);
assert.match(duksungAuditSection, /https:\/\/enter\.duksung\.ac\.kr\/notice\/view\.php\?bn=7910/);
assert.equal((duksungAuditSection.match(/verifiedAt:"2026-12-09"/g) || []).length, 10, "덕성여대 10개 모집단위 공식 재대조일");
assert.match(duksungAuditSection, /DUKSUNG_PENDING_ROWS\.length !== 0/);
assert.match(duksungAuditSection, /2026-10-06 체육실기 배점표/);
assert.match(duksungAuditSection, /notice\/view\.php\?bn=7720/);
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
assert.match(seokyeongSource, /const SEOKYEONG_SOURCE = "https:\/\/go\.skuniv\.ac\.kr\/addons\/doc_viewer\/doc_viewer\.php\?file_srl=228922"/);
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
assert.match(samyukSource, /mathChoiceBonusRate: \{ 미적분: 0\.03, 기하: 0\.03, 확률과통계: 0 \}/);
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
const incheonSource = readFileSync(new URL("../lib/regular/data2027-incheon.ts", import.meta.url), "utf8");assert.match(incheonSource, /schoolViolencePenaltyRequired: true/);
assert.match(incheonSource, /calculationVerified: row\.practicalMaximum == null/);
assert.match(incheonSource, /schoolViolencePenaltyRateByLevel: \{ 1:0, 2:0\.05, 3:0\.05, 4:0\.10, 5:0\.10 \}/);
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
assert.match(inhaSource, /const INHA_SOURCE = "https:\/\/admission\.inha\.ac\.kr\/cms\/FR_CON\/index\.do\?MENU_ID=120"/);
assert.match(inhaSource, /INHA_ENGLISH_HUMANITIES = \{ 1:150, 2:148, 3:145, 4:135, 5:120, 6:100, 7:80, 8:40, 9:0 \}/);
assert.match(inhaSource, /INHA_HISTORY = \{ 1:0, 2:0, 3:0, 4:0, 5:-1, 6:-2, 7:-3, 8:-4, 9:-5 \}/);
assert.match(inhaSource, /subjectMaximumScores:\{ korean:139, math:139 \}/, "인하대 2027 수능 국어·수학 최고점 139 반영");
assert.match(inhaSource, /inquiryConversionRequired:true/);
assert.match(inhaSource, /inquiryConversionPending:true/);
assert.match(inhaSource, /alternateWeighting:row.id === "design-technology"/);
assert.match(inhaSource, /schoolViolencePenaltyRequired:true/);
assert.match(inhaSource, /calculationVerified:false/);
const inhaAllRows = [...inhaGeneralRows, ...inhaSpecialRows, ...inhaPracticalRows];
assert.equal(inhaAllRows.length, 73, "인하대 2027 정시 전체 등록 모집단위 73개");
assert.equal(new Set(inhaAllRows.map((row) => row[1])).size, 73, "인하대 전형별 모집단위 ID 중복 금지");
assert.deepEqual(inhaAllRows.reduce((totals, row) => { totals[row[3]] += Number(row[4]); totals.total += Number(row[4]); return totals; }, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 428, 나: 568, 다: 324, total: 1320 }, "인하대 2027 정시 전체 모집인원 군별 합계 검증");

const inhaRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(inhaRepositorySource, /\.\.\.inhaAdmissions2027/);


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
assert.match(hufsSource, /majorGroup: row\.majorGroup \?\? \(row\.field === "N"/);
assert.match(hufsSource, /inquiryConversionRequired: true/);
assert.match(hufsSource, /inquiryConversionPending: true/);
assert.match(hufsSource, /subjectMaximumScores: \{ korean: 139, math: 139 \}/, "한국외대 국어·수학 2027 수능 최고 표준점수 반영");
assert.match(hufsSource, /HUFS_ENGLISH_20 = \{ 1:200, 2:198, 3:194, 4:188, 5:180, 6:170, 7:150, 8:120, 9:0 \}/);
assert.match(hufsSource, /HUFS_ENGLISH_15 = \{ 1:150, 2:148\.5, 3:145\.5, 4:141, 5:135, 6:127\.5, 7:112\.5, 8:90, 9:0 \}/);
assert.match(hufsSource, /HUFS_HISTORY = \{ 1:0, 2:0, 3:0, 4:-0\.2, 5:-0\.4, 6:-0\.6, 7:-0\.8, 8:-1, 9:-2 \}/);
assert.match(hufsSource, /koreanHistoryRequired: true/);
assert.match(hufsSource, /verifiedAt: row\.campus === "seoul" \? "2026-12-09" : "2026-11-25"/);
assert.match(hufsSource, /schoolViolencePenaltyRequired: true/);
assert.match(hufsSource, /schoolViolencePenaltyRateByLevel: \{ 1:0\.01, 2:0\.01, 3:0\.01, 4:0\.10, 5:0\.10, 6:0\.20, 7:0\.20, 8:1, 9:1 \}/);
assert.match(hufsSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(hufsSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(hufsSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(hufsSource, /calculationVerified: row\.campus === "seoul"/);

assert.match(regularAuditSource, /englishConversionPending !== true/);
assert.match(regularAuditSource, /inquiryConversionPending !== true/);
const yonseiPendingSource = readFileSync(new URL("../lib/regular/data2027-yonsei.ts", import.meta.url), "utf8");
const koreaPendingSource = readFileSync(new URL("../lib/regular/data2027-korea.ts", import.meta.url), "utf8");
const skkuPendingSource = readFileSync(new URL("../lib/regular/data2027-skku.ts", import.meta.url), "utf8");
assert.match(yonseiPendingSource, /inquiryConversionPending: !music/);
for (const source of [koreaPendingSource, skkuPendingSource]) {
  assert.match(source, /inquiryConversionPending: true/);
}
assert.match(skkuPendingSource, /englishConversionPending: true/);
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
assert.match(regularDataSource, /schoolViolencePenaltyRequired: true/);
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
assert.match(myongjiYonginSource, /inquiryTypeBonusRate: \{ "사탐": 0, "과탐": 0\.10, "직탐": 0 \}/);
assert.match(myongjiYonginSource, /MYONGJI_ENGLISH = \{ 1: 100, 2: 98, 3: 96, 4: 90, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 \}/);
assert.match(myongjiYonginSource, /MYONGJI_HISTORY = \{ 1: 3, 2: 2\.8, 3: 2\.6, 4: 2\.4, 5: 2\.2, 6: 2, 7: 1\.8, 8: 1\.6, 9: 1\.4 \}/);
assert.match(myongjiYonginSource, /schoolViolencePenaltyRequired: true/);
assert.match(myongjiYonginSource, /calculationVerified: false/);
assert.match(readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8"), /\.\.\.myongjiYonginAdmissions2027/);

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
const khuSeoulRowsMatch = khuSeoulSource.match(/const KHU_SEOUL_ROWS = (\[[\s\S]*?\]) as const;/);assert.ok(khuSeoulRowsMatch);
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
assert.match(khuSeoulSource, /inquiryConversionPending: true/);
assert.match(khuSeoulSource, /schoolViolencePenaltyRequired: true/);
assert.match(khuSeoulSource, /schoolViolencePenaltyRateByLevel: \{ 1:0\.01, 2:0\.01, 3:0\.01, 4:0\.05, 5:0\.05, 6:0\.20, 7:0\.20, 8:0\.40 \}/);
assert.match(khuSeoulSource, /schoolViolencePenaltyBaseScore: practical \? 1000 : 600/);
assert.match(khuSeoulSource, /schoolViolenceDisqualificationLevels: \[9\]/);
assert.match(khuSeoulSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(khuSeoulSource, /복수 입력 시 판정 보류/);

assert.match(khuSeoulSource, /calculationVerified: false/);
const khuRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(khuRepositorySource, /\.\.\.khuInternationalAdmissions2027/);
assert.match(khuRepositorySource, /\.\.\.khuSeoulAdmissions2027/);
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
assert.match(sejongSource, /SEJONG_HISTORY = \{ 1:10, 2:10, 3:10, 4:9\.8, 5:9\.6, 6:9\.4, 7:9\.2, 8:9, 9:8\.8 \}/);
assert.match(sejongSource, /inquiryConversionTablesByType: !sports && !creative \? SEJONG_INQUIRY_CONVERSION_TABLES : undefined/);
assert.match(sejongSource, /inquiryConversionPending: false/);
assert.match(sejongSource, /const weights = sports \|\| creative/);
assert.match(sejongSource, /finalScoreMultiplier: sports \|\| creative \? 500 : 1000/);
assert.match(sejongSource, /koreanHistoryRequired: !sports && !creative/);
assert.match(sejongSource, /additionalEligibilityRequired: creative/);
assert.match(sejongSource, /창의소프트학부 일반학생전형은 국어·수학·영어·탐구 2과목·한국사 응시가 지원자격/);
assert.match(sejongSource, /verifiedAt: "2026-12-14"/);
assert.match(sejongSource, /https:\/\/ipsi\.sejong\.ac\.kr\/ipsi\/regular\/notice\.do\?articleNo=2805&attachNo=2898&mode=download/);
const sejongSocialPairsMatch = sejongSource.match(/const SEJONG_INQUIRY_CONVERSION_SOCIAL_SCIENCE: Record<string, number> = Object\.fromEntries\((\[\[[\s\S]*?\])\);/);
const sejongVocationalPairsMatch = sejongSource.match(/const SEJONG_INQUIRY_CONVERSION_VOCATIONAL: Record<string, number> = Object\.fromEntries\((\[\[[\s\S]*?\])\);/);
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
assert.match(sejongRepositorySource, /import \{ sejongAdmissions2027 \} from "\.\/data2027-sejong"/, "서울 소재 세종대 정시 데이터 연결");
assert.match(sejongRepositorySource, /\.\.\.sejongAdmissions2027/, "세종대 정시 모집단위 저장소 포함");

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
assert.match(ewhaSource, /EWHA_HISTORY_HUMANITIES = \{ 1:10, 2:10, 3:10, 4:9\.8, 5:9\.6, 6:9\.4, 7:9\.2, 8:9, 9:8\.5 \}/);
assert.match(ewhaSource, /inquiryConversionRequired: true/);
assert.match(ewhaSource, /inquiryConversionPending: true/);
assert.match(ewhaSource, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0\.06, "직탐":0 \}/);
assert.match(ewhaSource, /koreanHistoryGradePoints: dual \? undefined/);
assert.match(ewhaSource, /schoolViolencePenaltyRequired: true/);
assert.match(ewhaSource, /schoolViolencePenaltyRateByLevel: \{ 1:0\.10, 2:0\.20, 3:0\.20, 4:0\.40, 5:0\.40, 6:0\.60, 7:0\.60 \}/);
assert.match(ewhaSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(ewhaSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(ewhaSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(ewhaSource, /복수 조치사항의 적용 방식은 모집요강에 별도 명시되지 않아 복수 입력 시 판정 보류/);
assert.match(ewhaSource, /calculationVerified: !dual/);
assert.match(ewhaSource, /const humanitiesWeights = \{ koreanWeight:30, mathWeight:30, englishWeight:20, inquiryWeight:20 \}/);
assert.match(ewhaSource, /const naturalWeights = \{ koreanWeight:25, mathWeight:30, englishWeight:20, inquiryWeight:25 \}/);
assert.match(ewhaSource, /\.\.\.\(dual \? \{ alternateWeighting: humanitiesWeights \} : \{\}\)/);
assert.match(ewhaSource, /inquirySubjects: 2/);
assert.match(ewhaSource, /inquiryAggregation: "sum"/);
assert.match(ewhaSource, /const EWHA_HISTORY_NATURAL = \{ 1:10, 2:10, 3:10, 4:10, 5:9\.8, 6:9\.6, 7:9\.4, 8:9\.2, 9:8\.5 \}/);
assert.match(ewhaSource, /nursingDual\s*\?\s*"간호학부 29명: 인문·자연 두 반영비율로 각각 산출해 높은 점수를 반영/);
assert.match(ewhaSource, /dual\s*\?\s*"미래산업약학전공 20명: 인문·자연 두 반영비율로 각각 산출해 높은 점수를 반영/);
assert.match(ewhaSource, /미래산업약학전공은 가산점을 부여하지 않음/);
assert.match(ewhaSource, /간호학부/);
assert.match(ewhaSource, /계열별 통합선발\(인문계열\)/);
assert.match(ewhaSource, /계열별 통합선발\(자연계열\)/);
assert.match(ewhaSource, /EWHA_SOURCE = "https:\/\/admission\.ewha\.ac\.kr\/upload\/BBS0012\/20260901163445DCYX54\.PDF"/);
assert.match(ewhaSource, /EWHA_INQUIRY_SOURCE = "https:\/\/admission\.ewha\.ac\.kr\/admission\/html\/regular\/notice\.asp"/);
assert.match(ewhaSource, /inquiryConversionSourceUrl: EWHA_INQUIRY_SOURCE/);
assert.match(ewhaSource, /2027학년도 정시모집 수능 성적 산출 방법 및 탐구영역 변환표준점수표 안내/);
assert.match(ewhaSource, /첨부 원본의 백분위별 수치 전수 대조·입력과 당해 연도 국어·수학 최고점 확인 전까지 실제 환산은 보류/);
assert.equal((ewhaSource.match(/verifiedAt: "2026-12-14"/g) ?? []).length, 1, "이화여대 2027 정시 공식 공지 확인일");
const ewhaMappedModuleForFormula2027 = loadTsModule(fileURLToPath(new URL("../lib/regular/data2027-ewha.ts", import.meta.url)));
const ewhaMappedFormulaRows2027 = ewhaMappedModuleForFormula2027.ewhaAdmissions2027;
assert.equal(ewhaMappedFormulaRows2027.filter((row) => row.calculationVerified).length, 20, "이화여대 일반 인문·자연 20개 모집단위 공식 산식 검증");
assert.equal(ewhaMappedFormulaRows2027.filter((row) => !row.calculationVerified).length, 2, "이화여대 복수 산식·한국사 분기 미지원 2개 모집단위 판정 보류");
const ewhaMappedHumanitiesFormula2027 = ewhaMappedFormulaRows2027.find((row) => row.id === "ewha-seoul-na-integrated-humanities");
assert.ok(ewhaMappedHumanitiesFormula2027?.calculationVerified && ewhaMappedHumanitiesFormula2027.inquiryConversionPending);
const ewhaRepositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(ewhaRepositorySource, /import \{ ewhaAdmissions2027 \} from "\.\/data2027-ewha"/);
assert.match(ewhaRepositorySource, /\.\.\.ewhaAdmissions2027/);
const hongikViolenceSource = readFileSync(new URL("../lib/regular/data2027-hongik.ts", import.meta.url), "utf8");
assert.match(hongikViolenceSource, /schoolViolencePenaltyRateByLevel: \{ 1:0\.01, 2:0\.02, 3:0\.03, 4:1 \}/);
assert.match(hongikViolenceSource, /calculationVerified: true/);
assert.match(hongikViolenceSource, /HONGIK_ENGLISH = \{ 1:100, 2:95, 3:88, 4:79, 5:68, 6:55, 7:40, 8:23, 9:4 \}/);
assert.match(hongikViolenceSource, /HONGIK_HISTORY = \{ 1:10, 2:10, 3:10, 4:9\.9, 5:9\.8, 6:9\.7, 7:9\.6, 8:9\.5, 9:9\.4 \}/);
assert.match(hongikViolenceSource, /koreanWeight: art \? 0 : natural \? 20 : 30/);
assert.match(hongikViolenceSource, /mathWeight: art \? 0 : natural \? 35 : 30/);
assert.match(hongikViolenceSource, /inquiryWeight: art \? 0 : natural \? 30 : 25/);
assert.match(hongikViolenceSource, /topAreaWeights: art \? \{ areas:\["korean","math","inquiry"\], count:2, weight:40 \} : undefined/);
assert.match(hongikViolenceSource, /mathChoiceBonusRate: natural \? \{ "미적분":0\.03, "기하":0\.03, "확률과통계":0 \}/);
assert.match(hongikViolenceSource, /inquiryTypeBonusRate: natural \? \{ "사탐":0, "과탐":0\.03, "직탐":0 \}/);
assert.equal((hongikViolenceSource.match(/verifiedAt: "2026-12-09"/g) ?? []).length, 1, "홍익대 서울 2027 정시 공식 원문 재대조일");
assert.equal(hongikViolenceSource.includes("schoolViolencePenaltyBaseScore"), false);
assert.match(hongikViolenceSource, /schoolViolenceDisqualificationLevels: \[5,6,7,8,9\]/);
assert.match(hongikViolenceSource, /복수 조치사항은 각 조치사항별 개별 감점 적용/);
assert.equal(hongikViolenceSource.includes("지원자별 감점·부적합 적용이 미구현"), false);
assert.match(hongikViolenceSource, /HONGIK_SOURCE = "https:\/\/www\.hongik\.ac\.kr\/kr\/admission\/recruitment-regular\.do\?articleNo=155914&attachNo=94256&mode=download"/);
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
assert.match(konkukSource, /schoolViolencePenaltyRateByLevel: \{ 1:0, 2:0\.02, 3:0\.03, 4:0\.20, 5:0\.30, 6:0\.50, 7:0\.50, 8:0\.50, 9:0\.50 \}/);
assert.match(konkukSource, /schoolViolencePenaltyBaseScore: 1000/);
assert.match(konkukSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(konkukSource, /calculationVerified: true/);
assert.match(konkukSource, /verifiedAt: "2026-12-09"/);
assert.equal(konkukSource.includes("대표"), false);
assert.match(konkukSource, /const KONKUK_SOURCE = "https:\/\/www\.konkuk\.ac\.kr\/bbs\/admission\/6282\/1204956\/artclView\.do"/);
const donggukRowsMatch = donggukSource.match(/const DONGGUK_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(donggukRowsMatch);
const donggukRows = JSON.parse(donggukRowsMatch[1]);
assert.equal(donggukRows.length, 55);
assert.match(donggukSource, /https:\/\/ipsi\.dongguk\.edu\/upload\/file\/20260916161730JHGHCW\.PDF/, "동국대 2027 정시 최종 모집요강 공식 원문");
assert.equal((donggukSource.match(/verifiedAt: "2026-12-14"/g) ?? []).length, 1, "동국대 탐구 변환표 공지 확인일");
assert.match(donggukSource, /const csatShare = practical \? 60 : row\.group === "다" \? 90 : 100/);
assert.match(donggukSource, /studentRecordWeight: row\.group === "다" \? 10/);
assert.match(donggukSource, /2026-12-14 동국대 입학처가 2027 탐구 변환표 XLSX를 공식 게시/);
assert.doesNotMatch(donggukSource, /탐구 변환표 미공개/, "공식 게시된 동국대 탐구 변환표를 미공개로 표시하지 않음");
assert.match(donggukSource, /탐구 변환표는 2026-12-14 공식 게시되었으나 원본 수치 전수 입력·검증 전/);
assert.match(donggukSource, /inquiryConversionPending: true/);
assert.match(donggukSource, /inquiryConversionSourceUrl: "https:\/\/ipsi\.dongguk\.edu\/admission\/html\/regular\/noticeView\.asp\?BOARD_IDX=38582"/);
assert.match(donggukSource, /2026-12-14/);
assert.match(donggukSource, /2026-12-14 동국대 입학처가 2027 탐구 변환표 XLSX를 공식 게시/);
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
assert.equal(donggukMappedRows2027.length, 55, "동국대 실제 매핑 모집단위 55개");
assert.equal(donggukMappedRows2027.reduce((sum, row) => sum + row.recruitmentCount, 0), 1166, "동국대 실제 매핑 모집인원 1,166명");
const donggukMappedById2027 = (id) => donggukMappedRows2027.find((row) => row.id === id);
const donggukHumanities2027 = donggukMappedById2027("dongguk-seoul-ga-cultural-heritage");
const donggukNaturalMath2027 = donggukMappedById2027("dongguk-seoul-ga-physics");
const donggukNaturalScience2027 = donggukMappedById2027("dongguk-seoul-ga-chemistry");
const donggukNaturalBoth2027 = donggukMappedById2027("dongguk-seoul-ga-electrical-electronics");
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
assert.ok(donggukMappedRows2027.every((row) => row.calculationVerified === false && row.inquiryConversionPending === true),
  "동국대 공식 변환표 게시 후에도 XLSX 수치 전수 입력·검증 전까지 최종 환산 보류");
assert.equal(donggukMappedRows2027.filter((row) => row.practicalEvaluationRequired).reduce((sum, row) => sum + row.recruitmentCount, 0), 26,
  "동국대 체육교육과·조소전공 실기 모집인원 26명");
assert.ok(donggukMappedRows2027.every((row) => row.schoolViolenceUseMostSevereOnly === true),
  "동국대 복수 학교폭력 조치는 최상위 조치 적용");

assert.match(donggukSource, /inquiryConversionRequired: true/);
assert.match(donggukSource, /schoolViolencePenaltyByLevel: \{ 1:0, 2:0, 3:0, 4:100, 5:200, 6:300, 7:400 \}/);
assert.match(donggukSource, /schoolViolenceDisqualificationLevels: \[8,9\]/);
assert.match(donggukSource, /schoolViolenceUseMostSevereOnly: true/);
assert.match(donggukSource, /복수 조치사항은 상위 조치사항 적용/);
assert.equal(donggukSource.includes("대표"), false);
assert.match(seoultechSource, /서울과학기술대학교/);
assert.match(seoultechSource, /const SEOULTECH_SOURCE = "https:\/\/admission\.seoultech\.ac\.kr\/cms\/FR_BBS_CON\/BoardView\.do\?MENU_ID=380&CONTENTS_NO=5&SITE_NO=2&BOARD_SEQ=3&BBS_SEQ=534"/);
assert.match(seoultechSource, /SEOULTECH_ENGLISH = \{ 1:135, 2:132, 3:128, 4:120, 5:100, 6:80, 7:60, 8:30, 9:0 \}/);
assert.match(seoultechSource, /SEOULTECH_HISTORY = \{ 1:0, 2:0, 3:0, 4:-1, 5:-2, 6:-3, 7:-4, 8:-5, 9:-10 \}/);
assert.match(seoultechSource, /subjectMaximumScores: \{ korean: 139, math: 139 \}/, "서울과기대 2027 수능 국어·수학 최고점 139 반영");
assert.match(seoultechSource, /englishMaximumScore: 135/);
assert.match(seoultechSource, /schoolViolencePenaltyByLevel: \{ 1:5, 2:5, 3:5, 4:10, 5:10, 6:10, 7:10, 8:30, 9:30 \}/);
assert.match(seoultechSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(seoultechSource, /사건별 최고 감점을 건별 누적/);
assert.match(seoultechSource, /koreanHistoryGradePoints: SEOULTECH_HISTORY/);
assert.match(seoultechSource, /calculationVerified: false/);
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
  const type = row[3];  if (type.endsWith("Practical")) totals.practical += count;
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
assert.match(seoultechSource, /inquiryTypeBonusRate: type === "natural" \? \{ 사탐: 0, 과탐: 0\.07, 직탐: 0 \} : undefined/);
const seoulExtraSource = readFileSync(new URL("../lib/regular/data2027-extra-seoul.ts", import.meta.url), "utf8");
const sangmyungRowsMatch = seoulExtraSource.match(/const SANGMYUNG_ROWS = (\[[\s\S]*?\]) as const;/);
const sungshinRowsMatch = seoulExtraSource.match(/const SUNGSHIN_ROWS = (\[[\s\S]*?\]) as const;/);
const dongdukRowsMatch = seoulExtraSource.match(/const DONGDUK_ROWS = (\[[\s\S]*?\]) as const;/);
const myongjiRowsMatch = seoulExtraSource.match(/const MYONGJI_ROWS = (\[[\s\S]*?\]) as const;/);
const sogangSource = readFileSync(new URL("../lib/regular/data2027.ts", import.meta.url), "utf8");
const sogangAdmissionsRows2027Match = sogangSource.match(/const SOGANG_ROWS = (\[[\s\S]*?\]) as const;/);
assert.ok(sogangAdmissionsRows2027Match);
const sogangAdmissionsRows2027 = JSON.parse(sogangAdmissionsRows2027Match[1]);
assert.equal(sogangAdmissionsRows2027.length, 23);
const sogangAuditBlock = sogangSource.slice(sogangSource.indexOf("// 서강대학교 2027 정시"), sogangSource.indexOf("// 2027학년도 숭실대"));
assert.match(sogangAuditBlock, /최종 모집요강 p\.5, p\.8, p\.11, p\.34 공식 원문 재대조 \(2026-12-07\)/);
assert.match(sogangAuditBlock, /verifiedAt: "2026-12-07"/);
assert.deepEqual(sogangAdmissionsRows2027.reduce((totals, row) => {
  totals[row.group] += row.recruitmentCount;
  totals.total += row.recruitmentCount;
  return totals;
}, { 가: 0, 나: 0, 다: 0, total: 0 }), { 가: 0, 나: 513, 다: 110, total: 623 });
assert.match(sogangSource, /SOGANG_ENGLISH = \{ 1:100, 2:99\.5, 3:98\.5, 4:97, 5:95, 6:92\.5, 7:89\.5, 8:86, 9:82 \}/);
assert.match(sogangSource, /SOGANG_SOURCE = "https:\/\/admission\.sogang\.ac\.kr\/upload\/GUIDES\/202509011514258V5BHK\.pdf"/);
assert.match(sogangSource, /englishWeight: 100/, "서강대 영어 등급별 가산점은 엔진에 반영되어야 함");
assert.match(sogangSource, /inquiryConversionRequired: true/);
assert.match(sogangAuditBlock, /전 계열 국어 표준점수×1\.1 \+ 수학 표준점수×1\.3 \+ 탐구 2과목 변환표준점수 합×0\.6/);
assert.equal(sogangAuditBlock.includes("숭실"), false, "서강대 데이터에 숭실대 설명이 섞이지 않아야 함");
assert.match(sogangSource, /schoolViolencePenaltyByLevel: \{ 1: 100 \}/);
assert.match(sogangSource, /schoolViolenceDisqualificationLevels: \[2,3,4,5,6,7,8,9\]/);
assert.match(sogangSource, /schoolViolenceUseMostSevereOnly: true/);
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
assert.match(dongdukAuditSection, /최종 모집요강 p\.8, p\.25~26/);
assert.match(dongdukAuditSection, /2026-12-07/);
assert.match(dongdukAuditSection, /https:\/\/ipsi\.dongduk\.ac\.kr\/ipsi\/contents\/admhelper-notice\.do\?id=92278/);
assert.match(dongdukAuditSection, /verifiedAt: "2026-12-07"/);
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
const sungshinAuditBlock = seoulExtraSource.slice(seoulExtraSource.indexOf("// 성신여자대학교 2027"), seoulExtraSource.indexOf("// 2027학년도 동덕여자대학교"));
assert.match(sungshinAuditBlock, /최종 모집요강 p\.6, p\.18~19, p\.42~43, p\.48 공식 원문 재대조 \(2026-12-07\)/);
assert.match(sungshinAuditBlock, /verifiedAt: "2026-12-07"/);
assert.match(sungshinAuditBlock, /SUNGSHIN_SOURCE = "https:\/\/ipsi\.sungshin\.ac\.kr\/bbs\/fileview\.php\?bbsid=guideline&file_seq=2989"/);
assert.match(seoulExtraSource, /SUNGSHIN_ENGLISH = \{ 1:100, 2:97, 3:94, 4:85, 5:60, 6:40, 7:25, 8:10, 9:0 \}/);
assert.match(seoulExtraSource, /실기평가 점수 미입력\(수능/);
assert.match(seoulExtraSource, /schoolViolencePenaltyByLevel: \{ 1:3, 2:6, 3:9, 4:12, 5:15, 6:20 \}/);
assert.match(seoulExtraSource, /schoolViolenceDisqualificationLevels: \[7,8,9\]/);
assert.match(seoulExtraSource, /schoolViolenceMultipleActionHandlingRequired: true/);
assert.match(seoulExtraSource, /calculationVerified: !nursing/);
assert.match(seoulExtraSource, /간호학과.*사회탐구 2과목 또는 사회·과학 각 1과목/);
assert.match(seoulExtraSource, /복수 조치 시 7~9호 결격이 없으면 공식 처리 기준 미명시로 판정 보류/);
assert.match(seoulExtraSource, /과목 조합 자동검증 미지원으로 판정 보류/);
assert.match(seoulExtraSource, /자연·AI·공학계열은 과탐 최상위 1과목 백분위의 10%를 환산 후 가산/);
assert.ok(sangmyungRowsMatch);
const sangmyungRows = JSON.parse(sangmyungRowsMatch[1]);
assert.equal(sangmyungRows.length, 28);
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
assert.match(kwangwoonAuditSection, /2026-12-14/);
assert.match(kwangwoonAuditSection, /KWANGWOON_INQUIRY_SOURCE = "https:\/\/iphak\.kw\.ac\.kr\/help\/notice_list\.php"/);
assert.match(kwangwoonAuditSection, /31개 모집단위, 700명/);
assert.match(kwangwoonAuditSection, /https:\/\/iphak\.kw\.ac\.kr\/mojib\/mojib\.php\?m_type=JEONGSI&m_year=2027/);
assert.match(kwangwoonAuditSection, /verifiedAt: "2026-12-14"/);
assert.match(kwangwoonAuditSection, /inquiryConversionSourceUrl: KWANGWOON_INQUIRY_SOURCE/);
assert.match(kwangwoonAuditSection, /inquiryConversionPending: true/);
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
assert.equal(ericaRows.some((row) => row[0] === "business-na" && row[4] === 40), true);assert.equal(ericaRows.some((row) => row[0] === "lions-free-major-na" && row[4] === 94), true);
assert.match(gyeonggiSource, /HANYANG_ERICA_ENGLISH = \{ 1: 100, 2: 99, 3: 96, 4: 91, 5: 80, 6: 60, 7: 40, 8: 20, 9: 0 \}/);
assert.match(gyeonggiSource, /HANYANG_ERICA_HISTORY = \{ 1: 10, 2: 9\.9, 3: 9\.8, 4: 9\.7, 5: 9\.6, 6: 9\.0 \}/);
assert.match(gyeonggiSource, /inquiryConversionRequired: true/);
assert.match(gyeonggiSource, /calculationVerified: false/);
assert.match(gyeonggiSource, /학교폭력 조치사항은 총점 1,000점에서 감점/);

const repositorySource = readFileSync(new URL("../lib/regular/repository.ts", import.meta.url), "utf8");
assert.match(repositorySource, /getRegularAdmissionSourceAudit/);
assert.match(repositorySource, /sourceRows\.length/);
assert.match(repositorySource, /duplicateIds: Object\.entries\(counts\)/);
assert.match(regularAuditSource, /getRegularAdmissionSourceAudit/);
const recommendationSource = readFileSync(new URL("../lib/regular/recommend.ts", import.meta.url), "utf8");
assert.match(recommendationSource, /전년도 환산식 변경으로 기준점 비교 불가/);
assert.match(recommendationSource, /seenUniversitiesAcrossGroups/);
assert.match(recommendationSource, /seenPortfolioUniversities/);
const portfolioSource = readFileSync(new URL("../lib/regular/portfolio.ts", import.meta.url), "utf8");
assert.match(portfolioSource, /comparableUniversitiesByGroup\.every\(\(count\) => count >= 3\)/);
assert.match(regularAuditSource, /mode === "weighted-sum-with-additive-bonuses"\) return false/);
assert.match(regularAuditSource, /invalidBenchmarkMetadata/);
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
  [sejongNaturalFive2027, 0.05, 11.9, 12.1875, "5%"],
  [sejongNaturalThree2027, 0.03, 7.14, 7.3125, "3%"],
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

const ewhaMappedFormulaPending2027 = calculateRegularAdmission(ewhaMappedHumanitiesFormula2027, {
  korean:128, math:131, englishGrade:2, inquiry1:67.11, inquiry2:65.71,
  inquiry1Percentile:99, inquiry2Percentile:97, koreanHistoryGrade:3,
  mathType:"미적분", inquiry1Type:"사탐", inquiry2Type:"사탐",
  schoolViolenceStatus:"해당 없음", schoolViolenceActionLevels:[],
});
assert.equal(ewhaMappedFormulaPending2027.formulaVerified, true, "이화여대 공식 산식 확인과 실제 변환표 입력 상태를 분리");
assert.equal(ewhaMappedFormulaPending2027.calculationVerified, false, "이화여대 당해 연도 최고점·탐구 변환표 미확보 시 최종 환산 보류");

// Exercise the actual recommendation function with synthetic admissions:
// 6 universities per group, each with 2 departments. Results must retain 5
// distinct universities per group rather than allowing one university to fill all slots.
const strategyPath = fileURLToPath(new URL("../lib/regular/strategy2027.ts", import.meta.url));
const recommendationPath = fileURLToPath(new URL("../lib/regular/recommend.ts", import.meta.url));
function loadTsModule(path, modules = {}) {
  const compiledModule = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },