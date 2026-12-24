import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[60vh] place-content-center py-24 text-center">
      <p className="font-mono text-[13px] text-faint">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-mute">The work is all on the home page.</p>
      <Link href="/#work" className="mx-auto mt-8 inline-flex min-h-12 items-center rounded-xl bg-ink px-6 font-semibold text-bg">
        See the work
      </Link>
    </section>
  );
}
