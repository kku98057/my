"use client";
import { useState } from "react";
import { Download } from "lucide-react";

function duration(seconds: number) {
  const t = Math.round(seconds);
  const pad = (v: number) => String(v).padStart(2, "0");
  return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60]
    .map(pad)
    .join(":");
}

const courses = [
  ["5K", 5],
  ["10K", 10],
  ["Half", 21.0975],
  ["Full", 42.195],
] as const;

export default function Planner() {
  const [km, setKm] = useState<number>(10);
  const [time, setTime] = useState(["0", "50", "00"]);
  const seconds = +time[0] * 3600 + +time[1] * 60 + +time[2];
  const valid =
    time.every((t, i) => /^\d{1,2}$/.test(t) && +t < (i === 0 ? 24 : 60)) &&
    seconds > 0;
  const pace = seconds / km;
  const splits = Array.from({ length: Math.ceil(km) }, (_, i) => {
    const dist = Math.min(i + 1, km);
    return [dist, duration(dist * pace)];
  });
  const csv =
    "거리 (km),누적 시간\r\n" + splits.map((row) => row.join(",")).join("\r\n");
  return (
    <section className="planner">
      <h2>Pace planner</h2>
      <fieldset>
        <legend>목표 거리</legend>
        {courses.map(([label, d]) => (
          <button key={label} aria-pressed={km === d} onClick={() => setKm(d)}>
            {label}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>목표 완주 시간</legend>
        {["시간", "분", "초"].map((unit, i) => (
          <label key={unit}>
            <input
              aria-label={unit}
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={time[i]}
              onFocus={(e) => e.target.select()}
              onChange={(e) =>
                setTime(time.map((v, j) => (i === j ? e.target.value : v)))
              }
            />
            {unit}
          </label>
        ))}
      </fieldset>
      {valid ? (
        <>
          <output aria-live="polite">
            <small>평균 페이스　/　{km} km</small>
            <strong>
              {Math.floor(Math.round(pace) / 60)}′
              {String(Math.round(pace) % 60).padStart(2, "0")}″
            </strong>{" "}
            / km
          </output>
          <div className="splitHead">
            <h3>구간별 누적 시간</h3>
            <a
              download={`night-shift-${km}km.csv`}
              href={
                "data:text/csv;charset=utf-8,%EF%BB%BF" +
                encodeURIComponent(csv)
              }
            >
              CSV 저장 <Download size={16} />
            </a>
          </div>
          <ol>
            {splits.map(([d, t]) => (
              <li key={d}>
                <span>{d} km</span>
                {t}
              </li>
            ))}
          </ol>
        </>
      ) : (
        <p role="alert">
          시간은 0~23, 분과 초는 0~59 사이의 숫자로 입력하세요. 전체 시간은
          0초보다 길어야 합니다.
        </p>
      )}
    </section>
  );
}
