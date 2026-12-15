import { Inquiry } from "../../journey";
import { CaseFit } from "../../planner";
import { applications } from "../../needs";
import { basePath } from "../../paths";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { type CSSProperties } from "react";
import Navigation from "../../navigation";
import { projects, disciplines } from "../../portfolio";
import { Artwork } from "../../projects";
import End from "../../end";
import { details } from "../details";
import { guides } from "../../guides/guides";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function resolveProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await resolveProject(props);
  return { title: item.name + " — " + item.type, description: item.headline };
}
export default async function Story(props: Props) {
  const item = await resolveProject(props);
  const detail = details[item.slug];
  const guide =
    guides.find((g) => g.project === item.slug) ??
    guides.find((g) => g.service === item.areas[0])!;
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  const live = item.slug === "fluxform" ? "/" : "/" + item.slug;
  const imageName = item.slug === "fluxform" ? "motion" : item.slug;
  return (
    <main
      id="top"
      className="inner study"
      style={
        { "--accent": item.color, "--surface": item.surface } as CSSProperties
      }
    >
      <Navigation />
      <div className="wrap">
        <Link className="back" href="/work">
          <ArrowLeft size={17} />
          All work
        </Link>
        <div className="studyTitle">
          <div>
            <h1>{item.name}</h1>
            <p>{item.headline}</p>
          </div>
          <Link href={live} className="goLive">
            {item.button} <ArrowUpRight size={21} />
          </Link>
        </div>
        <div className="showcase">
          <Image
            width={1440}
            height={900}
            sizes="(max-width:700px) 82vw,64vw"
            loading="eager"
            src={basePath + "/cases/" + imageName + "-wide.webp"}
            alt={item.name + " 데스크톱 화면"}
          />
          <Image
            width={390}
            height={844}
            sizes="(max-width:700px) 36vw,18vw"
            loading="eager"
            src={basePath + "/cases/" + imageName + "-phone.webp"}
            alt={item.name + " 모바일 화면"}
          />
        </div>
        <div className="storyText">
          <aside>
            <span>Fluxform Original · 자체 제작</span>
            <strong>{item.type}</strong>
            <span>Scope</span>
            <strong>{item.roles}</strong>
            <span>Format</span>
            <strong>{item.detail}</strong>
          </aside>
          <article>
            <h2>{applications[item.slug].goal}</h2>
            <p>{item.brief}</p>
            <h2>{item.choice}</h2>
            <p>{item.design}</p>
            <h2>구현 결과</h2>
            <p>{applications[item.slug].result}</p>
          </article>
        </div>
        <section className="caseNotes">
          <div className="sectionLabel">Inside the project</div>
          <h2>{detail.title}</h2>
          <figure>
            <Image
              src={basePath + "/cases/" + item.slug + "-detail.webp"}
              width={1440}
              height={960}
              sizes="(max-width:760px) 90vw,75vw"
              alt={detail.alt}
            />
            <figcaption>{detail.setting}</figcaption>
          </figure>
          <div className="caseDecisions">
            {detail.ideas.map(([title, text], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="storyText">
          <aside>
            <span>Project guide</span>
            <Link className="noteLink" href={"/guides/" + guide.slug}>
              {guide.label} 준비하기 <ArrowUpRight size={18} />
            </Link>
          </aside>
          <article>
            <h2>직접 체험하기</h2>
            <p>{item.action}</p>
            <Link href={live} className="outlineLink">
              {item.button}
              <ArrowUpRight size={18} />
            </Link>
          </article>
        </div>
        <CaseFit slug={item.slug} />
        <div className="related">
          <span>관련 서비스</span>
          {item.areas.map((id) => (
            <Link key={id} href={"/services#" + id}>
              {disciplines.find((s) => s.id === id)?.korean}{" "}
              <ArrowRight size={17} />
            </Link>
          ))}
          <Inquiry>
            이런 프로젝트 문의하기 <ArrowUpRight size={18} />
          </Inquiry>
        </div>
        <Link
          href={"/work/" + next.slug}
          className={"nextProject " + next.slug}
        >
          <div>
            <div className="sectionLabel">Next project</div>
            <h2>
              {next.name} <ArrowRight />
            </h2>
          </div>
          <Artwork item={next} />
        </Link>
      </div>
      <End />
    </main>
  );
}
