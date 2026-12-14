"use client";

import Lenis from "lenis";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<string, number>());
  // Use a separate position for each visit, including same-page anchors.
  useLayoutEffect(() => {
    if (!window.navigation?.currentEntry) return;
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const wrapper = viewport.current!;
    const page = content.current!;
    const entry = window.navigation?.currentEntry;
    const restore = entry ? positions.current.get(entry.key) : undefined;
    const anchor = document.getElementById(location.hash.slice(1));
    if (restore !== undefined || !anchor) {
      wrapper.scrollTo({ top: restore ?? 0, behavior: "instant" });
    } else {
      anchor.scrollIntoView({ behavior: "instant" });
    }

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;
    function update() {
      lenis?.destroy();
      lenis = motion.matches
        ? new Lenis({
            wrapper,
            content: page,
            autoRaf: true,
            smoothWheel: true,
            wheelMultiplier: 0.825,
            lerp: 0.072,
            syncTouch: true,
            touchMultiplier: 1.25,
            touchInertiaExponent: 1.4,
            overscroll: false,
            // Leave pinch zoom and panning a zoomed document to the browser.
            virtualScroll: ({ event }) =>
              !("touches" in event) ||
              (event.touches.length < 2 &&
                (window.visualViewport?.scale ?? 1) <= 1),
            stopInertiaOnNavigate: true,
            prevent: (node) =>
              node.matches("textarea, select, input, dialog[open]"),
          })
        : undefined;
    }

    function save() {
      const key = window.navigation?.currentEntry?.key;
      if (key) positions.current.set(key, wrapper.scrollTop);
    }
    update();
    wrapper.addEventListener("scroll", save, { passive: true });
    motion.addEventListener("change", update);
    return () => {
      wrapper.removeEventListener("scroll", save);
      motion.removeEventListener("change", update);
      lenis?.destroy();
    };
  }, [pathname]);

  return (
    <div className="siteFrame">
      <div
        className="scrollViewport"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="페이지 콘텐츠"
      >
        <div className="scrollContent" ref={content}>
          {children}
        </div>
      </div>
    </div>
  );
}
