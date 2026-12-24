import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="wrap flex flex-col gap-3 py-10 text-[14px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}. Built with Next.js, deployed on Vercel.</p>
        <p className="flex gap-5">
          <a className="hover:text-ink" href={`mailto:${profile.email}`}>Email</a>
          <a className="hover:text-ink" href={profile.linkedin}>LinkedIn</a>
          <a className="hover:text-ink" href={profile.github}>GitHub</a>
          <a className="hover:text-ink" href="https://github.com/md-aafaque/portfolio">Site code</a>
        </p>
      </div>
    </footer>
  );
}
