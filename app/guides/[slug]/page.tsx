import { basePath } from "../../paths";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { guides } from "../guides";
import { projects } from "../../portfolio";
import Navigation from "../../navigation";
import End from "../../end";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
async function entry({ params }: Props) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await entry(props);
  return { title: item.title, description: item.intro };
}
export default async function GuidePage(props: Props) {
  const item = await entry(props);
  const index = guides.indexOf(item);
  const next = guides[(index + 1) % guides.length];
  const project = projects.find((p) => p.slug === item.project)!;
  return (
    <main id="top" className="inner guidePage">
      <Navigation />
      <article className="wrap">
        <Link href="/guides" className="back">
          <ArrowLeft size={18} />
          모든 가이드
        </Link>
        <header>
          <div className="sectionLabel">
            Guide　/　0{index + 1}　{item.label}
          </div>
          <h1>{item.title}</h1>
          <p>{item.intro}</p>
          <a className="outlineLink" href="#checklist">
            준비 항목 고르기 <ArrowRight size={18} />
          </a>
        </header>
        <div className="reading">
          <aside>
            <div className="sectionLabel">Contents</div>
            {item.chapters.map(([title], i) => (
              <a key={title} href={"#part-" + i}>
                0{i + 1}　{title}
              </a>
            ))}
            <a href="#checklist">04　문의서 초안 만들기</a>
          </aside>
          <div>
            {item.chapters.map(([title, body, example], i) => (
              <section id={"part-" + i} key={title}>
                <h2>
                  <small>0{i + 1}</small>
                  {title}
                </h2>
                <p>{body}</p>
                <p>{example}</p>
                {i === 1 && (
                  <figure>
                    <Link href={"/work/" + project.slug}>
                      <Image
                        alt={item.caption}
                        src={
                          basePath + "/cases/" + project.slug + "-detail.webp"
                        }
                        width={1440}
                        height={960}
                        sizes="(max-width:800px) 90vw,56vw"
                      />
                    </Link>
                    <figcaption>{item.caption}</figcaption>
                    <Link href={"/work/" + project.slug} className="back">
                      {project.name} 제작기 <ArrowUpRight size={17} />
                    </Link>
                  </figure>
                )}
              </section>
            ))}
            <form
              id="checklist"
              action={basePath ? basePath + "/contact/" : "/contact"}
              method="get"
            >
              <input type="hidden" name="guide" value={item.slug} />
              <fieldset>
                <legend>어떤 작업이 필요한가요?</legend>
                <p>
                  여러 항목을 고를 수 있어요. 선택한 내용은 다음 화면에서 수정할
                  수 있습니다.
                  {basePath
                    ? " 테스트 화면에서는 전송 없이 문의 과정을 확인할 수 있습니다."
                    : " 문의 보내기를 눌러야 접수됩니다."}
                </p>
                {item.checklist.map((task, i) => (
                  <label key={task}>
                    <input type="checkbox" name="task" value={i} />
                    {task}
                  </label>
                ))}
              </fieldset>
              <button className="contactLink">
                문의서 초안 만들기 <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
        <Link href={"/guides/" + next.slug} className="nextGuide">
          <span>다음 가이드</span>
          <strong>{next.title}</strong>
          <ArrowRight />
        </Link>
      </article>
      <End />
    </main>
  );
}
