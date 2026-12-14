"use client";
import { useSearchParams } from "next/navigation";
import { isPages } from "../paths";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Brand } from "../common";
import { disciplines, projects } from "../portfolio";
import { services } from "./services";
import Form from "./form";
import { guides } from "../guides/guides";
export default function Brief() {
  const query = useSearchParams();
  const guide = guides.find((g) => g.slug === query.get("guide"));
  const tasks = query.getAll("task");
  const selected =
    guide?.checklist.filter((_, i) => tasks.includes(String(i))) ?? [];
  const draft = guide
    ? [
        guide.label + " 프로젝트를 준비하고 있습니다.",
        selected.length
          ? "논의하고 싶은 범위\n" + selected.map((s) => "• " + s).join("\n")
          : "구체적인 제작 범위부터 함께 정하고 싶습니다.",
      ].join("\n\n")
    : "";
  const service =
    services[
      disciplines.findIndex(
        (d) => d.id === (guide?.service ?? query.get("service")),
      )
    ] ?? services[0];
  const example = projects.find((p) => p.slug === query.get("project"))?.name;
  return (
    <main className="inquiry">
      <header>
        <Brand />
        <Link href="/">
          <ArrowLeft size={18} />
          홈으로
        </Link>
      </header>
      <div className="brief">
        <div>
          <h1>
            Let’s
            <br />
            talk<span>.</span>
          </h1>
          <p>
            {isPages ? (
              <>
                프로젝트 내용을 정리해 문의서로 저장하세요.
                <br />이 페이지에서는 온라인 접수를 받지 않습니다.
              </>
            ) : (
              <>
                준비 중인 프로젝트에 대해 들려주세요.
                <br />
                내용을 검토한 뒤 이메일로 답변드립니다.
              </>
            )}
          </p>
          {guide ? (
            <div className="contactGuide">
              <strong>{guide.label} 가이드에서 만든 초안</strong>
              <p>
                프로젝트 내용을 자유롭게 고쳐주세요. 기존 사이트 주소나 준비된
                자료를 덧붙여 주세요.
              </p>
            </div>
          ) : (
            <Link className="contactGuide" href="/guides">
              <strong>무엇부터 써야 할지 고민이라면</strong>
              <span>유형별 준비 가이드에서 초안 만들기 ↗</span>
            </Link>
          )}
          <Link className="outlineLink" href="/services#faq">
            일정과 비용은 어떻게 정하나요?
          </Link>
        </div>
        <Form
          draft={draft}
          key={service + example + draft}
          service={service}
          example={example}
        />
      </div>
    </main>
  );
}
