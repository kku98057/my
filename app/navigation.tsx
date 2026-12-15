"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Brand, Contact } from "./common";

export default function Navigation() {
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  return (
    <header
      className="topbar"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          setMenu(false);
          toggle.current?.focus();
        }
      }}
    >
      <Brand />
      <button
        className="menu"
        aria-label={menu ? "메뉴 닫기" : "메뉴 열기"}
        aria-expanded={menu}
        ref={toggle}
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
      <nav
        aria-label="주요 메뉴"
        className={menu ? "open" : ""}
        onClick={() => setMenu(false)}
      >
        {["Work", "Studio", "Services", "Guides"].map((label) => {
          const href = "/" + label.toLowerCase();
          return (
            <Link
              key={label}
              href={href}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          );
        })}
        <Link href="/#estimate" className="navEstimate">
          견적 보기
        </Link>
      </nav>
      <Contact />
    </header>
  );
}
