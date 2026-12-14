import { basePath } from "../paths";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { guides } from "./guides";

export default function GuideList() {
  return (
    <div className="guidesList">
      {guides.map((guide, i) => (
        <Link
          href={"/guides/" + guide.slug}
          key={guide.slug}
          className={"guideTile guide-" + guide.slug}
        >
          <div>
            <Image
              src={basePath + "/" + guide.cover + ".webp"}
              fill
              alt=""
              sizes="(max-width:740px) 90vw,44vw"
            />
          </div>
          <span>
            0{i + 1}　/　{guide.label}
          </span>
          <h3>
            {guide.title} <ArrowUpRight aria-hidden="true" />
          </h3>
        </Link>
      ))}
    </div>
  );
}
