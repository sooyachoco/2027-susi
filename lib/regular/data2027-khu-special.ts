import type { RegularTrackPolicy } from "./types";

const KHU_2027_SOURCE = "https://iphak.khu.ac.kr/detail.do?board_seq=19434";

// 2027 정시 모집요강 p.14~15의 전형별 군별 상한.
// 모집단위별 배정 인원 및 지원 가능 표시는 별도 원문 대조 전까지 임의 배분하지 않는다.
export const khuSpecialTrackPolicies2027: RegularTrackPolicy[] = [
  {
    id: "khu-ga-rural",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "가",
    trackName: "농어촌학생",
    applicantEligibilityKey: "khu-rural",
    totalRecruitmentCap: 76,
    departmentRecruitmentRule: "가군 전체 상한 76명. 모집단위별 선발 가능 여부와 인원은 공식 요강의 표시를 개별 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: [
      "농어촌학생 지원자격은 공식 2027학년도 정시 모집요강의 자격 기준 및 거주·재학 요건을 충족해야 함.",
      "중·고 6년 이수 유형 또는 초·중·고 12년 이수 유형의 세부 요건을 원문으로 확인해야 함."
    ],
    requiredEvidence: ["학교장 확인서 및 모집요강에서 정한 주민등록초본·학교생활기록부 등 증빙서류."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  },
  {
    id: "khu-na-rural",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "나",
    trackName: "농어촌학생",
    applicantEligibilityKey: "khu-rural",
    totalRecruitmentCap: 38,
    departmentRecruitmentRule: "나군 전체 상한 38명. 모집단위별 선발 가능 여부와 인원은 공식 요강의 표시를 개별 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: [
      "농어촌학생 지원자격은 공식 2027학년도 정시 모집요강의 자격 기준 및 거주·재학 요건을 충족해야 함.",
      "중·고 6년 이수 유형 또는 초·중·고 12년 이수 유형의 세부 요건을 원문으로 확인해야 함."
    ],
    requiredEvidence: ["학교장 확인서 및 모집요강에서 정한 주민등록초본·학교생활기록부 등 증빙서류."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  },
  {
    id: "khu-ga-beneficiary",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "가",
    trackName: "기초생활수급자·차상위계층·한부모가족 지원대상자",
    applicantEligibilityKey: "khu-beneficiary",
    totalRecruitmentCap: 67,
    departmentRecruitmentRule: "가군 전체 상한 67명. 모집단위별 선발 가능 여부와 인원은 공식 요강의 표시를 개별 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: [
      "기초생활보장법상 수급(권)자 가구 학생.",
      "차상위계층 확인 또는 관련 복지급여 수급 대상 가구 학생.",
      "한부모가족지원법상 지원대상 가구 학생."
    ],
    requiredEvidence: ["수급자증명서, 차상위계층 관련 증명서, 한부모가족증명서 등 해당 자격 증빙."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  },
  {
    id: "khu-na-beneficiary",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "나",
    trackName: "기초생활수급자·차상위계층·한부모가족 지원대상자",
    applicantEligibilityKey: "khu-beneficiary",
    totalRecruitmentCap: 28,
    departmentRecruitmentRule: "나군 전체 상한 28명. 모집단위별 선발 가능 여부와 인원은 공식 요강의 표시를 개별 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibilityCriteria: [
      "기초생활보장법상 수급(권)자 가구 학생.",
      "차상위계층 확인 또는 관련 복지급여 수급 대상 가구 학생.",
      "한부모가족지원법상 지원대상 가구 학생."
    ],
    requiredEvidence: ["수급자증명서, 차상위계층 관련 증명서, 한부모가족증명서 등 해당 자격 증빙."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  },
  {
    id: "khu-ga-specialized",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "가",
    trackName: "특성화고교졸업자",
    applicantEligibilityKey: "khu-specialized",
    totalRecruitmentCap: 29,
    departmentRecruitmentRule: "가군 전체 상한 29명. 동일계열 기준학과 또는 전문교과 이수 여부 및 모집단위별 지원 가능 표시는 별도 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibleDepartmentIds: [
      "khu-seoul-ga-political-science",
      "khu-seoul-ga-public-administration",
      "khu-seoul-ga-sociology",
      "khu-seoul-ga-economics",
      "khu-seoul-ga-trade",
      "khu-seoul-ga-media",
      "khu-seoul-ga-business-accounting",
      "khu-seoul-ga-hospitality-management",
      "khu-seoul-ga-culinary-food-design",
      "khu-seoul-ga-tourism-entertainment",
      "khu-international-ga-electronic-engineering",
      "khu-international-ga-computer-engineering",
      "khu-international-ga-software-convergence"
    ],
    eligibilityCriteria: [
      "특성화고교 졸업(예정)자 중 모집요강의 동일계열 기준학과 요건을 충족하는 자.",
      "기준학과 외 지원 가능 여부는 관련 전문교과 이수 단위와 대학 입학처 확인이 필요함."
    ],
    requiredEvidence: ["학교생활기록부 및 모집요강에서 정한 기준학과·전문교과 이수 증빙."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  },
  {
    id: "khu-na-specialized",
    universityId: "khu-special",
    universityName: "경희대학교(서울·국제)",
    region: "서울",
    group: "나",
    trackName: "특성화고교졸업자",
    applicantEligibilityKey: "khu-specialized",
    totalRecruitmentCap: 24,
    departmentRecruitmentRule: "나군 전체 상한 24명. 동일계열 기준학과 또는 전문교과 이수 여부 및 모집단위별 지원 가능 표시는 별도 확인해야 하며, 학과별 인원으로 임의 배분하지 않음.",
    byMajorGroupCaps: {},
    eligibilityMark: "◎",
    eligibilityMustBeConfirmedPerDepartment: true,
    eligibleDepartmentIds: [
      "khu-international-na-mechanical-engineering",
      "khu-international-na-industrial-management-engineering",
      "khu-international-na-chemical-engineering",
      "khu-international-na-advanced-materials",
      "khu-international-na-architecture-5yr",
      "khu-international-na-industrial-design",
      "khu-international-na-visual-design-csat",
      "khu-international-na-landscape-design",
      "khu-international-na-clothing-design-csat",
      "khu-international-na-digital-content"
    ],
    eligibilityCriteria: [
      "특성화고교 졸업(예정)자 중 모집요강의 동일계열 기준학과 요건을 충족하는 자.",
      "기준학과 외 지원 가능 여부는 관련 전문교과 이수 단위와 대학 입학처 확인이 필요함."
    ],
    requiredEvidence: ["학교생활기록부 및 모집요강에서 정한 기준학과·전문교과 이수 증빙."],
    sourceUrl: KHU_2027_SOURCE,
    verifiedAt: "2026-12-14",
    note: "군별 총 상한만 반영. 캠퍼스·모집단위별 지원 가능 표시와 세부 배정 인원은 추가 대조가 필요하므로 개별 학과 적합 판정에는 사용하지 않음."
  }
];

const totals: Record<"가" | "나", number> = { 가: 0, 나: 0 };
for (const policy of khuSpecialTrackPolicies2027) {
  if (policy.group === "가" || policy.group === "나") {
    totals[policy.group] += policy.totalRecruitmentCap;
  } else {
    throw new Error(`경희대 특별전형에 지원군 외 값이 포함됨: ${policy.group}`);
  }
}

if (khuSpecialTrackPolicies2027.length !== 6 || totals.가 !== 172 || totals.나 !== 90 ||
    khuSpecialTrackPolicies2027.reduce((sum, policy) => sum + policy.totalRecruitmentCap, 0) !== 262) {
  throw new Error("경희대 2027 정시 기회균형 군별 모집 상한 검증 실패");
}
