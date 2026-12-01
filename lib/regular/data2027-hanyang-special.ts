import type { RegularTrackPolicy } from "./types";

const HANYANG_SOURCE = "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf";

// 2027학년도 한양대 서울캠퍼스 정시 정원 외 특별전형.
// 모집단위별 확정 인원이 아니라 ◎ 지원 가능 표시, 계열별 총 상한, 모집단위별 최대가능인원을 분리해 관리한다.
export const hanyangSpecialTrackPolicies2027: RegularTrackPolicy[] = [
  {
    "id": "hanyang-seoul-가-rural",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "가",
    "trackName": "농어촌학생",
    "applicantEligibilityKey": "hanyang-seoul-rural",
    "totalRecruitmentCap": 49,
    "departmentRecruitmentRule": "가군 계열별 총 상한: 자연 30명, 인문 11명, 상경 8명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 30,
      "인문": 11,
      "상경": 8
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-가-architecture-five",
      "hanyang-seoul-가-architecture-engineering",
      "hanyang-seoul-가-civil-environment",
      "hanyang-seoul-가-urban-engineering",
      "hanyang-seoul-가-resource-environment",
      "hanyang-seoul-가-biomedical-engineering",
      "hanyang-seoul-가-organic-nano",
      "hanyang-seoul-가-mechanical",
      "hanyang-seoul-가-nuclear",
      "hanyang-seoul-가-industrial",
      "hanyang-seoul-가-nursing",
      "hanyang-seoul-가-korean-language",
      "hanyang-seoul-가-chinese-language",
      "hanyang-seoul-가-english-language",
      "hanyang-seoul-가-history",
      "hanyang-seoul-가-philosophy",
      "hanyang-seoul-가-political-science",
      "hanyang-seoul-가-sociology",
      "hanyang-seoul-가-physics",
      "hanyang-seoul-가-chemistry",
      "hanyang-seoul-가-economics-finance",
      "hanyang-seoul-가-clothing",
      "hanyang-seoul-가-food-nutrition",
      "hanyang-seoul-가-interior-architecture-design"
    ],
    "eligibilityCriteria": [
      "중·고 6년 이수: 중학교 입학일부터 고교 졸업까지 농어촌·도서벽지 학교 전 교육과정 이수 및 재학기간 본인·부·모 모두 실제 거주.",
      "초·중·고 12년 이수: 초등학교 입학일부터 고교 졸업까지 해당 지역 학교 전 교육과정 이수 및 재학기간 본인 실제 거주.",
      "과학고·외국어고·국제고·예술고·체육고·학력인정고 등 모집요강상 제외 대상은 지원 불가."
    ],
    "requiredEvidence": [
      "6년 유형: 학생·부·모 주민등록초본, 가족관계증명서, 중학교 학교생활기록부, 학교장 지원자격확인서.",
      "12년 유형: 학생 주민등록초본, 초·중학교 학교생활기록부, 학교장 지원자격확인서."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-나-rural",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "나",
    "trackName": "농어촌학생",
    "applicantEligibilityKey": "hanyang-seoul-rural",
    "totalRecruitmentCap": 29,
    "departmentRecruitmentRule": "나군 계열별 총 상한: 자연 17명, 인문 4명, 상경 8명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 17,
      "인문": 4,
      "상경": 8
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-나-information-systems",
      "hanyang-seoul-나-electrical-engineering",
      "hanyang-seoul-나-advanced-materials",
      "hanyang-seoul-나-chemical-engineering",
      "hanyang-seoul-나-biotechnology",
      "hanyang-seoul-나-media-communication",
      "hanyang-seoul-나-tourism",
      "hanyang-seoul-나-mathematics",
      "hanyang-seoul-나-life-science",
      "hanyang-seoul-나-business",
      "hanyang-seoul-나-finance-business"
    ],
    "eligibilityCriteria": [
      "중·고 6년 이수: 중학교 입학일부터 고교 졸업까지 농어촌·도서벽지 학교 전 교육과정 이수 및 재학기간 본인·부·모 모두 실제 거주.",
      "초·중·고 12년 이수: 초등학교 입학일부터 고교 졸업까지 해당 지역 학교 전 교육과정 이수 및 재학기간 본인 실제 거주.",
      "과학고·외국어고·국제고·예술고·체육고·학력인정고 등 모집요강상 제외 대상은 지원 불가."
    ],
    "requiredEvidence": [
      "6년 유형: 학생·부·모 주민등록초본, 가족관계증명서, 중학교 학교생활기록부, 학교장 지원자격확인서.",
      "12년 유형: 학생 주민등록초본, 초·중학교 학교생활기록부, 학교장 지원자격확인서."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-가-balanced",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "가",
    "trackName": "기회균형선발",
    "applicantEligibilityKey": "hanyang-seoul-balanced",
    "totalRecruitmentCap": 28,
    "departmentRecruitmentRule": "가군 계열별 총 상한: 자연 15명, 인문 8명, 상경 5명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 15,
      "인문": 8,
      "상경": 5
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-가-architecture-five",
      "hanyang-seoul-가-architecture-engineering",
      "hanyang-seoul-가-civil-environment",
      "hanyang-seoul-가-urban-engineering",
      "hanyang-seoul-가-resource-environment",
      "hanyang-seoul-가-organic-nano",
      "hanyang-seoul-가-mechanical",
      "hanyang-seoul-가-nuclear",
      "hanyang-seoul-가-industrial",
      "hanyang-seoul-가-korean-language",
      "hanyang-seoul-가-chinese-language",
      "hanyang-seoul-가-english-language",
      "hanyang-seoul-가-history",
      "hanyang-seoul-가-philosophy",
      "hanyang-seoul-가-political-science",
      "hanyang-seoul-가-sociology",
      "hanyang-seoul-가-physics",
      "hanyang-seoul-가-chemistry",
      "hanyang-seoul-가-economics-finance",
      "hanyang-seoul-가-clothing",
      "hanyang-seoul-가-food-nutrition",
      "hanyang-seoul-가-interior-architecture-design"
    ],
    "eligibilityCriteria": [
      "기초생활보장법상 수급(권)자 가구 학생.",
      "차상위계층 중 해당 복지급여 수급 또는 차상위계층 확인서 발급 대상 가구 학생.",
      "한부모가족지원법 제5조 및 제5조의2에 따른 지원대상 가구 학생."
    ],
    "requiredEvidence": [
      "기초생활수급자 증명서.",
      "차상위 자활·장애수당·장애인연금·차상위계층 확인서 또는 본인부담경감 증명서 중 해당 서류.",
      "한부모가족증명서."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-나-balanced",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "나",
    "trackName": "기회균형선발",
    "applicantEligibilityKey": "hanyang-seoul-balanced",
    "totalRecruitmentCap": 14,
    "departmentRecruitmentRule": "나군 계열별 총 상한: 자연 8명, 인문 2명, 상경 4명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 8,
      "인문": 2,
      "상경": 4
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-나-information-systems",
      "hanyang-seoul-나-electrical-engineering",
      "hanyang-seoul-나-advanced-materials",
      "hanyang-seoul-나-chemical-engineering",
      "hanyang-seoul-나-biotechnology",
      "hanyang-seoul-나-media-communication",
      "hanyang-seoul-나-tourism",
      "hanyang-seoul-나-mathematics",
      "hanyang-seoul-나-life-science",
      "hanyang-seoul-나-business",
      "hanyang-seoul-나-finance-business"
    ],
    "eligibilityCriteria": [
      "기초생활보장법상 수급(권)자 가구 학생.",
      "차상위계층 중 해당 복지급여 수급 또는 차상위계층 확인서 발급 대상 가구 학생.",
      "한부모가족지원법 제5조 및 제5조의2에 따른 지원대상 가구 학생."
    ],
    "requiredEvidence": [
      "기초생활수급자 증명서.",
      "차상위 자활·장애수당·장애인연금·차상위계층 확인서 또는 본인부담경감 증명서 중 해당 서류.",
      "한부모가족증명서."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-가-specialized",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "가",
    "trackName": "특성화고교졸업자",
    "applicantEligibilityKey": "hanyang-seoul-specialized",
    "totalRecruitmentCap": 24,
    "departmentRecruitmentRule": "가군 계열별 총 상한: 자연 19명, 인문 0명, 상경 5명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 19,
      "인문": 0,
      "상경": 5
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-가-architecture-five",
      "hanyang-seoul-가-architecture-engineering",
      "hanyang-seoul-가-civil-environment",
      "hanyang-seoul-가-urban-engineering",
      "hanyang-seoul-가-resource-environment",
      "hanyang-seoul-가-biomedical-engineering",
      "hanyang-seoul-가-organic-nano",
      "hanyang-seoul-가-mechanical",
      "hanyang-seoul-가-nuclear",
      "hanyang-seoul-가-industrial",
      "hanyang-seoul-가-economics-finance",
      "hanyang-seoul-가-clothing",
      "hanyang-seoul-가-food-nutrition",
      "hanyang-seoul-가-interior-architecture-design"
    ],
    "eligibilityCriteria": [
      "특성화고에서 입학 후 전 교육과정을 이수하고 지원 모집단위 동일계열 기준학과 졸업(예정).",
      "또는 동일계열 전문교과 30단위 이상 이수.",
      "종합고 보통과(일반고 교육과정), 마이스터고, 대안교육 특성화고는 지원 불가."
    ],
    "requiredEvidence": [
      "학교생활기록부로 기준학과 또는 동일계열 전문교과 이수 확인."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-나-specialized",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "나",
    "trackName": "특성화고교졸업자",
    "applicantEligibilityKey": "hanyang-seoul-specialized",
    "totalRecruitmentCap": 13,
    "departmentRecruitmentRule": "나군 계열별 총 상한: 자연 7명, 인문 2명, 상경 4명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 7,
      "인문": 2,
      "상경": 4
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-나-information-systems",
      "hanyang-seoul-나-electrical-engineering",
      "hanyang-seoul-나-advanced-materials",
      "hanyang-seoul-나-chemical-engineering",
      "hanyang-seoul-나-biotechnology",
      "hanyang-seoul-나-tourism",
      "hanyang-seoul-나-business",
      "hanyang-seoul-나-finance-business"
    ],
    "eligibilityCriteria": [
      "특성화고에서 입학 후 전 교육과정을 이수하고 지원 모집단위 동일계열 기준학과 졸업(예정).",
      "또는 동일계열 전문교과 30단위 이상 이수.",
      "종합고 보통과(일반고 교육과정), 마이스터고, 대안교육 특성화고는 지원 불가."
    ],
    "requiredEvidence": [
      "학교생활기록부로 기준학과 또는 동일계열 전문교과 이수 확인."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-가-special-education",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "가",
    "trackName": "특수교육대상자",
    "applicantEligibilityKey": "hanyang-seoul-special-education",
    "totalRecruitmentCap": 8,
    "departmentRecruitmentRule": "가군 계열별 총 상한: 자연 5명, 인문 2명, 상경 1명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 5,
      "인문": 2,
      "상경": 1
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-가-architecture-five",
      "hanyang-seoul-가-architecture-engineering",
      "hanyang-seoul-가-civil-environment",
      "hanyang-seoul-가-urban-engineering",
      "hanyang-seoul-가-resource-environment",
      "hanyang-seoul-가-biomedical-engineering",
      "hanyang-seoul-가-organic-nano",
      "hanyang-seoul-가-mechanical",
      "hanyang-seoul-가-nuclear",
      "hanyang-seoul-가-industrial",
      "hanyang-seoul-가-korean-language",
      "hanyang-seoul-가-chinese-language",
      "hanyang-seoul-가-english-language",
      "hanyang-seoul-가-history",
      "hanyang-seoul-가-philosophy",
      "hanyang-seoul-가-political-science",
      "hanyang-seoul-가-sociology",
      "hanyang-seoul-가-physics",
      "hanyang-seoul-가-chemistry",
      "hanyang-seoul-가-economics-finance",
      "hanyang-seoul-가-clothing",
      "hanyang-seoul-가-food-nutrition",
      "hanyang-seoul-가-interior-architecture-design"
    ],
    "eligibilityCriteria": [
      "장애인복지법 제32조에 따라 장애인 등록이 되어 있고 특수교육법령상 선정기준에 해당하는 자.",
      "또는 국가유공자 등 관계 법령에 따른 상이등급자 본인."
    ],
    "requiredEvidence": [
      "장애인증명서.",
      "상이등급이 기재된 국가유공자 확인원 원본."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  },
  {
    "id": "hanyang-seoul-나-special-education",
    "universityId": "hanyang-seoul",
    "universityName": "한양대학교 서울캠퍼스",
    "region": "서울",
    "group": "나",
    "trackName": "특수교육대상자",
    "applicantEligibilityKey": "hanyang-seoul-special-education",
    "totalRecruitmentCap": 5,
    "departmentRecruitmentRule": "나군 계열별 총 상한: 자연 2명, 인문 1명, 상경 2명. 모집단위별 최대가능인원은 공식 요강 표의 별도 상한을 초과할 수 없음.",
    "byMajorGroupCaps": {
      "자연": 2,
      "인문": 1,
      "상경": 2
    },
    "eligibilityMark": "◎",
    "eligibilityMustBeConfirmedPerDepartment": true,
    "eligibleDepartmentIds": [
      "hanyang-seoul-나-information-systems",
      "hanyang-seoul-나-electrical-engineering",
      "hanyang-seoul-나-advanced-materials",
      "hanyang-seoul-나-chemical-engineering",
      "hanyang-seoul-나-biotechnology",
      "hanyang-seoul-나-media-communication",
      "hanyang-seoul-나-tourism",
      "hanyang-seoul-나-mathematics",
      "hanyang-seoul-나-life-science",
      "hanyang-seoul-나-business",
      "hanyang-seoul-나-finance-business"
    ],
    "eligibilityCriteria": [
      "장애인복지법 제32조에 따라 장애인 등록이 되어 있고 특수교육법령상 선정기준에 해당하는 자.",
      "또는 국가유공자 등 관계 법령에 따른 상이등급자 본인."
    ],
    "requiredEvidence": [
      "장애인증명서.",
      "상이등급이 기재된 국가유공자 확인원 원본."
    ],
    "sourceUrl": "https://go.hanyang.ac.kr/file/pdfDown.do?file_no=521&menu=mojib&type=pdf",
    "verifiedAt": "2026-12-01",
    "note": "정원 외 특별전형. 수능 90%+학생부종합평가 10%, 수능최저 없음. 모집단위별 확정 선발 인원이 아니라 계열별 총 상한 및 모집단위별 최대가능인원으로 관리."
  }
];

if (hanyangSpecialTrackPolicies2027.length !== 8 ||
    hanyangSpecialTrackPolicies2027.filter((item) => item.group === "가").reduce((sum, item) => sum + item.totalRecruitmentCap, 0) !== 109 ||
    hanyangSpecialTrackPolicies2027.filter((item) => item.group === "나").reduce((sum, item) => sum + item.totalRecruitmentCap, 0) !== 61) {
  throw new Error("한양대 2027 정시 특별전형 모집 상한 검증 실패");
}
