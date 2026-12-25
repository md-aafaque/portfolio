import Link from "next/link";
import Frame from "@/components/Frame";
import ProjectFeature from "@/components/ProjectFeature";
import ProjectTile from "@/components/ProjectTile";
import { ArrowRight, Download, GitHub, LinkedIn, Mail } from "@/components/icons";
import { education, experience, profile, resumes, skills } from "@/content/profile";
import { getProject, projects } from "@/content/projects";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const treeify = getProject("treeify")!;
  const niyya = getProject("niyyatrade")!;
  const fintrack = getProject("fintrack")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(700px 420px at 85% 10%, #f9731614, transparent 70%), radial-gradient(800px 500px at 10% 0%, #22c55e10, transparent 70%)",
          }}
        />
        <div className="wrap relative grid items-center gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
          <div className="lg:col-span-6">
            <p className="rise font-mono text-[13px] text-mute">
              {profile.name} · {profile.role}
            </p>
            <h1 className="rise rise-1 mt-5 font-display text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[46px] lg:text-[52px]">
              {profile.headline}
            </h1>
            <p className="rise rise-2 mt-6 max-w-[58ch] text-[17px] leading-relaxed text-mute sm:text-lg">{profile.intro}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ink px-6 text-[15px] font-semibold text-bg transition-transform hover:-translate-y-0.5"
              >
                See the work <ArrowRight />
              </a>
              <a
                href="#resume"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line px-5 text-[15px] font-medium text-ink transition-colors hover:border-white/30"
              >
                <Download /> Resume
              </a>
              <a
                href={profile.linkedin}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line px-4 text-[15px] text-mute transition-colors hover:border-white/30 hover:text-ink"
              >
                <LinkedIn /> LinkedIn
              </a>
            </div>
          </div>

          {/* Collage of real product screenshots */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto hidden aspect-[16/12] max-w-[620px] sm:block">
              <Frame
                shot={treeify.shots[0]}
                color={treeify.color}
                sizes="(min-width: 1024px) 380px, 60vw"
                priority
                glow={false}
                className="absolute left-0 top-[6%] w-[62%] -rotate-[5deg] opacity-90"
              />
              <Frame
                shot={fintrack.shots[0]}
                color={fintrack.color}
                sizes="(min-width: 1024px) 360px, 56vw"
                priority
                glow={false}
                className="absolute right-0 top-0 w-[58%] rotate-[4deg] opacity-90"
              />
              <Frame
                shot={niyya.shots[0]}
                color={niyya.color}
                sizes="(min-width: 1024px) 440px, 70vw"
                priority
                className="absolute bottom-0 left-[14%] z-10 w-[72%]"
              />
            </div>
            <Frame shot={niyya.shots[0]} color={niyya.color} sizes="92vw" priority className="sm:hidden" />
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section id="work" className="wrap scroll-mt-24 py-16 md:py-24">
        <SectionHead kicker="Selected work" title="Products and AI systems I've built" />
        <div className="mt-12 grid gap-8 md:gap-10">
          {featured.map((p, i) => (
            <ProjectFeature key={p.slug} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* More work */}
      <section className="wrap pb-16 md:pb-24">
        <SectionHead kicker="More work" title="Smaller builds" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((p) => (
            <ProjectTile key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-24 border-y border-white/[0.06] bg-surface">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Experience" title="Where I've worked" />
            <div className="mt-8 rounded-2xl border border-line bg-bg/60 p-5">
              <p className="font-mono text-[12.5px] text-faint">Education</p>
              <p className="mt-2 font-semibold">{education.school}</p>
              <p className="mt-1 text-[15px] text-mute">
                {education.degree} · {education.detail} · {education.period}
              </p>
            </div>
          </div>
          <ol className="grid gap-10 lg:col-span-8">
            {experience.map((e) => (
              <li key={e.company} className="relative border-l border-line pl-7">
                <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-ink" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{e.company}</h3>
                  <p className="font-mono text-[13px] text-faint">{e.period}</p>
                </div>
                <p className="mt-1 text-[15px] text-mute">
                  {e.role} · {e.place}
                </p>
                <ul className="mt-4 grid gap-2.5 text-[15.5px] leading-relaxed text-ink/85">
                  {e.points.map((pt) => (
                    <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-faint">
                      {pt}
                    </li>
                  ))}
                </ul>
                {"caseStudy" in e && e.caseStudy && (
                  <Link
                    href={e.caseStudy}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-[14.5px] font-medium text-ink transition-colors hover:border-white/30"
                  >
                    Read the case study <ArrowRight />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="wrap scroll-mt-24 py-16 md:py-24">
        <SectionHead kicker="Skills" title="What I work with" />
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-mono text-[13px] text-faint">{s.group}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span key={it} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-[14px] text-ink/90">
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Resume and contact */}
      <section id="resume" className="wrap scroll-mt-24 pb-20 md:pb-28">
        <div
          className="overflow-hidden rounded-3xl border border-line p-8 sm:p-12 md:p-16"
          style={{
            background:
              "radial-gradient(700px 360px at 100% 100%, #33ffa41a, transparent 70%), radial-gradient(700px 360px at 0% 0%, #3987e51a, transparent 70%), var(--color-surface)",
          }}
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[13px] text-mute">Hiring?</p>
              <h2 className="mt-3 font-display text-[34px] font-semibold leading-[1.05] tracking-tight sm:text-[46px]">
                Let&apos;s talk.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-mute">
                I&apos;m looking for SDE, full-stack and AI engineer roles at product companies and startups: remote, or in Dubai,
                Delhi NCR, Hyderabad or Bangalore.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ink px-6 text-[15px] font-semibold text-bg transition-transform hover:-translate-y-0.5"
                >
                  <Mail /> {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line px-5 text-[15px] text-ink transition-colors hover:border-white/30"
                >
                  <LinkedIn /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line px-5 text-[15px] text-ink transition-colors hover:border-white/30"
                >
                  <GitHub /> GitHub
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="font-mono text-[13px] text-mute">Resume (PDF, one page)</p>
              <ul className="mt-4 grid gap-3">
                {resumes.map((r) => (
                  <li key={r.href}>
                    <a
                      href={r.href}
                      className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-line bg-bg/60 px-5 transition-colors hover:border-white/30"
                    >
                      <span>
                        <span className="font-medium">{r.label}</span>
                        <span className="ml-2 text-[14px] text-faint">{r.region}</span>
                      </span>
                      <Download />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <p className="font-mono text-[13px] text-mute">{kicker}</p>
      <h2 className="mt-3 font-display text-[30px] font-semibold leading-[1.1] tracking-tight sm:text-[40px]">{title}</h2>
    </div>
  );
}
