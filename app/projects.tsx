import { applications } from "./needs";
import { basePath } from "./paths";
import Tilt from "./tilt";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Project } from "./portfolio";

export function Artwork({ item }: { item: Project }) {
  return (
    <Tilt>
      <div className="cover" aria-hidden="true">
        <Image
          src={basePath + "/" + item.cover + ".webp"}
          fill
          loading="eager"
          sizes="(max-width:700px) 94vw,45vw"
          alt=""
        />
        {item.slug === "stillform" && <span>Stillform</span>}
        {item.slug === "nightshift" && (
          <span>
            NIGHT
            <br />
            SHIFT
          </span>
        )}
      </div>
    </Tilt>
  );
}

export function Projects({ items }: { items: Project[] }) {
  return (
    <div className="works">
      {items.map((p) => (
        <Link
          key={p.slug}
          className={"project " + p.slug}
          href={"/work/" + p.slug}
        >
          <Artwork item={p} />
          <div className="projectLine">
            <h3>{p.name}</h3>
            <ArrowUpRight />
          </div>
          <p>{applications[p.slug].goal}</p>
          <small>{p.roles}</small>
        </Link>
      ))}
    </div>
  );
}
