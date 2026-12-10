"use client";

import { useCallback, useEffect, useState } from "react";

type AuditItem = { id: string; university: string; region: string; department: string; group: string; sourceUrl?: string; verifiedAt?: string };
type AuditData = {
  generatedAt: string;
  scope: string;
  totals: { admissions: number; universities: number; byRegion: Record<string, number>; byGroup: Record<string, number>; recruitmentTotal: number; recruitmentTotalsByGroup: Record<string, number>; recruitmentTotalsByRegion: Record<string, number>; recruitmentByEvaluation: { practical: number; interview: number; studentRecord: number; additionalEligibility: number } };
  universityCoverage: Array<{ universityId: string; universityName: string; region: string; admissions: number; departments: number; withRecruitmentCount: number; missingRecruitmentCount: number; sourceCoverage: { missing: number; generic: number; externalDomain: number }; formulaCoverage: { missingEnglishTable: number; pendingEnglishTable: number; missingHistoryTable: number; missingInquiryConversion: number; pendingInquiryConversion: number; pendingMaximumScores: number; untrackedSchoolViolence: number; missingBenchmark: number }; recruitmentTotal: number; recruitmentByGroup: Record<string, number>; recruitmentByEvaluation: { practical: number; interview: number; studentRecord: number; additionalEligibility: number }; calculationVerified: number; benchmarkComparable: number }>;
  specialTrackPolicies: Array<{ id: string; trackName: string; totalRecruitmentCap: number; departmentRecruitmentRule: string; eligibleDepartmentNames: string[]; eligibilityCriteria?: string[]; requiredEvidence?: string[]; note: string }>;
  genericSourceUniversitySummary: Array<{ universityId: string; universityName: string; region: string; count: number; sourceUrl: string; departments: string[] }>;
  quality: { calculationVerified: number; calculationUnverified: number; benchmarkComparable: number; withRecruitmentCount: number; withSource: number; requiresPracticalEvaluation: number; requiresInterviewEvaluation: number; requiresStudentRecordEvaluation: number; requiresSchoolViolenceInput: number; requiresAdditionalEligibilityInput: number };
  issueCounts: Record<string, number>;
  issues: Record<string, AuditItem[] | { id: string; count: number; region: string }[] | { id: string; count: number; region: string; universityName: string; trackName: string; invalidEligibleDepartmentIds: string[] }[]>;
};

const LABELS: Record<string, string> = {
  calculationUnverified: "환산식 검증 미완료",
  missingSource: "공식 출처 누락",
  missingRecruitmentCount: "모집인원 누락",
  zeroRecruitmentCount: "모집인원 0명 · 조건부/미모집",
  invalidRecruitmentCount: "모집인원 값 오류",
  invalidWeights: "영역별 반영비율 오류",
  invalidWeightTotals: "반영비율 합계 100% 불일치",
  invalidMultipliers: "환산 배율 오류",
  invalidConversionTables: "환산표 값 오류",
  invalidSourceMetadata: "출처 URL·검증일 오류",
  genericSourceUrl: "입학처 메인 주소만 등록됨 · 모집요강 직접 연결 필요",
  nonUniversitySourceDomain: "대학 입학처 외부 도메인 출처 · 공식 원문 재확인",
  invalidBenchmarkMetadata: "전년도 기준점 출처·만점 오류",
  missingEnglishGradeTable: "영어 등급 환산표 미확보",
  pendingEnglishGradeTable: "영어 등급 환산표 발표 대기",
  missingKoreanHistoryTable: "한국사 환산표 미확보",
  missingInquiryConversionTable: "탐구 변환표 미확보",
  pendingInquiryConversionTable: "탐구 변환표 발표 대기",
  missingSubjectMaximumScores: "영역별 최고점 미확보",
  pendingSubjectMaximumScores: "2027 수능 영역별 최고점 발표 대기",
  missingComparableBenchmark: "비교 가능한 전년도 기준점 누락",
  requiresStudentRecordEvaluation: "학생부 별도 산출 점수 입력 필요",
  untrackedSchoolViolencePolicy: "학교폭력 반영 규칙 검토 상태 미기록",
  missingMethodNotes: "전형 설명 누락",
  duplicateIds: "중복 데이터 ID",
  integrityErrors: "데이터 무결성 오류",
  placeholderDepartments: "임시 대표학과 데이터",
};

