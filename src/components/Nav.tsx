import Link from "next/link";
import { GitHub } from "@/components/icons";
import { profile } from "@/content/profile";

const items = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#resume", label: "Resume" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-bg/75 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center gap-6" aria-label="Main">
        <Link href="/" className="group flex items-center gap-3 font-display text-[15px] font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-bold text-bg transition-transform group-hover:-rotate-6">
            MA
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <ul className="ml-auto flex items-center gap-1 text-[14px] text-mute">
          {items.map((i) => (
            <li key={i.href} className={i.label === "Skills" ? "hidden md:block" : undefined}>
              <Link href={i.href} className="rounded-lg px-3 py-2 transition-colors hover:bg-white/5 hover:text-ink">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={profile.github}
          className="grid size-10 place-items-center rounded-lg border border-line text-mute transition-colors hover:border-white/25 hover:text-ink"
          aria-label="GitHub profile"
        >
          <GitHub />
        </a>
      </nav>
    </header>
  );
}
