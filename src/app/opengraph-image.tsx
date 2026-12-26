import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.role}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#09090b",
          color: "#f2f2f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="76" height="76" viewBox="0 0 48 48">
            <path
              d="M4 44L14 8L24 44L34 8L44 44M27.33 32H40.67"
              fill="none"
              stroke="#f2f2f5"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="34" cy="8" r="6" fill="#22c1d6" />
          </svg>
          <div style={{ display: "flex", gap: 12 }}>
            {projects.slice(0, 6).map((p) => (
              <div key={p.slug} style={{ width: 56, height: 8, borderRadius: 4, background: p.color }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#a3a3ae" }}>{`${profile.name} · ${profile.role}`}</div>
          <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.08, marginTop: 22, letterSpacing: -1 }}>{profile.headline}</div>
        </div>
        <div style={{ fontSize: 26, color: "#71717d" }}>aafaque.vercel.app</div>
      </div>
    ),
    size,
  );
}
