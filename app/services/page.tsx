import { Inquiry } from "../journey";
import { Estimate } from "../planner";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects, disciplines } from "../portfolio";
import { Artwork } from "../projects";
import { guides } from "../guides/guides";
import Navigation from "../navigation";
import End from "../end";

export const metadata = {
  title: "Services — 서비스와 산출물",
  description:
    "웹사이트 구축, 브랜드 아이덴티티, 3D 모션, 인터랙티브 콘텐츠의 제작 범위와 결과물을 확인하세요.",
};
import { questions } from "./questions";
export default function Services() {
  return (
    <main className="inner" id="top">
      <Navigation />
      <section className="wrap">
        <div className="sectionLabel">Capabilities</div>
        <h1>
          Services<span>.</span>
        </h1>
        <p className="lead">지금 필요한 작업부터 시작하세요.</p>
        <div className="filters">
          {disciplines.map((d) => (
            <a key={d.id} href={"#" + d.id}>
              {d.korean}
            </a>
          ))}
        </div>
        {disciplines.map((d, i) => {
          const guide = guides.find((g) => g.service === d.id)!;
          const p = projects.find((p) => p.slug === d.example)!;
          return (
            <article className="serviceDetail" id={d.id} key={d.id}>
              <div>
                <div className="sectionLabel">
                  0{i + 1}　{d.title}
                </div>
                <h2>{d.goal}</h2>
                <p>{d.scope}</p>
                <ul>
                  {d.delivery.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="noteLink" href={"/guides/" + guide.slug}>
                  {guide.label} 준비 가이드 <ArrowUpRight size={18} />
                </Link>
                <br />
                <Inquiry className="outlineLink" service={d.id}>
                  {d.korean} 문의 <ArrowUpRight size={18} />
                </Inquiry>
              </div>
              <Link className={"project " + p.slug} href={"/work/" + p.slug}>
                <Artwork item={p} />
                <div className="projectLine">
                  <h3>{p.name}</h3>
                  <ArrowUpRight />
                </div>
                <p>{p.headline}</p>
              </Link>
            </article>
          );
        })}
        <Link className="outlineLink" href="/studio#process">
          협업 과정 보기 <ArrowUpRight size={18} />
        </Link>
      </section>
      <Estimate />
      <section className="block questions" id="faq">
        <div className="sectionLabel">FAQ</div>
        <h2>문의 전 자주 묻는 질문</h2>
        {questions.map(([title, body]) => (
          <details key={title}>
            <summary>
              {title}
              <Plus />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </section>
      <End />
    </main>
  );
}
