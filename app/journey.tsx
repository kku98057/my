"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "./portfolio";
import { findNeed, type Need } from "./needs";
import { isPages } from "./paths";

type Plan = {
  project?: string;
  goal?: string;
  extras: number[];
  quoted?: boolean;
};
const initial: Plan = { extras: [] };
const Journey = createContext<{ plan: Plan; choose: (plan: Plan) => void }>({
  plan: initial,
  choose: () => {},
});
export function JourneyProvider({ children }: { children: ReactNode }) {
  const [plan, choose] = useState<Plan>(initial);
  return (
    <Journey.Provider value={{ plan, choose }}>{children}</Journey.Provider>
  );
}
export const usePlan = () => useContext(Journey);

// A temporary, anonymous step history for the GitHub Pages preview.
export function trace(step: string) {
  if (!isPages) return;
  try {
    const path = (sessionStorage.getItem("fluxform-steps") || "")
      .split("|")
      .filter(Boolean);
    if (path.at(-1) !== step) path.push(step);
    sessionStorage.setItem("fluxform-steps", path.slice(-12).join("|"));
  } catch {
    /* Private browsing can disable storage. */
  }
}
export function contactUrl(plan: Plan, project?: string, area?: string) {
  const item = projects.find(
    (p) =>
      p.slug === (project || plan.project) && (!area || p.areas.includes(area)),
  );
  const current = findNeed(plan.goal);
  const need =
    current &&
    (!area || current.service === area) &&
    (!item || item.areas.includes(current.service))
      ? current
      : undefined;
  const q = new URLSearchParams();
  const service = area || need?.service || item?.areas[0];
  if (service) q.set("service", service);
  if (item) q.set("project", item.slug);
  if (need) {
    q.set("goal", need.id);
    if (plan.quoted) {
      q.set("estimate", "1");
      for (const i of plan.extras) q.append("extra", String(i));
    }
  }
  return q.size ? "/contact?" + q : "/contact";
}
export function useContactUrl(area?: string) {
  const { plan } = usePlan();
  const path = usePathname().split("/").filter(Boolean);
  const slug = path[0] === "work" ? path[1] : path[0];
  return contactUrl(
    plan,
    projects.some((p) => p.slug === slug) ? slug : undefined,
    area,
  );
}
export function Inquiry({
  className,
  children,
  service,
}: {
  service?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link className={className} href={useContactUrl(service)}>
      {children}
    </Link>
  );
}

export function SelectEstimate({
  need,
  children,
}: {
  need: Need;
  children: ReactNode;
}) {
  const { choose, plan } = usePlan();
  return (
    <a
      className="textAction"
      href="#estimate"
      onClick={() => {
        choose({
          project: need.project,
          goal: need.id,
          extras: plan.goal === need.id ? plan.extras : [],
          quoted: true,
        });
        trace("견적 확인");
      }}
    >
      {children}
    </a>
  );
}

export function FloatingInquiry() {
  const [visible, setVisible] = useState(false);
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const main = mark.current?.closest("main");
    if (!main) return;
    const start = main.querySelector(".flight, .topbar");
    const end = main.querySelector("footer");
    if (!start || !end) return;
    const visibleSections = new Set<Element>([start]);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      }
      setVisible(visibleSections.size === 0);
    });
    observer.observe(start);
    observer.observe(end);
    main
      .querySelectorAll("#matchResult, .estimate, .caseFit, .related")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <span hidden ref={mark} />
      {visible && (
        <Inquiry className="floatingInquiry">
          문의하기 <ArrowUpRight size={18} />
        </Inquiry>
      )}
    </>
  );
}
