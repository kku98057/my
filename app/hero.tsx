"use client";

import { basePath } from "./paths";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  Pause,
  Play,
} from "lucide-react";
import Navigation from "./navigation";
import Link from "next/link";

const titles = ["Papillon", "Lotus", "Medusa"];
const scenes = ["나비", "청록빛 꽃", "해파리"];
const zoomEnd = 0.48;
const phoneHold = 0.13;

export default function Hero() {
  const [scene, setScene] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const expand = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [available, setAvailable] = useState(false);
  const flight = useRef<HTMLDivElement>(null);
  const device = useRef<HTMLDivElement>(null);
  // Only Papillon needs a longer turn into the phone. Keep the zoom and hold fixed.
  const landingSpan = scene === 0 ? 0.65 : 0.39;
  const travel = zoomEnd + landingSpan + phoneHold;
  const pose = useRef(0);
  const mount = useRef<HTMLDivElement>(null);
  const motion = useRef<ReturnType<
    typeof import("./sculpture").createArt
  > | null>(null);
  useEffect(() => {
    const stage = flight.current!;
    const viewport = stage.closest<HTMLElement>(".scrollViewport")!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let distance = 0;
    let previous = -1;
    const phone = device.current!;
    function sync() {
      frame = 0;
      const position = distance
        ? Math.max(0, Math.min(1, viewport.scrollTop / distance)) * travel
        : 0;
      if (position === previous) return;
      previous = position;
      const p = Math.min(1, position / zoomEnd);
      // Use a common playhead for the WebGL pose and the typography.
      const ease = (a: number, b: number) => {
        const v = Math.min(1, Math.max(0, (p - a) / (b - a)));
        return v * v * (3 - 2 * v);
      };
      stage.style.setProperty("--leave", String(ease(0, 0.37)));
      stage.style.setProperty("--center", String(ease(0, 0.56)));
      stage.style.setProperty(
        "--word",
        String(ease(0.22, 0.53) - ease(0.68, 0.94)),
      );
      stage.style.setProperty("--dive", String(ease(0.55, 1)));
      // The close-up pulls back into the phone without swapping canvases.
      const dock = Math.min(1, Math.max(0, (position - zoomEnd) / landingSpan));
      const land = dock * dock * (3 - 2 * dock);
      stage.style.setProperty("--pull", String(1 - Math.pow(1 - land, 2)));
      stage.style.setProperty("--dock", String(land));
      stage.style.setProperty(
        "--copy",
        String(Math.min(1, Math.max(0, (land - 0.55) / 0.4))),
      );
      if (dock > 0.564) stage.dataset.chapter = "mobile";
      else if (position > 0.45) stage.dataset.chapter = "zoom";
      else stage.dataset.chapter = "opening";
      pose.current = p - land * 0.93;
      motion.current?.seek(pose.current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function measure() {
      if (mount.current && phone.offsetWidth)
        stage.style.setProperty(
          "--fit",
          String((1.48 * phone.offsetWidth) / mount.current.clientWidth),
        );
      distance =
        media.matches || expanded
          ? 0
          : Math.max(0, stage.offsetHeight - stage.children[0].clientHeight);
      schedule();
    }
    const size = new ResizeObserver(measure);
    size.observe(stage);
    size.observe(phone);
    size.observe(mount.current!);
    size.observe(stage.children[0]);
    viewport.addEventListener("scroll", schedule, { passive: true });
    media.addEventListener("change", measure);
    measure();
    return () => {
      size.disconnect();
      viewport.removeEventListener("scroll", schedule);
      media.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, [expanded, landingSpan, travel]);
  useEffect(() => {
    let disposed = false;
    import("./sculpture")
      .then(({ createArt }) => {
        if (disposed || !mount.current) return;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        motion.current = createArt(mount.current, reduced);
        motion.current.seek(pose.current);
        setPaused(reduced);
        setAvailable(true);
      })
      .catch(() => setAvailable(false));
    return () => {
      disposed = true;
      motion.current?.destroy();
      motion.current = null;
    };
  }, []);
  useEffect(() => {
    if (!expanded) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setExpanded(false);
        expand.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [expanded]);
  function change(delta: number) {
    const index = (scene + delta + scenes.length) % scenes.length;
    motion.current?.show(index);
    setScene(index);
  }
  return (
    <div
      className="flight"
      ref={flight}
      style={{ "--travel": travel } as CSSProperties}
    >
      <section
        className={"hero scene" + scene + (expanded ? " expanded" : "")}
        aria-label="플럭스폼 소개"
      >
        {!expanded && <Navigation />}
        {expanded && (
          <div className="viewLabel">
            <div className="eyebrow">
              <i />
              Fluxform　/　Motion study
            </div>
            <strong>{titles[scene]}</strong>
          </div>
        )}
        <div className="flightType" aria-hidden="true">
          Fluxform
        </div>
        <div className="deviceScene">
          <div className="device" ref={device} aria-hidden="true">
            <div className="glass">
              <i />
              <div>Fluxform</div>
              <strong>{!expanded && titles[scene]}</strong>
              <small>0{scene + 1}　/　03</small>
            </div>
          </div>
          <div className="deviceCopy">
            <div className="eyebrow">
              <i />
              3D on mobile
            </div>
            <h2>
              손끝에서 움직이는
              <br />
              작은 세계
            </h2>
            <a href="#start" className="deviceJump">
              프로젝트 방향 찾기 <ArrowDown size={17} />
            </a>
            <Link href="/work/fluxform">
              3D 제작 과정 보기 <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
        <div
          className="art"
          ref={mount}
          role="img"
          aria-label={
            scenes[scene] +
            (available ? " — 드래그로 회전하는 3D 조형물" : " — 조형물 이미지")
          }
          style={{ backgroundImage: `url(${basePath}/nature-${scene}.webp)` }}
        />
        <div className="intro">
          <div className="eyebrow">
            <i />
            Web · Branding · Interactive
          </div>
          <h1 lang="en">
            <b>Digital</b>{" "}
            <b>
              Alchemy<span>.</span>
            </b>
          </h1>
          <p>
            브랜드를 처음 만나는 순간부터
            <br />
            문의로 이어지는 웹사이트를 만듭니다.
          </p>
        </div>
        <div className="heroBase">
          {expanded ? (
            <div className="gestureHint">
              {available
                ? paused
                  ? "드래그로 회전 · 모션 일시정지 중"
                  : "드래그로 회전 · 길게 눌러 반응 보기"
                : "정지 이미지로 감상 중"}
            </div>
          ) : (
            <div className="entryLinks">
              <a href="#start" className="goalJump">
                <span>
                  <span className="goalPrefix">내게 맞는 </span>작업 찾기
                </span>{" "}
                <ArrowDown size={17} />
              </a>
              <a href="#work" className="scroll" aria-label="프로젝트 둘러보기">
                <span>
                  <ArrowDown size={18} />
                </span>
                포트폴리오 보기
              </a>
            </div>
          )}
          <div className="controls">
            <button
              ref={expand}
              className="expand"
              aria-label={expanded ? "작품 확대 닫기" : "작품 확대"}
              aria-pressed={expanded}
              onClick={() => {
                flight.current
                  ?.closest(".scrollViewport")
                  ?.scrollTo({ top: 0, behavior: "instant" });
                setExpanded(!expanded);
              }}
            >
              {expanded ? <Minimize2 size={19} /> : <Maximize2 size={18} />}
            </button>
            {expanded && available && (
              <button
                className="reset"
                aria-label="회전 초기화"
                onClick={() => change(0)}
              >
                <RotateCcw size={18} />
              </button>
            )}
            {available && (
              <button
                aria-label={paused ? "모션 재생" : "모션 정지"}
                className="pause"
                onClick={() => {
                  motion.current?.pause(!paused);
                  setPaused(!paused);
                }}
              >
                {paused ? (
                  <Play size={14} fill="currentColor" />
                ) : (
                  <Pause size={14} fill="currentColor" />
                )}
              </button>
            )}
            <div className="index" aria-live="polite">
              <span>0{scene + 1}</span>
              <div>
                <i style={{ transform: `translateX(${scene * 100}%)` }} />
              </div>
              03
            </div>
            <button aria-label="이전 3D 작품" onClick={() => change(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="다음 3D 작품" onClick={() => change(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
