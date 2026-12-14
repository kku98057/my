"use client";
import { useState } from "react";
import { disciplines, projects } from "../portfolio";
import { Projects } from "../projects";

export default function Filter() {
  const [filter, setFilter] = useState("all");
  const visible =
    filter === "all"
      ? projects
      : projects.filter((p) => p.areas.includes(filter));
  return (
    <>
      <div className="filters" role="group" aria-label="작업 분야">
        {[{ id: "all", short: "All" }, ...disciplines].map(({ id, short }) => (
          <button
            key={id}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {short}
          </button>
        ))}
        <span aria-live="polite">{visible.length}개 프로젝트</span>
      </div>
      <Projects items={visible} />
    </>
  );
}