export default function RegularAuditPage() {
  const [data, setData] = useState<AuditData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [universityQuery, setUniversityQuery] = useState("");
  const [universityRegion, setUniversityRegion] = useState("서울");
  const visibleIssueItems = (key: string) => {
    const items = data?.issues[key] ?? [];
    if (universityRegion === "전체") return items;
    return items.filter((item) => "region" in item && (item as AuditItem).region === universityRegion);
  };
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/regular-audit", { cache: "no-store" });
      if (!response.ok) throw new Error("감사 데이터를 불러오지 못했습니다.");
      setData(await response.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return <div className="app">
    <header className="topbar">
      <div><div className="eyebrow">2027 ADMISSION · DATA QUALITY</div><strong>정시 데이터 검증</strong></div>
      <a className="secondary" href="/">정시 분석으로 돌아가기</a>
    </header>
    <main>
      <section className="heroCopy" style={{ marginBottom: 20 }}>
        <div className="eyebrow">DATA AUDIT</div>
        <h1 style={{ fontSize: 38 }}>정시 데이터의<br /><span>검증 상태</span>를 확인합니다.</h1>
        <p>선택한 지역의 2027 정시 모집단위별 환산식, 모집인원, 기준점, 공식 출처를 점검합니다. 누락은 곧 오류를 뜻하지 않으며, 공식 자료와 대조해 확인이 더 필요한 항목입니다.</p>
      </section>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div className="muted">{data ? `마지막 갱신: ${new Date(data.generatedAt).toLocaleString("ko-KR")}` : "감사 데이터 확인 중"}</div>
        <button className="primary" onClick={() => void load()} disabled={loading}>{loading ? "확인 중…" : "새로고침"}</button>
      </div>
      {error && <div className="alert">{error}</div>}
      {loading && !data && <div className="panel balance">데이터를 불러오고 있습니다.</div>}
      {data && <>
        <div className="grid">
          <article className="panel stat"><div className="muted">전체 모집단위</div><strong>{data.totals.admissions}</strong></article>
          <article className="panel stat"><div className="muted">대학 수</div><strong>{data.totals.universities}</strong></article>
          <article className="panel stat"><div className="muted">확인된 총 모집인원</div><strong>{data.totals.recruitmentTotal.toLocaleString("ko-KR")}</strong></article>
          <article className="panel stat"><div className="muted">환산식 검증 완료</div><strong>{data.quality.calculationVerified}<small style={{fontSize:13,color:"var(--muted)"}}> / {data.totals.admissions}</small></strong></article>
        </div>
        {data.specialTrackPolicies?.length ? <section className="section">
          <div className="sectionHead"><div><h2>고려대 특별전형 지원자격</h2><div className="muted">2027 정시 서울캠퍼스 · 학과별 지원 가능 표시와 지원자 개인 자격을 분리해 표시합니다.</div></div></div>
          <div className="grid">
            {data.specialTrackPolicies.map((policy) => <article className="panel" key={policy.id} style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
                <strong>{policy.trackName}</strong><strong>{policy.totalRecruitmentCap.toLocaleString("ko-KR")}명 이내</strong>
              </div>
              <p className="muted">{policy.departmentRecruitmentRule}</p>
              <div style={{ fontWeight: 700, marginTop: 12 }}>지원 가능 모집단위 ({policy.eligibleDepartmentNames.length})</div>
              <p className="balanceText">{policy.eligibleDepartmentNames.join(" · ") || "목록 확인 필요"}</p>
              <div style={{ fontWeight: 700, marginTop: 12 }}>지원자격</div>
              <ul>{(policy.eligibilityCriteria ?? []).map((item, index) => <li key={index}>{item}</li>)}</ul>
              <div style={{ fontWeight: 700, marginTop: 12 }}>주요 증빙서류</div>
              <ul>{(policy.requiredEvidence ?? []).map((item, index) => <li key={index}>{item}</li>)}</ul>
              <p className="muted">{policy.note}</p>
            </article>)}
          </div>
        </section> : null}
        <section className="section">
          <div className="sectionHead"><div><h2>지역·모집군 분포</h2><div className="muted">대상: {data.scope}</div></div></div>
          <div className="grid">
            {Object.entries(data.totals.byRegion).map(([name, count]) => <article className="panel stat" key={name}><div className="muted">{name} 모집단위</div><strong>{count}</strong><div className="muted">모집인원 {data.totals.recruitmentTotalsByRegion[name]?.toLocaleString("ko-KR") ?? 0}명</div></article>)}
            {Object.entries(data.totals.byGroup).map(([name, count]) => <article className="panel stat" key={name}><div className="muted">{name}군 모집단위</div><strong>{count}</strong><div className="muted">모집인원 {data.totals.recruitmentTotalsByGroup[name]?.toLocaleString("ko-KR") ?? 0}명</div></article>)}
          </div>
        </section>
        <section className="section">
          <div className="sectionHead"><div><h2>대학별 데이터 확보 현황</h2><div className="muted">대학별 모집단위 수, 모집인원 확보, 환산식 검증, 비교 가능한 전년도 기준점</div></div></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
            <input aria-label="대학명 검색" placeholder="대학명 검색" value={universityQuery} onChange={(event) => setUniversityQuery(event.target.value)} style={{ flex: "1 1 220px", minWidth: 0 }} />
            <select aria-label="지역 필터" value={universityRegion} onChange={(event) => setUniversityRegion(event.target.value)}>
              <option value="전체">전체 지역</option><option value="서울">서울</option><option value="경기">경기</option><option value="인천">인천</option>
            </select>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {data.universityCoverage.filter((school) => (universityRegion === "전체" || school.region === universityRegion) && school.universityName.toLocaleLowerCase("ko-KR").includes(universityQuery.trim().toLocaleLowerCase("ko-KR"))).map((school) => <article className="panel" key={school.universityId} style={{ padding: "14px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}><strong>{school.universityName}</strong><span className="muted">{school.region} · {school.admissions}개 모집단위 / {school.departments}개 학과명</span></div>
              <div className="muted" style={{ marginTop: 7 }}>모집인원 {school.withRecruitmentCount}/{school.admissions} · 총 {school.recruitmentTotal.toLocaleString("ko-KR")}명 · 가군 {school.recruitmentByGroup["가"]?.toLocaleString("ko-KR") ?? 0}명 / 나군 {school.recruitmentByGroup["나"]?.toLocaleString("ko-KR") ?? 0}명 / 다군 {school.recruitmentByGroup["다"]?.toLocaleString("ko-KR") ?? 0}명</div>
              <div className="muted" style={{ marginTop: 5 }}>실기 {school.recruitmentByEvaluation.practical.toLocaleString("ko-KR")}명 · 면접 {school.recruitmentByEvaluation.interview.toLocaleString("ko-KR")}명 · 학생부 별도 산출 {school.recruitmentByEvaluation.studentRecord.toLocaleString("ko-KR")}명 · 별도 자격 확인 {school.recruitmentByEvaluation.additionalEligibility.toLocaleString("ko-KR")}명</div>
              <div className="muted" style={{ marginTop: 5 }}>환산식 검증 {school.calculationVerified}/{school.admissions} · 비교 기준점 {school.benchmarkComparable}/{school.admissions}</div>
              <div className="muted" style={{ marginTop: 5 }}>모집인원 미확인 {school.missingRecruitmentCount}개 · 공식 출처 누락 {school.sourceCoverage.missing}개 · 입학처 메인 주소 {school.sourceCoverage.generic}개 · 외부 도메인 {school.sourceCoverage.externalDomain}개</div>
              <div className="muted" style={{ marginTop: 5 }}>환산 보완: 영어표 미등록 {school.formulaCoverage.missingEnglishTable} · 영어표 확인 대기 {school.formulaCoverage.pendingEnglishTable} · 한국사표 미등록 {school.formulaCoverage.missingHistoryTable} · 탐구표 미등록 {school.formulaCoverage.missingInquiryConversion} · 탐구표 확인 대기 {school.formulaCoverage.pendingInquiryConversion} · 최고점 확인 대기 {school.formulaCoverage.pendingMaximumScores}</div>
              <div className="muted" style={{ marginTop: 5 }}>학교폭력 규칙 미검토 {school.formulaCoverage.untrackedSchoolViolence}개 · 비교 가능한 70% 기준점 미확보 {school.formulaCoverage.missingBenchmark}개</div>
            </article>)}
          </div>
        </section>
        <section className="section">
          <div className="sectionHead"><div><h2>출처 정비 우선순위</h2><div className="muted">선택한 지역에서 입학처 메인 주소만 연결된 모집단위를 대학별로 묶었습니다. 같은 대학은 원문 주소 하나를 확인한 뒤 해당 모집단위 전체에 반영할 수 있습니다.</div></div></div>
          <div className="grid">
            <article className="panel stat"><div className="muted">정비 대상 모집단위</div><strong>{visibleIssueItems("genericSourceUrl").length}</strong></article>
            <article className="panel stat"><div className="muted">정비 대상 대학</div><strong>{data.genericSourceUniversitySummary.filter((school) => universityRegion === "전체" || school.region === universityRegion).length}</strong></article>
          </div>
          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
            {data.genericSourceUniversitySummary.filter((school) => universityRegion === "전체" || school.region === universityRegion).map((school) => <article className="panel" key={school.universityId} style={{ padding: "14px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                <strong>{school.universityName}</strong><span className="muted">{school.region} · {school.count}개 모집단위</span>
              </div>
              <div className="muted" style={{ marginTop: 7 }}>{school.departments.join(" · ")}</div>
              <a href={school.sourceUrl} target="_blank" rel="noreferrer">현재 등록된 입학처 주소 열기</a>
            </article>)}
          </div>
        </section>
        <section className="section">
          <div className="sectionHead"><div><h2>데이터 품질 요약</h2><div className="muted">검증 완료 여부와 데이터 확보 현황</div></div></div>
          <div className="grid">
            <article className="panel stat"><div className="muted">환산식 미검증</div><strong>{data.quality.calculationUnverified}</strong></article>
            <article className="panel stat"><div className="muted">비교 가능한 기준점</div><strong>{data.quality.benchmarkComparable}</strong></article>
            <article className="panel stat"><div className="muted">모집인원 확보</div><strong>{data.quality.withRecruitmentCount}</strong></article>
            <article className="panel stat"><div className="muted">공식 출처 확보</div><strong>{data.quality.withSource}</strong></article>
            <article className="panel stat"><div className="muted">실기점수 입력 필요 모집단위</div><strong>{data.quality.requiresPracticalEvaluation}</strong></article>
            <article className="panel stat"><div className="muted">면접점수 입력 필요 모집단위</div><strong>{data.quality.requiresInterviewEvaluation}</strong></article>
            <article className="panel stat"><div className="muted">학생부 별도 산출 필요 모집단위</div><strong>{data.quality.requiresStudentRecordEvaluation}</strong></article>
            <article className="panel stat"><div className="muted">학교폭력 조치 확인 필요</div><strong>{data.quality.requiresSchoolViolenceInput}</strong></article>
            <article className="panel stat"><div className="muted">별도 자격·신체검사 확인 필요</div><strong>{data.quality.requiresAdditionalEligibilityInput}</strong></article>
          </div>
        </section>
        <section className="section">
          <div className="sectionHead"><div><h2>공식 발표 대기</h2><div className="muted">대학별 변환표와 2027 수능 성적 발표 후 확정되는 영역별 최고점입니다. 현재 누락 오류로 집계하지 않습니다.</div></div></div>
          <div style={{ display: "grid", gap: 10 }}>
            {["pendingEnglishGradeTable", "pendingInquiryConversionTable", "pendingSubjectMaximumScores"].map((key) => {
              const items = visibleIssueItems(key);
              const count = items.length;
              const label = LABELS[key];
              return <details className="panel" key={key} style={{ padding: "16px 20px" }}>
                <summary style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", gap: 12, fontWeight: 800 }}>
                  <span>{label}</span><span>{count}건</span>
                </summary>
                {count === 0 ? <p className="muted">대기 항목 없음</p> : <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
                  {items.map((item, index) => {
                    const entry = item as AuditItem;
                    return <div key={entry.id ?? index} className="balanceText" style={{ borderTop: "1px solid var(--line)", paddingTop: 8 }}>
                      <strong>{entry.university}</strong> · {entry.region} · {entry.group}군<br />{entry.department}
                    </div>;
                  })}
                </div>}
              </details>;
            })}
          </div>
        </section>
        <section className="section">
          <div className="sectionHead"><div><h2>실제 보강이 필요한 항목</h2><div className="muted">선택한 지역 기준이며 공식 발표 대기 항목은 제외했습니다. 항목을 펼치면 해당 모집단위를 확인할 수 있습니다.</div></div></div>
          <div style={{ display: "grid", gap: 10 }}>
            {Object.entries(LABELS).filter(([key]) => !key.startsWith("pending")).map(([key, label]) => {
              const items = visibleIssueItems(key);
              const count = items.length;
              return <details className="panel" key={key} style={{ padding: "16px 20px" }}>
                <summary style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", gap: 12, fontWeight: 800 }}>
                  <span>{label}</span><span>{count}건</span>
                </summary>
                {count === 0 ? <p className="muted">누락 없음</p> : <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
                  {items.map((item, index) => {
                    const entry = item as AuditItem | { id: string; count: number; region: string } | { id: string; count: number; region: string; universityName: string; trackName: string; invalidEligibleDepartmentIds: string[] };
                    return <div key={entry.id ?? index} className="balanceText" style={{ borderTop: "1px solid var(--line)", paddingTop: 8 }}>
                      {"university" in entry ? <><strong>{entry.university}</strong> · {entry.region} · {entry.group}군<br />{entry.department}{entry.verifiedAt ? <><br /><span className="muted">마지막 확인일 {entry.verifiedAt}</span></> : null}{entry.sourceUrl ? <><br /><a href={entry.sourceUrl} target="_blank" rel="noreferrer">등록된 출처 열기</a></> : null}</> : "invalidEligibleDepartmentIds" in entry ? <><strong>{entry.universityName}</strong> · {entry.region}<br />{entry.trackName} · 잘못된 모집단위 ID: {entry.invalidEligibleDepartmentIds.join(" · ")}</> : <>{entry.id} · {entry.count}회 · {entry.region}</>}
                    </div>;
                  })}
                </div>}
              </details>;
            })}
          </div>
        </section>
        <div className="alert">주의: 데이터 누락 건수는 곧바로 잘못된 계산을 의미하지 않습니다. 공식 모집요강의 세부 산식·변환표·당해 연도 최고점과 대조한 뒤 검증 완료 처리해야 합니다.</div>
      </>}
      <div className="footer">정시합격 · 데이터 검증 도구</div>
    </main>
  </div>;
}
