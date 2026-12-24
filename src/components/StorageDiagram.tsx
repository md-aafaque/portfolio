/** How Imaginary Storage fits together, drawn because the project has no screenshots. */
export default function StorageDiagram({ color }: { color: string }) {
  const box = "fill-[#17171c] stroke-white/15";
  return (
    <figure className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 rounded-[40px] opacity-70 blur-3xl"
        style={{ background: `radial-gradient(55% 55% at 50% 50%, ${color}40, transparent 72%)` }}
      />
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label="Architecture: the React app uploads in chunks to a C server that forks per request, checks Linux PAM and POSIX ACLs, writes to disk and archives to AWS Glacier"
        className="relative w-full rounded-xl border border-white/10 bg-[#111115]"
      >
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill={color} />
          </marker>
        </defs>
        <g fontFamily="var(--font-jetbrains), monospace" fontSize="12" fill="#a3a3ae">
          <rect x="24" y="40" width="168" height="96" rx="12" className={box} />
          <text x="40" y="70" fill="#f2f2f5" fontSize="14" fontWeight="600">React 19 app</text>
          <text x="40" y="94">Redux Toolkit</text>
          <text x="40" y="114">chunked uploads</text>

          <rect x="236" y="28" width="184" height="120" rx="12" fill={`${color}14`} stroke={color} />
          <text x="252" y="58" fill="#f2f2f5" fontSize="14" fontWeight="600">C server</text>
          <text x="252" y="82">fork per request</text>
          <text x="252" y="102">SHA-256 per chunk</text>
          <text x="252" y="122">resume after drops</text>

          <rect x="464" y="28" width="152" height="54" rx="12" className={box} />
          <text x="480" y="60" fill="#f2f2f5">Linux PAM</text>
          <rect x="464" y="94" width="152" height="54" rx="12" className={box} />
          <text x="480" y="126" fill="#f2f2f5">POSIX ACLs</text>

          <rect x="236" y="216" width="184" height="72" rx="12" className={box} />
          <text x="252" y="246" fill="#f2f2f5" fontSize="14" fontWeight="600">Disk</text>
          <text x="252" y="268">files, trash, mounts</text>

          <rect x="464" y="216" width="152" height="72" rx="12" className={box} />
          <text x="480" y="246" fill="#f2f2f5" fontSize="14" fontWeight="600">AWS Glacier</text>
          <text x="480" y="268">archival lifecycle</text>

          <g stroke={color} strokeWidth="1.6" fill="none" markerEnd="url(#arr)">
            <path d="M192 88h40" />
            <path d="M420 55h40" />
            <path d="M420 121h40" />
            <path d="M328 148v64" />
            <path d="M420 252h40" />
          </g>
          <text x="24" y="340" fill="#71717d">authentication: PAM · authorisation: ACLs · roles per file</text>
        </g>
      </svg>
    </figure>
  );
}
