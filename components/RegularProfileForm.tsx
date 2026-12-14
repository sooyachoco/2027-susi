import type { RegularStudentProfile } from "@/lib/regular/types";

type Props = { profile: RegularStudentProfile; onChange: (patch: Partial<RegularStudentProfile>) => void };
type MajorGroup = { label: string; options: string[] };
const INQUIRY_SUBJECTS = ["생활과 윤리","윤리와 사상","한국지리","세계지리","동아시아사","세계사","경제","정치와 법","사회·문화","물리학Ⅰ","화학Ⅰ","생명과학Ⅰ","지구과학Ⅰ","물리학Ⅱ","화학Ⅱ","생명과학Ⅱ","지구과학Ⅱ","성공적인 직업생활","농업 기초 기술","공업 일반","상업 경제","수산·해운 산업 기초","인간 발달"] as const;

const MAJOR_GROUPS: MajorGroup[] = [
  { label: "인문·어문", options: ["국어국문", "영어영문", "중어중문", "일어일문", "불어·독어", "사학", "철학", "문헌정보", "인문·문화", "기타 인문·어문"] },
  { label: "사회·정책", options: ["사회학", "정치외교", "사회복지", "심리", "미디어·언론", "국제관계", "공공정책", "경찰·공공인재", "기타 사회·정책"] },
  { label: "경영·경제", options: ["경영", "경제", "회계·세무", "금융", "마케팅", "무역·통상", "관광·호텔경영", "경영정보", "기타 경영·경제"] },
  { label: "법·행정", options: ["법학", "법무", "행정", "정책", "경찰행정", "기타 법·행정"] },
  { label: "교육", options: ["교육학", "유아교육", "초등교육", "특수교육", "국어교육", "영어교육", "수학교육", "컴퓨터교육", "미술교육", "음악교육", "체육교육", "사회교육", "윤리교육", "한문교육", "기타 교육"] },
  { label: "자연과학", options: ["수학", "통계", "물리", "화학", "생명과학", "지구과학", "천문", "기타 자연과학"] },
  { label: "컴퓨터·소프트웨어", options: ["컴퓨터공학", "소프트웨어", "인공지능", "데이터사이언스", "정보보호", "정보통신", "빅데이터", "기타 컴퓨터·소프트웨어"] },
  { label: "전기·전자", options: ["전기공학", "전자공학", "반도체", "전기전자", "통신", "제어·계측", "기타 전기·전자"] },
  { label: "기계·로봇", options: ["기계공학", "자동차", "로봇", "메카트로닉스", "스마트모빌리티", "항공우주", "기타 기계·로봇"] },
  { label: "화학·신소재", options: ["화학공학", "신소재", "재료공학", "고분자", "에너지공학", "기타 화학·신소재"] },
  { label: "생명·바이오", options: ["생명공학", "바이오", "식품공학", "유전공학", "환경생명", "기타 생명·바이오"] },
  { label: "건축·도시·환경", options: ["건축학", "건축공학", "토목", "도시공학", "환경공학", "조경", "건설·인프라"] },
  { label: "의료·보건", options: ["간호", "의예", "치의예", "약학", "한의예", "보건", "물리치료", "작업치료", "임상병리", "치위생", "방사선", "응급구조"] },
  { label: "예체능", options: ["미술", "디자인", "음악", "체육", "연극·영화", "무용", "애니메이션", "콘텐츠", "사진"] },
];

const numberField = (id: string, label: string, value: number | null, onChange: (value: number | null) => void, min: number, max: number, placeholder: string) => (
  <div className="field"><label htmlFor={id}>{label}</label><input id={id} type="number" min={min} max={max} step="1" placeholder={placeholder} value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} /></div>
);

