"use client";
import { basePath } from "../paths";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X, Grid2X2 } from "lucide-react";
import { Back } from "../common";

const images = [
  [
    10,
    "Blue Hour",
    "푸른 저녁과 나무",
    "유리벽을 사이에 두고 정원의 어둠과 거실의 온기가 만난다. 집보다 높이 솟은 나무가 두 공간을 하나의 지붕 아래 묶는다.",
  ],
  [
    0,
    "Folded Light",
    "모서리에 걸린 빛",
    "흰 외벽을 따라 시선을 옮기면 하나의 면이 여러 방향으로 접힌다. 격자를 채우는 그림자의 농도가 깊이를 드러낸다.",
  ],
  [
    3,
    "Interval",
    "계단 아래의 여백",
    "공간의 중심에 놓인 계단에는 단단한 벽이 없다. 얇은 선 사이로 시선이 통과하고, 아래층의 식탁과 위층의 난간이 한 프레임에 놓인다.",
  ],
  [
    1,
    "Vertical City",
    "유리와 구름",
    "낮은 곳에서 올려다본 세 개의 입면. 반복되는 창의 격자 안에 구름이 들어오면서 건물의 경계가 잠시 흐려진다.",
  ],
  [
    2,
    "Soft Edges",
    "빛이 머무는 자리",
    "의자와 소파, 원형 테이블이 창을 향해 모인다. 바닥을 가로지른 오후의 빛이 천과 목재에 서로 다른 표정을 남긴다.",
  ],
  [
    11,
    "Open Room",
    "열린 방",
    "흰 천장과 바닥 사이로 긴 수평선이 이어진다. 가구 사이의 빈자리를 따라 거실에서 주방까지 벽 없이도 방이 나뉜다.",
  ],
] as const;

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [grid, setGrid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useRef<HTMLButtonElement>(null);
  const [photo, name, label, desc] = images[index];
  function step(direction: number) {
    setIndex((i) => (i + images.length + direction) % images.length);
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (grid || e.altKey || e.metaKey) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [grid]);
  const arrows = (
    <div className="galleryNav">
      <button onClick={() => step(-1)} aria-label="이전 사진">
        <ArrowLeft />
      </button>
      <span>0{index + 1} / 06</span>
      <button onClick={() => step(1)} aria-label="다음 사진">
        <ArrowRight />
      </button>
    </div>
  );
  return (
    <main className="still">
      <header>
        <Back />
        <h1>Stillform</h1>
        <button onClick={() => setGrid(!grid)}>
          {grid ? <X size={17} /> : <Grid2X2 size={16} />}
          {grid ? "Close" : "Index"}
        </button>
      </header>
      {grid ? (
        <div className="photoIndex">
          {images.map(([id, title, alt], i) => (
            <button
              key={id}
              onClick={(event) => {
                setIndex(i);
                setGrid(false);
                event.currentTarget
                  .closest(".scrollViewport")
                  ?.scrollTo({ top: 0, behavior: "instant" });
                requestAnimationFrame(() =>
                  open.current?.focus({ preventScroll: true }),
                );
              }}
            >
              <Image
                src={`${basePath}/scene-${id}.webp`}
                width={720}
                height={480}
                sizes="(max-width:700px) 92vw,31vw"
                alt={alt}
              />
              <span>
                0{i + 1}　{title}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <article>
          <button
            ref={open}
            className="print"
            aria-label="사진 크게 보기"
            onClick={() => dialog.current?.showModal()}
          >
            <Image
              key={photo}
              fill
              sizes="(max-width:800px) 95vw,64vw"
              src={`${basePath}/scene-${photo}.webp`}
              loading="eager"
              alt={label}
            />
            <Expand />
          </button>
          <div className="caption">
            <span>Studies in Space　/　Vol. 01</span>
            <div aria-live="polite">
              <h2>{name}</h2>
              <h3>{label}</h3>
              <p>{desc}</p>
            </div>
            {arrows}
          </div>
        </article>
      )}
      <dialog aria-label="사진 확대" ref={dialog}>
        <Image
          fill
          alt={label}
          sizes="94vw"
          src={`${basePath}/scene-${photo}.webp`}
        />
        <button aria-label="닫기" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {arrows}
      </dialog>
    </main>
  );
}
