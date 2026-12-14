"use client";
import { isPages } from "../paths";
import Link from "next/link";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { useState, type FormEvent } from "react";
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
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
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
      const link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob(["\uFEFF", lines.join("\n")], {
          type: "text/plain;charset=utf-8",
        }),
      );
      link.download = "Fluxform-문의서.txt";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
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
      else if (response.ok) setReference((await response.json()).id);
      else throw new Error();
    } catch {
      setError(
        "문의가 접수되지 않았습니다. 연결 상태를 확인하고 다시 시도해 주세요.",
      );
    } finally {
      setSending(false);
    }
  }
  if (reference)
    return (
      <section role="status">
        <Check size={52} />
        <h2>문의가 접수되었습니다.</h2>
        <p>접수 번호　{reference}</p>
        <Link href="/work">
          프로젝트 둘러보기 <ArrowUpRight />
        </Link>
      </section>
    );
  return (
    <form onSubmit={submit}>
      {example && (
        <label>
          참고 프로젝트
          <input name="example" value={example} readOnly />
        </label>
      )}
      <label>
        이름 또는 회사명{isPages && " (선택)"}
        <input
          name="name"
          required={!isPages}
          autoComplete="name"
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
          autoComplete="email"
          maxLength={254}
          placeholder="name@company.com"
        />
      </label>
      <label>
        관심 서비스
        <select name="service" defaultValue={service}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <div className="constraints">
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
      <label>
        프로젝트 내용
        <textarea
          name="message"
          defaultValue={draft}
          rows={draft ? 9 : 5}
          required
          minLength={5}
          maxLength={3000}
          placeholder="어떤 분들이 이용하나요? 바꾸거나 새로 만들고 싶은 부분을 알려주세요."
        />
      </label>
      {isPages ? (
        <>
          <small>
            입력한 내용은 이 기기에 텍스트 파일로 저장되며 서버에 전송되지
            않습니다.
          </small>
          <button>
            문의서 저장하기 <Download size={22} />
          </button>
        </>
      ) : (
        <>
          <label className="agree">
            <input type="checkbox" name="consent" required />
            개인정보 수집 및 이용에 동의합니다 (필수)
          </label>
          <small>
            플럭스폼은 문의 검토와 답변을 위해 이름 또는 회사명, 이메일, 서비스,
            참고 프로젝트, 입력한 일정·예산 및 문의 내용을 수집합니다. 접수 후
            90일이 지난 내역은 다음 접수 또는 운영자 조회 시 삭제됩니다. 동의를
            거부하면 접수할 수 없습니다.
          </small>
          {error && <p role="alert">{error}</p>}
          <button disabled={sending}>
            {sending ? "접수 중…" : "문의 보내기"}
            <ArrowUpRight size={22} />
          </button>
        </>
      )}
    </form>
  );
}
