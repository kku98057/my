"use client";

import { ArrowUpRight } from "lucide-react";
import type { PointerEvent, ReactNode } from "react";

export default function Tilt({ children }: { children: ReactNode }) {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const el = e.currentTarget,
      rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width,
      y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--ax", (0.5 - y) * 9 + "deg");
    el.style.setProperty("--ay", (x - 0.5) * 11 + "deg");
    el.style.setProperty("--px", Math.round(100 * x) + "%");
    el.style.setProperty("--py", Math.round(100 * y) + "%");
  }
  return (
    <div className="tilt" onPointerMove={move}>
      {children}
      <span className="follow" aria-hidden="true">
        <ArrowUpRight size={31} />
      </span>
    </div>
  );
}
