import type { CSSProperties } from "react";
import Link from "next/link";
import Frame from "@/components/Frame";
import ScribeDiagram from "@/components/ScribeDiagram";
import StorageDiagram from "@/components/StorageDiagram";
import { ArrowRight, External } from "@/components/icons";
import type { Project } from "@/content/projects";

/** A featured project on the home page: big picture one side, the essentials the other. */
export default function ProjectFeature({ p, flip }: { p: Project; flip: boolean }) {
  const shot = p.shots[0];
  return (
    <article
      className="relative grid items-center gap-10 overflow-hidden rounded-3xl border border-line p-6 sm:p-8 md:grid-cols-12 md:gap-12 md:p-12"
      style={
        {
          "--accent": p.color,
          background: `radial-gradient(900px 480px at ${flip ? "100%" : "0%"} 0%, ${p.color}1c, transparent 62%), var(--color-surface)`,
        } as CSSProperties
      }
    >
      <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        {shot ? (
          <Frame shot={shot} color={p.color} sizes="(min-width: 1240px) 640px, (min-width: 768px) 56vw, 92vw" />
        ) : p.diagram === "scribe" ? (
          <ScribeDiagram color={p.color} caption={false} scroll={false} />
        ) : (
          <StorageDiagram color={p.color} />
        )}
      </div>
      <div className="md:col-span-5">
        <p className="tone flex items-center gap-2 font-mono text-[13px]">
          <span className="size-2 rounded-full" style={{ background: p.color, boxShadow: `0 0 12px ${p.color}` }} />
          {p.kicker}
        </p>
        <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-[40px] md:leading-[1.05]">{p.name}</h3>
        <p className="mt-4 text-[17px] leading-relaxed text-mute">{p.tagline}</p>
        {p.metrics.length > 0 && (
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
            {p.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="border-l-2 pl-4" style={{ borderColor: `${p.color}80` }}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="tone font-display text-2xl font-semibold">{m.value}</dd>
                <dd className="mt-1 text-[13.5px] leading-snug text-mute">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={`/work/${p.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-[15px] font-semibold text-[#09090b] transition-transform hover:-translate-y-0.5"
            style={{ background: p.color }}
          >
            Case study <ArrowRight />
          </Link>
          {p.links.slice(0, 2).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line px-4 text-[15px] text-mute transition-colors hover:border-edge hover:text-ink"
            >
              {l.label} <External />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
