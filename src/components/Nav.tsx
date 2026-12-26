import Link from "next/link";
import { GitHub } from "@/components/icons";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/content/profile";

const items = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#resume", label: "Resume" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bg/75 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center gap-2 sm:gap-6" aria-label="Main">
        <Link href="/" className="group flex items-center gap-3 font-display text-[15px] font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-bold text-bg transition-transform group-hover:-rotate-6">
            MA
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <ul className="ml-auto flex items-center gap-1 text-[14px] text-mute">
          {items.map((i) => (
            <li key={i.href} className={i.label === "Skills" ? "hidden md:block" : i.label === "Resume" ? "hidden min-[400px]:block" : undefined}>
              <Link href={i.href} className="rounded-lg px-2 py-2 transition-colors sm:px-3 hover:bg-hover hover:text-ink">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.github}
            className="grid size-9 place-items-center rounded-lg border border-line text-mute transition-colors hover:border-edge hover:text-ink sm:size-10"
            aria-label="GitHub profile"
          >
            <GitHub />
          </a>
        </div>
      </nav>
    </header>
  );
}
