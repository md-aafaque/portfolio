import Image from "next/image";
import type { Shot } from "@/content/projects";

/** A screenshot in a window frame, lit from behind in the project's colour. */
export default function Frame({
  shot,
  color,
  sizes,
  priority = false,
  glow = true,
  className = "",
}: {
  shot: Shot;
  color: string;
  sizes: string;
  priority?: boolean;
  glow?: boolean;
  className?: string;
}) {
  return (
    <figure className={`relative ${className}`}>
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-8 rounded-[40px] opacity-70 blur-3xl"
          style={{ background: `radial-gradient(55% 55% at 50% 50%, ${color}40, transparent 72%)` }}
        />
      )}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-raised shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.03] px-3 py-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          sizes={sizes}
          priority={priority}
          unoptimized={shot.src.endsWith(".gif")}
          className="block h-auto w-full"
        />
      </div>
    </figure>
  );
}
