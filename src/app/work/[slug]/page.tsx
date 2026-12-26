import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Frame from "@/components/Frame";
import ScribeDiagram from "@/components/ScribeDiagram";
import StorageDiagram from "@/components/StorageDiagram";
import { ArrowLeft, ArrowRight, External } from "@/components/icons";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const image = p.shots[0];
  return {
    title: p.name,
    description: p.tagline,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: p.name,
      description: p.tagline,
      images: image ? [{ url: image.src, width: image.w, height: image.h, alt: image.alt }] : undefined,
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const [hero, ...gallery] = p.shots;

  return (
    <article style={{ "--accent": p.color } as CSSProperties}>
      <header className="relative overflow-hidden border-b border-hairline">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(900px 520px at 15% 0%, ${p.color}24, transparent 66%)` }}
        />
        <div className="wrap relative pb-14 pt-8 md:pb-20 md:pt-12">
          <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 text-[14px] text-mute hover:text-ink">
            <ArrowLeft /> All work
          </Link>
          <p className="tone mt-8 flex items-center gap-2 font-mono text-[13px]">
            <span className="size-2 rounded-full" style={{ background: p.color, boxShadow: `0 0 12px ${p.color}` }} />
            {p.kicker} · {p.status}
          </p>
          <h1 className="mt-4 font-display text-[44px] font-semibold leading-none tracking-[-0.02em] sm:text-[64px] md:text-[76px]">
            {p.name}
          </h1>
          <p className="mt-6 max-w-[48ch] text-[19px] leading-relaxed text-mute sm:text-[21px]">{p.tagline}</p>
          {p.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className={
                  i === 0
                    ? "inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-[15px] font-semibold text-[#09090b] transition-transform hover:-translate-y-0.5"
                    : "inline-flex min-h-12 items-center gap-2 rounded-xl border border-line px-5 text-[15px] text-ink transition-colors hover:border-edge"
                }
                style={i === 0 ? { background: p.color } : undefined}
              >
                {l.label} <External />
              </a>
            ))}
          </div>
          )}
        </div>
      </header>

      <div className="wrap overflow-x-clip py-12 md:py-16">
        {hero ? (
          <Frame shot={hero} color={p.color} priority sizes="(min-width: 1240px) 1140px, 92vw" />
        ) : p.diagram === "scribe" ? (
          <div className="mx-auto max-w-[960px]">
            <ScribeDiagram color={p.color} />
          </div>
        ) : (
          <div className="mx-auto max-w-[860px]">
            <StorageDiagram color={p.color} />
          </div>
        )}
      </div>

      <div className="wrap grid gap-14 pb-20 md:pb-28 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <div className="grid gap-10 lg:sticky lg:top-24">
            {p.metrics.length > 0 && (
              <div>
                <h2 className="font-mono text-[13px] text-faint">At a glance</h2>
                <dl className="mt-5 grid gap-6">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="border-l-2 pl-4" style={{ borderColor: `${p.color}80` }}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="tone font-display text-[30px] font-semibold leading-none">
                        {m.value}
                      </dd>
                      <dd className="mt-2 text-[15px] leading-snug text-ink/85">{m.label}</dd>
                      {m.note && <dd className="mt-1.5 text-[13.5px] leading-snug text-faint">{m.note}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div>
              <h2 className="font-mono text-[13px] text-faint">Stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[14px] text-ink/90">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="grid min-w-0 content-start gap-16 lg:col-span-8 [&>*]:min-w-0">
          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">Overview</h2>
            <div className="mt-5 grid gap-4 text-[17px] leading-relaxed text-ink/85">
              {p.summary.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
            {p.note && (
              <p className="mt-6 rounded-xl border border-line bg-surface px-5 py-4 text-[15px] leading-relaxed text-mute">{p.note}</p>
            )}
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold tracking-tight">What I built</h2>
            <ul className="mt-6 grid gap-3.5 text-[16.5px] leading-relaxed text-ink/85">
              {p.built.map((b) => (
                <li key={b} className="relative pl-6">
                  <span aria-hidden className="absolute left-0 top-[0.62em] size-2 rounded-full" style={{ background: p.color }} />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          {p.walkthrough && (
            <section>
              <h2 className="font-display text-2xl font-semibold tracking-tight">{p.walkthrough.title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.walkthrough.intro}</p>
              <ol className="mt-8 grid gap-4">
                {p.walkthrough.stages.map((stage, i) => (
                  <li key={stage.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                    <div className="flex items-baseline gap-4">
                      <span className="tone font-mono text-[13px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-[19px] font-semibold leading-snug tracking-tight">{stage.title}</h3>
                    </div>
                    <p className="mt-3 text-[16px] leading-relaxed text-ink/80 sm:pl-[2.1rem]">{stage.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-2 sm:pl-[2.1rem]">
                      {stage.tech.map((t) => (
                        <li
                          key={t}
                          className="tone rounded-md border px-2.5 py-1 font-mono text-[12.5px]"
                          style={{ borderColor: `${p.color}40`, background: `${p.color}0d` }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {p.decisions.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold tracking-tight">Decisions that mattered</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.decisions.map((d) => (
                  <div key={d.title} className="rounded-2xl border border-line bg-surface p-6">
                    <h3 className="font-semibold">{d.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-mute">{d.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {gallery.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold tracking-tight">More screens</h2>
              <div className="mt-8 grid items-start gap-8 sm:grid-cols-2">
                {gallery.map((s) => (
                  <Frame key={s.src} shot={s} color={p.color} glow={false} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <nav aria-label="Next project" className="border-t border-hairline">
        <Link
          href={`/work/${next.slug}`}
          className="wrap group flex items-center justify-between gap-6 py-12 md:py-16"
        >
          <span>
            <span className="font-mono text-[13px] text-faint">Next project</span>
            <span className="tone mt-2 block font-display text-3xl font-semibold tracking-tight md:text-5xl" style={{ "--accent": next.color } as CSSProperties}>
              {next.name}
            </span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-transform group-hover:translate-x-1">
            <ArrowRight width={22} height={22} />
          </span>
        </Link>
      </nav>
    </article>
  );
}
