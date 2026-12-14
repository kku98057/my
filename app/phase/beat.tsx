"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Play, Square } from "lucide-react";
import { Back } from "../common";
import { engine, exportBeat } from "./audio";

const voices = ["Kick", "Snare", "Hat", "Bell"];
const presets = [
  [
    "1000100010001000",
    "0000100000001000",
    "0010001000100011",
    "0001000001100000",
  ],
  [
    "1000001000100000",
    "0000100001001000",
    "1010101010101110",
    "0100000100000010",
  ],
  [
    "1001000010010000",
    "0000100000001010",
    "0010001010100010",
    "1100000000010001",
  ],
];
function pattern(i: number) {
  return presets[i].map((s) => Array.from(s, (d) => d === "1"));
}

export default function Beat() {
  const [rows, setRows] = useState(() => pattern(0));
  const [bpm, setBpm] = useState(120);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);
  const [error, setError] = useState(false);
  const track = useRef({ rows, bpm });
  useEffect(() => {
    track.current = { rows, bpm };
  }, [rows, bpm]);
  useEffect(() => {
    if (!playing) return;
    const audio = engine();
    const { ctx } = audio;
    let next = ctx.currentTime + 0.04;
    let position = 0;
    let cursor = 0;
    ctx.resume().catch(() => {
      setError(true);
      setPlaying(false);
    });
    const timer = window.setInterval(() => {
      if (next < ctx.currentTime) next = ctx.currentTime + 0.01;
      while (next < ctx.currentTime + 0.085) {
        const { rows, bpm } = track.current;
        rows.forEach((row, v) => {
          if (row[position]) audio.hit(v, next);
        });
        const current = position;
        cursor = window.setTimeout(
          () => setStep(current),
          (next - ctx.currentTime) * 1000,
        );
        next += 15 / bpm;
        position = (position + 1) % 16;
      }
    }, 20);
    return () => {
      clearInterval(timer);
      clearTimeout(cursor);
      void ctx.close();
    };
  }, [playing]);
  function toggle(voice: number, i: number) {
    setRows(
      rows.map((row, v) =>
        voice === v ? row.map((on, j) => (j === i ? !on : on)) : row,
      ),
    );
  }
  const empty = !rows.some((row) => row.some(Boolean));
  return (
    <main className="beat">
      <header>
        <Back />
        <span>16-STEP DRUM MACHINE</span>
      </header>
      <div className="record">
        <h1>Phase 16</h1>
        <i className={playing ? "spin" : ""} />
      </div>
      <div className="mixer">
        <button
          className="play"
          onClick={() => {
            setPlaying(!playing);
            setStep(-1);
          }}
        >
          {playing ? (
            <>
              <Square />
              Stop
            </>
          ) : (
            <>
              <Play />
              Play
            </>
          )}
        </button>
        <label>
          {bpm} BPM
          <input
            aria-label="BPM"
            type="range"
            min="65"
            max="175"
            value={bpm}
            onChange={(e) => setBpm(+e.target.value)}
          />
        </label>
        <div>
          {["House", "Break", "Pulse"].map((name, i) => (
            <button key={name} onClick={() => setRows(pattern(i))}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {error && <p role="alert">브라우저의 오디오 재생 권한을 확인하세요.</p>}
      <div className="pads">
        {voices.map((name, v) => (
          <div key={name}>
            <span>{name}</span>
            {rows[v].map((on, i) => (
              <button
                key={i}
                aria-pressed={on}
                aria-label={name + " " + (i + 1)}
                className={step === i ? "now" : ""}
                onClick={() => toggle(v, i)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="export">
        <p>칸을 눌러 비트를 편집하세요. 한 마디가 반복됩니다.</p>
        <button
          disabled={empty}
          onClick={() => setRows(rows.map((row) => row.map(() => false)))}
        >
          모두 지우기
        </button>
        <button disabled={empty} onClick={() => exportBeat(rows, bpm)}>
          WAV 저장 <Download size={17} />
        </button>
      </div>
    </main>
  );
}
