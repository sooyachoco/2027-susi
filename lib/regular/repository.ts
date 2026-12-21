import { regularAdmissions2027 } from "./data2027";
import { sogangAdmissions2027 } from "./data2027-sogang";
import { snuAdmissions2027 } from "./data2027-snu";
import { yonseiAdmissions2027 } from "./data2027-yonsei";
import { koreaAdmissions2027, koreaCurriculumAdmissions2027, koreaSpecialTrackPolicies2027 } from "./data2027-korea";
import { hanyangSpecialTrackPolicies2027 } from "./data2027-hanyang-special";
import { khuSpecialTrackPolicies2027 } from "./data2027-khu-special";
import { hanyangSeoulAdmissions2027 } from "./data2027-hanyang";
import { uosAdmissions2027 } from "./data2027-uos";
import { skkuAdmissions2027 } from "./data2027-skku";
import { regularAdmissions2027Batch2 } from "./data2027Batch2";
import { regularAdmissions2027SeoulExtra } from "./data2027-extra-seoul";
import { myongjiYonginAdmissions2027 } from "./data2027-myongji-yongin";
import { hansungAdmissions2027 } from "./data2027-extra-seoul";
import { duksungAdmissions2027 } from "./data2027-extra-seoul";
import { seoulwomenAdmissions2027 } from "./data2027-seoulwomen";
import { sejongAdmissions2027 } from "./data2027-sejong";
import { hongikSeoulAdmissions2027 } from "./data2027-hongik";
import { cauAdmissions2027 } from "./data2027-cau";
import { suwonAdmissions2027 } from "./data2027-suwon";
import { euljiAdmissions2027 } from "./data2027-eulji";
import { regularAdmissions2027Gyeonggi } from "./data2027-gyeonggi";
import { regularAdmissions2027Gachon } from "./data2027-gachon";
import { regularAdmissions2027Incheon } from "./data2027-incheon";
import { inhaAdmissions2027 } from "./data2027-inha";
import { seoultechAdmissions2027 } from "./data2027-seoultech";
import { donggukAdmissions2027 } from "./data2027-dongguk";
import { konkukAdmissions2027 } from "./data2027-konkuk";
import { khuInternationalAdmissions2027 } from "./data2027-khu-international";
import { khuSeoulAdmissions2027 } from "./data2027-khu-seoul";
import { ewhaAdmissions2027 } from "./data2027-ewha";
import { snueAdmissions2027 } from "./data2027-snue";
import { seokyeongAdmissions2027 } from "./data2027-seokyeong";
import { samyukAdmissions2027 } from "./data2027-samyuk";
import { hufsAdmissions2027 } from "./data2027-hufs";
import { sookmyungAdmissions2027 } from "./data2027-sookmyung";
import { skhuAdmissions2027 } from "./data2027-skhu";
import { catholicSeonguiAdmissions2027 } from "./data2027-catholic-seongui";
import { chugyeAdmissions2027 } from "./data2027-chugye";
import { dankookJukjeonAdmissions2027 } from "./data2027-dankook";
import { knsuAdmissions2027, gangseoAdmissions2027 } from "./data2027-seoul-batch";
import type { RegularAdmission } from "./types";

const TARGET_REGIONS = new Set(["서울", "경기", "인천", "서울·경기"]);

const ALL_REGULAR_ADMISSIONS_2027: RegularAdmission[] = [
  ...regularAdmissions2027,
  ...sogangAdmissions2027,
  ...snuAdmissions2027,
  ...yonseiAdmissions2027,
  ...koreaAdmissions2027,
  ...koreaCurriculumAdmissions2027,
  ...hanyangSeoulAdmissions2027,
  ...uosAdmissions2027,
  ...skkuAdmissions2027,
  ...regularAdmissions2027Batch2,
  ...regularAdmissions2027SeoulExtra,
  ...myongjiYonginAdmissions2027,
  ...hansungAdmissions2027,
  ...duksungAdmissions2027,
  ...seoulwomenAdmissions2027,
  ...sejongAdmissions2027,
  ...hongikSeoulAdmissions2027,
  ...cauAdmissions2027,
  ...suwonAdmissions2027,
  ...euljiAdmissions2027,
  ...regularAdmissions2027Gyeonggi,
  ...regularAdmissions2027Gachon,
  ...regularAdmissions2027Incheon,
  ...inhaAdmissions2027,
  ...seoultechAdmissions2027,
  ...donggukAdmissions2027,
  ...konkukAdmissions2027,
  ...khuInternationalAdmissions2027,
  ...khuSeoulAdmissions2027,
  ...ewhaAdmissions2027,
  ...snueAdmissions2027,
  ...seokyeongAdmissions2027,
  ...samyukAdmissions2027,
  ...hufsAdmissions2027,
  ...sookmyungAdmissions2027,
  ...skhuAdmissions2027,
  ...catholicSeonguiAdmissions2027,
  ...chugyeAdmissions2027,
  ...dankookJukjeonAdmissions2027,
  ...knsuAdmissions2027,
  ...gangseoAdmissions2027,
];