export function RegularProfileForm({ profile, onChange }: Props) {
  return <div className="panel form">
    <div className="field"><label htmlFor="regular-major">희망 전공</label><select id="regular-major" value={profile.desiredMajor} onChange={(e) => onChange({ desiredMajor: e.target.value })}>
      <option value="">희망 전공을 선택하세요</option>
      {MAJOR_GROUPS.map((group) => <optgroup key={group.label} label={group.label}>{group.options.map((major) => <option key={major} value={major}>{major}</option>)}</optgroup>)}
    </select></div>
    <div className="field"><label htmlFor="korean-choice">국어 선택과목</label><select id="korean-choice" value={profile.koreanChoice} onChange={(e) => onChange({ koreanChoice: e.target.value as RegularStudentProfile["koreanChoice"] })}><option value="미선택">선택하세요</option><option value="화법과 작문">화법과 작문</option><option value="언어와 매체">언어와 매체</option></select></div>
    {numberField("kor-standard", "국어 표준점수", profile.koreanStandard, (v) => onChange({ koreanStandard: v }), 0, 200, "예: 135")}
    {numberField("kor-percentile", "국어 백분위", profile.koreanPercentile, (v) => onChange({ koreanPercentile: v }), 0, 100, "예: 96")}
    {numberField("kor-grade", "국어 등급 (등급 반영 대학만)", profile.koreanGrade ?? null, (v) => onChange({ koreanGrade: v }), 1, 9, "1~9등급")}
    {numberField("math-standard", "수학 표준점수", profile.mathStandard, (v) => onChange({ mathStandard: v }), 0, 200, "예: 140")}
    {numberField("math-percentile", "수학 백분위", profile.mathPercentile, (v) => onChange({ mathPercentile: v }), 0, 100, "예: 98")}
    {numberField("math-grade", "수학 등급 (등급 반영 대학만)", profile.mathGrade ?? null, (v) => onChange({ mathGrade: v }), 1, 9, "1~9등급")}
    <div className="field"><label htmlFor="inq1-subject">탐구 1 과목명</label><select id="inq1-subject" value={profile.inquiry1Subject ?? ""} onChange={(e) => onChange({ inquiry1Subject: (e.target.value || null) as RegularStudentProfile["inquiry1Subject"] })}><option value="">선택하세요</option>{INQUIRY_SUBJECTS.map((subject) => <option key={subject} value={subject}>{subject}</option>)}</select></div>
    {numberField("inq1-standard", "탐구 1 표준점수", profile.inquiry1Standard, (v) => onChange({ inquiry1Standard: v }), 0, 100, "예: 65")}
    <div className="field"><label htmlFor="inq2-subject">탐구 2 과목명</label><select id="inq2-subject" value={profile.inquiry2Subject ?? ""} onChange={(e) => onChange({ inquiry2Subject: (e.target.value || null) as RegularStudentProfile["inquiry2Subject"] })}><option value="">선택하세요</option>{INQUIRY_SUBJECTS.map((subject) => <option key={subject} value={subject}>{subject}</option>)}</select></div>
    {numberField("inq2-standard", "탐구 2 표준점수", profile.inquiry2Standard, (v) => onChange({ inquiry2Standard: v }), 0, 100, "예: 64")}
    {numberField("inq1", "탐구 1 백분위", profile.inquiry1Percentile, (v) => onChange({ inquiry1Percentile: v }), 0, 100, "예: 95")}
    {numberField("inq1-grade", "탐구 1 등급 (등급 반영 대학만)", profile.inquiry1Grade ?? null, (v) => onChange({ inquiry1Grade: v }), 1, 9, "1~9등급")}
    {numberField("inq2", "탐구 2 백분위", profile.inquiry2Percentile, (v) => onChange({ inquiry2Percentile: v }), 0, 100, "예: 93")}
    {numberField("inq2-grade", "탐구 2 등급 (등급 반영 대학만)", profile.inquiry2Grade ?? null, (v) => onChange({ inquiry2Grade: v }), 1, 9, "1~9등급")}
    <div className="field"><label htmlFor="english-grade">영어 등급</label><select id="english-grade" value={profile.englishGrade ?? ""} onChange={(e) => onChange({ englishGrade: e.target.value ? Number(e.target.value) : null })}><option value="">선택하세요</option>{Array.from({ length: 9 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}등급</option>)}</select></div>
    <div className="field"><label htmlFor="history-grade">한국사 등급</label><select id="history-grade" value={profile.koreanHistoryGrade ?? ""} onChange={(e) => onChange({ koreanHistoryGrade: e.target.value ? Number(e.target.value) : null })}><option value="">선택하세요</option>{Array.from({ length: 9 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}등급</option>)}</select></div>
    <div className="field"><label htmlFor="math-choice">수학 선택과목</label><select id="math-choice" value={profile.mathChoice} onChange={(e) => onChange({ mathChoice: e.target.value as RegularStudentProfile["mathChoice"] })}><option value="미선택">선택하세요</option><option value="확통">확률과 통계</option><option value="미적분">미적분</option><option value="기하">기하</option></select></div>
    <div className="field"><label htmlFor="inquiry-type">탐구 선택</label><select id="inquiry-type" value={profile.inquiryType} onChange={(e) => onChange({ inquiryType: e.target.value as RegularStudentProfile["inquiryType"] })}><option value="미선택">선택하세요</option><option value="사탐">사회탐구</option><option value="과탐">과학탐구</option><option value="혼합">혼합 (과목별 선택)</option></select></div>
    {profile.inquiryType === "혼합" && <>
      <div className="field"><label htmlFor="inquiry1-type">탐구 1 과목 유형</label><select id="inquiry1-type" value={profile.inquiry1Type} onChange={(e) => onChange({ inquiry1Type: e.target.value as RegularStudentProfile["inquiry1Type"] })}><option value="미선택">선택하세요</option><option value="사탐">사회탐구</option><option value="과탐">과학탐구</option><option value="직탐">직업탐구</option></select></div>
      <div className="field"><label htmlFor="inquiry2-type">탐구 2 과목 유형</label><select id="inquiry2-type" value={profile.inquiry2Type} onChange={(e) => onChange({ inquiry2Type: e.target.value as RegularStudentProfile["inquiry2Type"] })}><option value="미선택">선택하세요</option><option value="사탐">사회탐구</option><option value="과탐">과학탐구</option><option value="직탐">직업탐구</option></select></div>
    </>}
    {(profile.inquiryType === "과탐" || profile.inquiry1Type === "과탐" || profile.inquiry2Type === "과탐") && <>
      <div className="field"><label htmlFor="inquiry1-science-level">탐구 1 과학 선택</label><select id="inquiry1-science-level" value={profile.inquiry1ScienceLevel} onChange={(e) => onChange({ inquiry1ScienceLevel: e.target.value as RegularStudentProfile["inquiry1ScienceLevel"] })}><option value="미선택">선택하세요</option><option value="I">과탐Ⅰ</option><option value="II">과탐Ⅱ</option></select></div>
      <div className="field"><label htmlFor="inquiry2-science-level">탐구 2 과학 선택</label><select id="inquiry2-science-level" value={profile.inquiry2ScienceLevel} onChange={(e) => onChange({ inquiry2ScienceLevel: e.target.value as RegularStudentProfile["inquiry2ScienceLevel"] })}><option value="미선택">선택하세요</option><option value="I">과탐Ⅰ</option><option value="II">과탐Ⅱ</option></select></div>
    </>}
    {numberField("absence-days", "미인정 결석 일수 (해당 대학만)", profile.unexcusedAbsenceDays, (v) => onChange({ unexcusedAbsenceDays: v }), 0, 365, "선택 입력")}
    <div className="field"><label htmlFor="student-record-average-grade">학생부 교과평균등급 (고려대 교과우수전형)</label><input id="student-record-average-grade" type="number" min="1" max="9" step="0.01" placeholder="예: 2.35" value={profile.studentRecordAverageGrade ?? ""} onChange={(e) => onChange({ studentRecordAverageGrade: e.target.value === "" ? null : Number(e.target.value) })} /><small>6개 학기 전 교과의 이수단위 가중평균을 입력해. 12명 이하 소인수 과목 조정등급을 먼저 반영해야 해.</small></div>
    <div className="field"><label htmlFor="school-violence-status">학교폭력 조치사항</label><select id="school-violence-status" value={profile.schoolViolenceStatus ?? "미확인"} onChange={(e) => { const status = e.target.value as RegularStudentProfile["schoolViolenceStatus"]; onChange({ schoolViolenceStatus: status, ...(status === "조치 있음" ? {} : { schoolViolenceActionLevels: [] }) }); }}><option value="미확인">확인 전</option><option value="해당 없음">해당 없음</option><option value="조치 있음">조치 있음</option></select></div>
    {profile.schoolViolenceStatus === "조치 있음" && <div className="field"><label>학교폭력 조치 호수 (해당 항목 모두 선택)</label><div className="choice-grid">{Array.from({ length: 9 }, (_, index) => index + 1).map((level) => <label key={level}><input type="checkbox" checked={(profile.schoolViolenceActionLevels ?? []).includes(level)} onChange={(e) => { const current = profile.schoolViolenceActionLevels ?? []; const next = e.target.checked ? [...new Set([...current, level])] : current.filter((item) => item !== level); onChange({ schoolViolenceActionLevels: next }); }} /> {level}호</label>)}</div><small>대학별로 조치 호수마다 감점이 다를 수 있어. 여러 조치는 각각 입력해.</small></div>}
    <div className="field"><label htmlFor="eligibility-status">별도 지원자격 (해당 전형만)</label><select id="eligibility-status" value={profile.additionalEligibilityStatus ?? "미확인"} onChange={(e) => onChange({ additionalEligibilityStatus: e.target.value as RegularStudentProfile["additionalEligibilityStatus"] })}><option value="미확인">확인 전</option><option value="충족">충족 확인</option><option value="미충족">미충족</option></select></div>
    <div className="field" style={{ gridColumn: "1 / -1" }}><strong>대학별 특별전형 자격 확인 (선택 입력)</strong><small>일반전형 점수 판정과 별도야. 본인 확인용이며 대학의 최종 자격심사를 대신하지 않아.</small></div>
    {([
      ["korea-seoul-ga-rural", "농어촌전형"],
      ["korea-seoul-ga-social", "사회배려전형"],
      ["korea-seoul-ga-special-education", "특수교육전형"],
      ["korea-seoul-ga-specialized-high-school", "특성화고전형"],
      ["hanyang-seoul-rural", "한양대 농어촌학생전형"],
      ["hanyang-seoul-balanced", "한양대 기회균형선발"],
      ["hanyang-seoul-specialized", "한양대 특성화고교졸업자전형"],
      ["hanyang-seoul-special-education", "한양대 특수교육대상자전형"],
      ["khu-rural", "경희대 농어촌학생전형"],
      ["khu-beneficiary", "경희대 기초생활수급자·차상위·한부모가족전형"],
      ["khu-specialized", "경희대 특성화고교졸업자전형"],
    ] as const).map(([id, label]) => <div className="field" key={id}>
      <label htmlFor={id}>{label} 자격 확인</label>
      <select id={id} value={profile.koreaSpecialTrackEligibility?.[id] ?? "미확인"} onChange={(e) => onChange({ koreaSpecialTrackEligibility: { ...profile.koreaSpecialTrackEligibility, [id]: e.target.value as "미확인" | "충족" | "미충족" } })}>
        <option value="미확인">확인 전</option><option value="충족">자격 충족 확인</option><option value="미충족">자격 미충족</option>
      </select>
    </div>)}
  </div>;
}