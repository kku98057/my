"use client";
import { isPages } from "../paths";
import Link from "next/link";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { trace } from "../journey";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "./services";

export default function Form({
  service,
  example,
  draft,
}: {
  draft: string;
  service: string;
  example?: string;
}) {
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState(0);
  const [summary, setSummary] = useState("");
  const [download, setDownload] = useState("");
  const [steps, setSteps] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    trace(["프로젝트 작성", "일정과 예산", "연락처 확인", "문의 완료"][step]);
    if (moved.current) {
      box.current?.querySelector("h2")?.focus({ preventScroll: true });
      box.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [step]);
  function save() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\uFEFF", download], { type: "text/plain;charset=utf-8" }),
    );
    link.download = "Fluxform-문의서.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    moved.current = true;
    if (step < 2) {
      if (step === 0 && String(data.message).trim().length < 5) {
        setError("프로젝트 내용을 다섯 글자 이상 적어주세요.");
        return;
      }
      setSummary(
        [
          data.service,
          data.schedule || "일정 미정",
          data.budget || "예산 미정",
        ].join(" · "),
      );
      setError("");
      setStep(step + 1);
      return;
    }
    if (isPages) {
      const lines = [
        "Fluxform 프로젝트 문의서",
        data.name && "이름 또는 회사명　" + data.name,
        data.email && "회신 이메일　" + data.email,
        "관심 서비스　" + data.service,
        data.example && "참고 프로젝트　" + data.example,
        data.schedule && "희망 일정　" + data.schedule,
        data.budget && "예산 범위　" + data.budget,
        "\n프로젝트 내용\n" + data.message,
      ].filter(Boolean);
      setDownload(lines.join("\n"));
      try {
        setSteps(
          (sessionStorage.getItem("fluxform-steps") || "")
            .split("|")
            .join(" → "),
        );
      } catch {
        /* Session storage is optional. */
      }
      setStep(3);
      return;
    }
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.status === 400)
        setError("이름, 이메일, 문의 내용과 동의 여부를 확인해 주세요.");
      else if (response.status === 429)
        setError("최근 접수한 문의가 많습니다. 잠시 후 다시 시도해 주세요.");
      else if (response.ok) {
        setReference((await response.json()).id);
        setStep(3);
      } else throw new Error();
    } catch {
      setError(
        "문의가 접수되지 않았습니다. 연결 상태를 확인하고 다시 시도해 주세요.",
      );
    } finally {
      setSending(false);
    }
  }

  const titles = [
    "어떤 작업이 필요한가요?",
    "언제, 얼마로 생각하시나요?",
    "어디로 답변드릴까요?",
  ];
  return (
    <div ref={box} className="briefSteps">
      {step === 3 ? (
        <section role="status">
          <Check size={52} />
          <h2 tabIndex={-1}>
            {isPages ? "테스트 문의를 완료했습니다." : "문의가 접수되었습니다."}
          </h2>
          <p>
            {isPages
              ? "실제로 전송된 내용은 없습니다. 작성한 문의서는 이 기기에 저장할 수 있습니다."
              : "접수 번호　" + reference}
          </p>
          {isPages && (
            <>
              <button onClick={save}>
                문의서 저장하기 <Download size={22} />
              </button>
              {steps && (
                <details>
                  <summary>테스트 동선 보기</summary>
                  <small>{steps} → 문의 완료</small>
                </details>
              )}
            </>
          )}
          <Link href="/">
            홈으로 돌아가기 <ArrowUpRight />
          </Link>
        </section>
      ) : null}
      <form
        onSubmit={submit}
        hidden={step === 3}
        autoComplete={isPages ? "off" : "on"}
      >
        <ol className="stepMeter">
          {["프로젝트", "일정과 예산", "연락처"].map((label, i) => (
            <li
              key={label}
              aria-current={step === i ? "step" : undefined}
              className={step >= i ? "reached" : ""}
            >
              0{i + 1}　{label}
            </li>
          ))}
        </ol>
        <h2 tabIndex={-1}>{titles[step]}</h2>
        <div hidden={step !== 0}>
          {example && (
            <label>
              참고 프로젝트
              <input name="example" value={example} readOnly />
            </label>
          )}
          <label>
            관심 서비스
            <select name="service" defaultValue={service}>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            프로젝트 내용
            <textarea
              name="message"
              defaultValue={draft}
              rows={draft ? 6 : 5}
              required
              minLength={5}
              maxLength={3000}
              placeholder="어떤 분들이 이용하나요? 바꾸거나 새로 만들고 싶은 부분을 알려주세요."
            />
          </label>
        </div>
        <div hidden={step !== 1}>
          <p className="stepNote">아직 정해지지 않았다면 비워 두셔도 됩니다.</p>
          <label>
            희망 일정 (선택)
            <input
              name="schedule"
              maxLength={80}
              placeholder="공개 시점 또는 제작 기간"
            />
          </label>
          <label>
            예산 범위 (선택)
            <input
              name="budget"
              maxLength={80}
              placeholder="금액 또는 협의 필요"
            />
          </label>
        </div>
        <fieldset hidden={step !== 2} disabled={step !== 2}>
          <p className="stepNote">{summary}</p>
          <label>
            이름 또는 회사명{isPages && " (선택)"}
            <input
              name="name"
              required={!isPages}
              autoComplete={isPages ? "off" : "name"}
              maxLength={80}
              placeholder="홍길동"
            />
          </label>
          <label>
            회신 이메일{isPages && " (선택)"}
            <input
              name="email"
              type="email"
              required={!isPages}
              autoComplete={isPages ? "off" : "email"}
              maxLength={254}
              placeholder="name@example.com"
            />
          </label>
          {isPages ? (
            <small>
              테스트용입니다. 실제 개인정보를 입력하지 마세요. 비워 두고
              완료해도 되며 서버에 전송되지 않습니다.
            </small>
          ) : (
            <>
              <label className="agree">
                <input type="checkbox" name="consent" required />
                개인정보 수집 및 이용에 동의합니다 (필수)
              </label>
              <small>
                플럭스폼은 문의 검토와 답변을 위해 이름 또는 회사명, 이메일,
                서비스, 참고 프로젝트, 입력한 일정·예산 및 문의 내용을
                수집합니다. 접수 후 90일이 지난 내역은 다음 접수 또는 운영자
                조회 시 삭제됩니다. 동의를 거부하면 접수할 수 없습니다.
              </small>
            </>
          )}
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <div className="stepActions">
          {step > 0 && (
            <button
              type="button"
              disabled={sending}
              className="previous"
              onClick={() => {
                setError("");
                setStep(step - 1);
              }}
            >
              이전
            </button>
          )}
          <button type="submit" disabled={sending}>
            {step < 2
              ? "다음"
              : isPages
                ? "테스트 문의 완료하기"
                : sending
                  ? "접수 중…"
                  : "문의 보내기"}
            <ArrowUpRight size={22} />
          </button>
        </div>
      </form>
    </div>
  );
}
