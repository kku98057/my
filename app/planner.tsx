"use client";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Plus,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, type CSSProperties } from "react";
import { basePath } from "./paths";
import { needs, findNeed, estimate, applications } from "./needs";
import { projects, disciplines } from "./portfolio";
import { contactUrl, usePlan, SelectEstimate, trace, Inquiry } from "./journey";

export function Match() {
  const { plan, choose } = usePlan();
  const need = findNeed(plan.goal) || needs[0];
  const project = projects.find((p) => p.slug === need.project)!;
  const activePlan = {
    ...(plan.goal === need.id ? plan : { goal: need.id, extras: [] }),
    project: need.project,
  };
  return (
    <section className="match" id="start" aria-labelledby="matchTitle">
      <div className="sectionLabel">Find your project</div>
      <div className="matchGrid">
        <div>
          <h2 id="matchTitle">
            지금 어떤 고민이
            <br />
            있으신가요<span>?</span>
          </h2>
          <div className="needChoices" role="group" aria-label="프로젝트 목표">
            {needs.map((n, i) => (
              <button
                type="button"
                key={n.id}
                aria-pressed={need === n}
                aria-controls="matchResult"
                onClick={() => {
                  if (plan.goal !== n.id)
                    choose({ goal: n.id, project: n.project, extras: [] });
                  if (window.matchMedia("(max-width:800px)").matches)
                    document
                      .getElementById("matchResult")
                      ?.scrollIntoView({
                        block: "center",
                        behavior: window.matchMedia(
                          "(prefers-reduced-motion: reduce)",
                        ).matches
                          ? "instant"
                          : "smooth",
                      });
                  trace("목표 선택");
                }}
              >
                <small>0{i + 1}</small>
                {n.title}
                <ArrowRight size={20} />
              </button>
            ))}
          </div>
        </div>
        <div className="recommendation" id="matchResult" aria-live="polite">
          <div key={need.id} className="matchSwap">
            <Link
              className="matchImage"
              href={"/work/" + project.slug}
              aria-label={project.name + " 사례 보기"}
              onClick={() => choose(activePlan)}
              style={{ "--tone": project.surface } as CSSProperties}
            >
              <Image
                src={basePath + "/cases/" + project.slug + "-detail.webp"}
                alt=""
                width={1440}
                height={960}
                sizes="(max-width:780px) 91vw,44vw"
              />
              <span>
                {project.name} <ArrowUpRight size={20} />
              </span>
            </Link>
            <div className="matchKicker">
              {disciplines.find((d) => d.id === need.service)?.korean}　/　
              {need.label}
            </div>
            <h3>{need.direction}</h3>
            <p>{need.advice}</p>
          </div>
          <div className="actionRow">
            <Link
              href={"/work/" + project.slug}
              className="primaryAction"
              onClick={() => choose(activePlan)}
            >
              추천 사례 보기 <ArrowUpRight size={18} />
            </Link>
            <SelectEstimate need={need}>
              비용과 기간 보기 <ArrowRight size={16} />
            </SelectEstimate>
            <Link
              className="textAction"
              href={contactUrl(activePlan, project.slug)}
            >
              바로 문의하기 <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Estimate() {
  const { plan, choose } = usePlan();
  const need = findNeed(plan.goal) || needs[0];
  const quote = estimate(need, plan.extras);
  const draft = {
    project: plan.project,
    goal: need.id,
    extras: plan.extras,
    quoted: true,
  };
  return (
    <section
      className="estimate"
      id="estimate"
      aria-labelledby="estimateHeading"
    >
      <div className="sectionLabel">Project estimate</div>
      <h2 id="estimateHeading">
        비용과 기간은
        <br />
        얼마나 들까요<span>?</span>
      </h2>
      <div className="estimateGrid">
        <div>
          <label className="quoteType">
            프로젝트 유형
            <select
              value={need.id}
              onChange={(e) => {
                choose({ goal: e.target.value, extras: [], quoted: true });
                trace("견적 확인");
              }}
            >
              {needs.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </label>
          <p className="baseScope">{need.scope}</p>
          <fieldset className="scopeList">
            <legend>
              추가로 필요한 작업 <small>복수 선택</small>
            </legend>
            {need.options.map(([title, price, weeks], i) => (
              <label key={title}>
                <input
                  type="checkbox"
                  checked={plan.extras.includes(i)}
                  onChange={(e) => {
                    choose({
                      ...draft,
                      extras: e.target.checked
                        ? [...plan.extras, i]
                        : plan.extras.filter((n) => n !== i),
                    });
                    trace("범위 선택");
                  }}
                />
                <span>
                  <Plus size={17} />
                  <Check size={17} />
                </span>
                {title}
                <small>
                  +{price}만 원　+{weeks}주
                </small>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="quotePaper">
          <div className="quoteHead">
            <span>Fluxform</span>
            <small>견적 시뮬레이션</small>
          </div>
          <div
            className="quoteNumbers"
            aria-live="polite"
            aria-atomic="true"
            key={quote.amount + quote.duration}
          >
            <div>
              <span>예상 제작비</span>
              <strong>{quote.amount}</strong>
            </div>
            <div>
              <span>예상 기간</span>
              <strong>{quote.duration}</strong>
            </div>
          </div>
          <p>
            기본 {need.price}만 원 · {need.weeks}주에 추가 작업의 금액과 기간을
            합산합니다. 테스트용 예시이며 실제 견적과 납기는 자료 확인 후
            협의합니다.
          </p>
          <Link
            className="primaryAction"
            href={contactUrl(draft)}
            onClick={() => {
              choose(draft);
              trace("견적 확인");
            }}
          >
            이 범위로 문의하기 <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CaseFit({ slug }: { slug: string }) {
  const { plan, choose } = usePlan();
  const item = projects.find((p) => p.slug === slug)!;
  const fit = applications[slug];
  const goal = findNeed(plan.goal);
  const need =
    goal && item.areas.includes(goal.service)
      ? goal
      : needs.find((n) => n.service === item.areas[0])!;
  useEffect(() => {
    trace("사례 확인");
  }, [slug]);
  return (
    <section className="caseFit">
      <div>
        <div className="sectionLabel">Your project</div>
        <h2>
          우리 프로젝트에
          <br />
          적용한다면?
        </h2>
      </div>
      <div>
        <p>
          {goal === need && goal.project === item.slug ? goal.advice : fit.use}
        </p>
        <div className="actionRow">
          <Inquiry className="primaryAction">
            {item.name} 참고해서 문의 <ArrowUpRight size={18} />
          </Inquiry>
          <Link
            className="textAction"
            href="/#estimate"
            onClick={() => {
              choose({
                project: item.slug,
                goal: need.id,
                extras: goal === need ? plan.extras : [],
                quoted: true,
              });
              trace("견적 확인");
            }}
          >
            범위별 견적 보기 <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