function isExcludedAdmission(item: RegularAdmission) {
  const text = `${item.universityName} ${item.department} ${item.majorGroup}`.replace(/\s+/g, "");
  return text.includes("신학") || text.includes("신학대");
}

function hasConfirmedRecruitmentCount(item: RegularAdmission) {
  // 0명은 확정 모집인원이 아니라 조건부 선발 행이므로 정시 후보에서 제외한다.
  return item.recruitmentCount == null || item.recruitmentCount > 0;
}

function isGeneralRegularAdmission(item: RegularAdmission) {
  // 일반전형 내 별도 통과 요건(예: 항공신체검사)은 유지하고, 전형 자체가 일반전형이 아닌 행만 제외한다.
  return item.generalRegularAdmission !== false;
}

function hasInvalidSourceMetadata(row: RegularAdmission) {
  const sourceUrl = row.sourceUrl?.trim();
  let validHttpUrl = false;
  if (sourceUrl) {
    try {
      const parsedUrl = new URL(sourceUrl);
      validHttpUrl = parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
    } catch {
      validHttpUrl = false;
    }
  }
  const verifiedAt = row.verifiedAt?.trim();
  return !validHttpUrl || !verifiedAt || !Number.isFinite(Date.parse(verifiedAt));
}

export function getRegularAdmissions(): RegularAdmission[] {
  const seen = new Set<string>();
  return ALL_REGULAR_ADMISSIONS_2027.filter((item) => {
    if (!TARGET_REGIONS.has(item.region) || isExcludedAdmission(item) || !hasConfirmedRecruitmentCount(item) || !isGeneralRegularAdmission(item)) return false;
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export function findRegularAdmission(id: string): RegularAdmission | undefined {
  return getRegularAdmissions().find((item) => item.id === id);
}

/**
 * Audits the raw source rows before getRegularAdmissions() deduplicates them.
 * This keeps cross-file ID collisions visible to the audit API.
 */
export function getRegularAdmissionSourceAudit() {
  const scopedRows = ALL_REGULAR_ADMISSIONS_2027.filter((item) =>
    TARGET_REGIONS.has(item.region) && !isExcludedAdmission(item),
  );
  const eligibleRows = scopedRows.filter(isGeneralRegularAdmission);
  const sourceRows = eligibleRows.filter(hasConfirmedRecruitmentCount);
  // Validate raw rows before the recommendation repository removes zero or malformed counts.
  const invalidRecruitmentRows = eligibleRows.filter((item) =>
    item.recruitmentCount != null &&
    (!Number.isInteger(item.recruitmentCount) || item.recruitmentCount < 0),
  );
  const zeroRecruitmentRows = eligibleRows.filter((item) => item.recruitmentCount === 0);
  // Audit source metadata on raw eligible rows, before duplicate-ID removal and zero-seat filtering.
  const invalidSourceMetadataRows = eligibleRows.filter(hasInvalidSourceMetadata);
  const counts = sourceRows.reduce<Record<string, number>>((result, item) => {
    result[item.id] = (result[item.id] ?? 0) + 1;
    return result;
  }, {});
  return {
    sourceRows: sourceRows.length,
    excludedNonGeneralRegularRows: scopedRows.length - eligibleRows.length,
    excludedNonPositiveRecruitmentRows: eligibleRows.length - sourceRows.length,
    uniqueIds: Object.keys(counts).length,
    invalidRecruitmentRows,
    invalidSourceMetadataRows,
    zeroRecruitmentRows,
    duplicateIds: Object.entries(counts)
      .filter(([, count]) => count > 1)
      .flatMap(([id, count]) => [...new Set(sourceRows.filter((item) => item.id === id).map((item) => item.region))]
        .map((region) => ({ id, count, region }))),
  };
}


/** 학과별 고정 인원으로 오인하지 않도록 별도 정책으로 제공하는 대학 단위 정시 특별전형 규칙. */
export function getRegularTrackPolicies2027() {
  return [...koreaSpecialTrackPolicies2027, ...hanyangSpecialTrackPolicies2027, ...khuSpecialTrackPolicies2027].filter((policy) => TARGET_REGIONS.has(policy.region));
}
