import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./common";
export default function End({ href = "/contact" }: { href?: string }) {
  return (
    <footer className="block">
      <div className="sectionLabel">프로젝트 문의</div>
      <Link className="talk" href={href}>
        Let’s talk <ArrowUpRight strokeWidth={1.4} />
      </Link>
      <div className="footerRow">
        <Brand />
        <span>© Fluxform Studio</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
