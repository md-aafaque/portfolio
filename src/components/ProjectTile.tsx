import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

/** A smaller project card for the "more work" grid. */
export default function ProjectTile({ p }: { p: Project }) {
  const shot = p.shots[0];
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-edge"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raised">
        {shot && (
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 92vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: p.color }} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center justify-between gap-3 font-mono text-[12.5px] text-faint">
          <span className="tone" style={{ "--accent": p.color } as CSSProperties}>{p.status}</span>
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mute">{p.tagline}</p>
        <p className="mt-4 text-[14px] font-medium text-ink/80 group-hover:text-ink">Read the case study →</p>
      </div>
    </Link>
  );
}
