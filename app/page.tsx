import { Match, Estimate } from "./planner";
import { applications } from "./needs";
import { basePath } from "./paths";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react";
import Hero from "./hero";
import Image from "next/image";
import GuideList from "./guides/list";
import { questions } from "./services/questions";
import { disciplines, projects } from "./portfolio";
import { Artwork } from "./projects";
import type { CSSProperties } from "react";
import End from "./end";

export default function Home() {
  const selected = projects.slice(0, 4);
  return (
    <main id="top" className="home">
      <Hero />
      <Match />
      <section className="block" id="work">
        <div className="sectionLabel">Portfolio　/　자체 제작 프로젝트</div>
        <h2>
          Selected Work<sup>04</sup>
        </h2>
        <div
          className="deck"
          style={{ "--last": selected.length - 1 } as CSSProperties}
        >
          {selected.map((item, i) => (
            <div
              className="step"
              key={item.slug}
              style={{ "--slot": i } as CSSProperties}
            >
              <Link
                className={"poster project " + item.slug}
                href={"/work/" + item.slug}
                style={
                  {
                    "--ink": item.color,
                    "--paper": item.surface,
                  } as CSSProperties
                }
              >
                <Artwork item={item} />
                <div className="caption">
                  <div className="edition">
                    <span>0{i + 1}</span>
                    {item.roles}
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{applications[item.slug].goal}</p>
                  </div>
                  <div className="readCase">
                    해결 과정 보기 <ArrowUpRight strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="sectionAction">
          <Link href="/work" className="outlineLink">
            전체 프로젝트 보기 <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="block studio" id="studio">
        <div className="signature">
          <div className="sectionLabel">Why Fluxform</div>
          <svg viewBox="0 0 41 30" fill="currentColor" aria-hidden="true">
            <path d="M0 29 16.2 1H41l-4.6 8H21L9.5 29z" />
            <path d="M13.1 29 23 12h11.7l-4.6 8h-3L22 29z" />
          </svg>
        </div>
        <div>
          <h2>함께 만드는 방식</h2>
          <p>
            {"고객이 무엇을 보고 어디서 망설이는지부터 살핍니다. 기획자와 디자이너, 개발자가 함께 첫 화면부터 문의 완료까지 직접 눌러 볼 수 있게 만듭니다."
              .split(" ")
              .map((word, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
          </p>
          <p>
            초기 시안은 휴대폰으로 확인하고, 개발 중에는 실제 문구와 사진으로
            검수합니다. 공개할 때는 콘텐츠를 바꾸는 방법과 운영에 필요한 파일을
            함께 전달합니다.
          </p>
          <Link href="/studio" className="outlineLink">
            스튜디오와 협업 과정 <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="block" id="services">
        <div className="sectionLabel">Services</div>
        <h2>어디까지 맡길 수 있나요?</h2>
        {disciplines.map((d, i) => {
          const item = projects.find((p) => p.slug === d.example)!;
          return (
            <details key={d.id} name="discipline" open={i === 0}>
              <summary>
                <small>0{i + 1}</small>
                {d.title}
                <span>{d.korean}</span>
                <Plus />
              </summary>
              <div className="offer">
                <div>
                  <h3>{d.goal}</h3>
                  <p>{d.scope}</p>
                  <ul>
                    {d.delivery.map((delivery) => (
                      <li key={delivery}>{delivery}</li>
                    ))}
                  </ul>
                  <Link className="insideLink" href={"/services#" + d.id}>
                    서비스 자세히 보기 <ArrowRight size={18} />
                  </Link>
                </div>
                <Link className="offerImage" href={"/work/" + item.slug}>
                  <Image
                    src={basePath + "/cases/" + item.slug + "-detail.webp"}
                    width={1440}
                    height={960}
                    alt=""
                    sizes="(max-width:700px) 90vw,35vw"
                  />
                  {item.name} 제작기 <ArrowUpRight size={17} />
                </Link>
              </div>
            </details>
          );
        })}
      </section>
      <Estimate />
      <section className="roadmap">
        <div>
          <div className="sectionLabel">Process</div>
          <h2>
            How we
            <br />
            work<span>.</span>
          </h2>
          <p>
            상담과 견적 협의부터 공개까지,
            <br />
            함께 결정할 네 가지가 있습니다.
          </p>
          <Link href="/studio#process" className="outlineLink">
            단계별 산출물 보기 <ArrowUpRight size={18} />
          </Link>
        </div>
        <ol>
          {[
            [
              "어떤 행동을 이끌어낼까요?",
              "브랜드를 처음 접한 사람이 제품을 비교할지, 상담을 신청할지 정합니다. 필요한 화면을 추리고 비용과 일정을 합의한 뒤 계약합니다.",
              "상담 · 견적 · 계약",
            ],
            [
              "어떤 장면이 가장 중요할까요?",
              "사진 전시라면 한 장을 넘기는 순간, 캠페인이라면 완성한 이미지를 저장하는 순간을 먼저 만듭니다. 휴대폰으로 직접 눌러보면서 방향을 결정합니다.",
              "핵심 화면 시연",
            ],
            [
              "실제 자료를 넣어도 괜찮을까요?",
              "긴 상품명과 세로 사진, 비어 있는 검색 결과를 넣어봅니다. 콘텐츠가 바뀌어도 읽기 좋도록 화면 크기에 따라 배치와 동작을 조정합니다.",
              "콘텐츠와 개발 검수",
            ],
            [
              "공개 후 누가 관리할까요?",
              "프로젝트를 운영할 담당자와 글과 사진을 교체하는 방법, 문의가 도착하는 곳을 확인합니다. 공개일에 확인할 주소와 기능을 목록으로 남깁니다.",
              "공개와 운영 인계",
            ],
          ].map(([question, answer, label], i) => (
            <li key={label}>
              <span>
                0{i + 1}　/　{label}
              </span>
              <h3>{question}</h3>
              <p>{answer}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="block homeGuides">
        <div className="sectionLabel">Planning</div>
        <h2>Project Guides</h2>
        <p>
          준비 중인 프로젝트를 고르고, 필요한 작업을 체크해 보세요. <br />
          선택한 항목으로 문의서 초안을 만듭니다.
        </p>
        <GuideList />
      </section>
      <section className="block questions">
        <div className="sectionLabel">FAQ</div>
        <h2>문의 전 궁금한 점</h2>
        {[
          questions[4],
          questions[1],
          questions[8],
          questions[3],
          questions[10],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
        <Link href="/services#faq" className="outlineLink">
          질문 {questions.length}개 모두 보기 <ArrowUpRight size={18} />
        </Link>
      </section>
      <End />
    </main>
  );
}
