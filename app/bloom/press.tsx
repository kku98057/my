"use client";
import { useRef, useState, useEffect } from "react";
import { Download, Shuffle } from "lucide-react";
import { Back } from "../common";

const palettes = [
  ["Rose", "#ffbedb", "#bf001f"],
  ["Ocean", "#bddff8", "#2e19ae"],
  ["Lemon", "#ffef79", "#602356"],
  ["Forest", "#d9edb9", "#05573c"],
];

export default function Press() {
  const poster = useRef<HTMLCanvasElement>(null);
  const [title, setTitle] = useState("Bloom");
  const [palette, setPalette] = useState(0);
  const [petals, setPetals] = useState(9);
  const [twist, setTwist] = useState(48);
  const [lines, setLines] = useState(95);
  const [, paper, ink] = palettes[palette];
  useEffect(() => {
    const ctx = poster.current?.getContext("2d");
    if (!ctx) return;
    function draw(c: CanvasRenderingContext2D) {
      c.fillStyle = paper;
      c.fillRect(0, 0, 1600, 2000);
      c.fillStyle = c.strokeStyle = ink;
      c.textAlign = "left";
      c.font = "46px Georgia, serif";
      c.fillText("Botanical Studies", 86, 112);
      c.textAlign = "right";
      c.fillText("No. " + String(petals).padStart(2, "0"), 1514, 112);
      c.fillRect(86, 148, 1428, 3);
      c.save();
      c.translate(800, 890);
      c.lineWidth = 4.6;
      for (let i = 0; i < lines; i++) {
        const t = i / lines;
        const a = (i * 2 * Math.PI) / lines;
        c.beginPath();
        for (let j = 0; j <= 720; j++) {
          const theta = (j * Math.PI) / 360;
          const radius =
            (0.52 + 0.48 * t) *
            (513 +
              179 * Math.cos(theta * petals) +
              22 * Math.sin(theta * petals * 2));
          const phi = theta + 0.0029 * twist * Math.sin(a) + 0.08 * t;
          c.lineTo(radius * Math.cos(phi), radius * Math.sin(phi));
        }
        c.closePath();
        c.stroke();
      }
      c.restore();
      c.textAlign = "center";
      c.font = 'italic 380px Georgia, "Pretendard Variable", serif';
      c.fillText(title, 800, 1880, 1428);
      c.fillRect(86, 1940, 1428, 3);
    }
    draw(ctx);
    let active = true;
    document.fonts.ready.then(() => {
      if (active) draw(ctx);
    });
    return () => {
      active = false;
    };
  }, [paper, ink, petals, twist, lines, title]);
  function shuffle() {
    setPetals(4 + Math.floor(Math.random() * 12));
    setTwist(Math.floor(Math.random() * 100));
    setLines(20 + Math.floor(Math.random() * 110));
    setPalette((palette + 1 + Math.floor(Math.random() * 3)) % 4);
  }
  function save() {
    const a = document.createElement("a");
    a.download = "bloom-press.png";
    a.href = poster.current!.toDataURL("image/png");
    a.click();
  }
  return (
    <main className="press" style={{ color: ink }}>
      <header>
        <Back />
        <h1>Bloom Press</h1>
        <button onClick={shuffle}>
          <Shuffle size={18} />
          Random
        </button>
      </header>
      <section>
        <div className="paper">
          <canvas
            ref={poster}
            width={1600}
            height={2000}
            aria-label="꽃 포스터 미리보기"
          />
        </div>
        <div className="options">
          <h2>Make it yours.</h2>
          <label>
            포스터 제목
            <input
              type="text"
              maxLength={18}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <fieldset>
            <legend>잉크와 종이</legend>
            {palettes.map(([name, p, c], i) => (
              <button
                style={{ background: p, color: c }}
                key={name}
                onClick={() => setPalette(i)}
                aria-pressed={i === palette}
              >
                {name}
              </button>
            ))}
          </fieldset>
          <label>
            꽃잎 <span>{petals}</span>
            <input
              type="range"
              min={3}
              max={16}
              value={petals}
              onChange={(e) => setPetals(+e.target.value)}
            />
          </label>
          <label>
            회전 <span>{twist}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={twist}
              onChange={(e) => setTwist(+e.target.value)}
            />
          </label>
          <label>
            선 개수 <span>{lines}</span>
            <input
              type="range"
              min={10}
              max={140}
              value={lines}
              onChange={(e) => setLines(+e.target.value)}
            />
          </label>
          <button onClick={save} style={{ background: ink }}>
            PNG 저장　1600 × 2000 <Download size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}
