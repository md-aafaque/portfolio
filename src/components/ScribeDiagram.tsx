/** How HealVance Scribe AI turns a consultation into a verified record the assistant can use. */
/** `scroll`: on phones keep the text readable and let the diagram scroll sideways inside its box. */
export default function ScribeDiagram({ color, caption = true, scroll = true }: { color: string; caption?: boolean; scroll?: boolean }) {
  const box = "fill-[#17171c] stroke-white/15";
  const title = { fill: "#f2f2f5", fontSize: 13.5, fontWeight: 600 } as const;
  return (
    <figure className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -inset-y-8 rounded-[40px] opacity-60 blur-3xl sm:-inset-8"
        style={{ background: `radial-gradient(55% 55% at 50% 50%, ${color}38, transparent 72%)` }}
      />
      <div className="relative overflow-x-auto rounded-xl border border-white/10 bg-[#111115]">
        <svg
          viewBox="0 0 720 404"
          role="img"
          aria-label="Pipeline: the consultation audio is transcribed with Whisper and the prescription read with PaddleOCR; an LLM turns both into a FHIR report saved as unverified; after the doctor verifies it, it is embedded into Milvus; the assistant searches that patient's verified reports to answer questions"
          className={scroll ? "block w-full min-w-[620px] sm:min-w-0" : "block w-full"}
        >
          <defs>
            <marker id="scribe-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill={color} />
            </marker>
          </defs>
          <g fontFamily="var(--font-jetbrains), monospace" fontSize="12" fill="#a3a3ae">
            <text x="16" y="26" fontSize="11" fill="#71717d">1 · process a consultation</text>
            <text x="16" y="192" fontSize="11" fill="#71717d">2 · verify, then index</text>
            <text x="16" y="312" fontSize="11" fill="#71717d">3 · ask the assistant</text>

            {/* 1: process */}
            <rect x="16" y="40" width="136" height="48" rx="10" className={box} />
            <text x="30" y="60" {...title}>Consultation</text>
            <text x="30" y="78">audio, to S3</text>
            <rect x="16" y="104" width="136" height="48" rx="10" className={box} />
            <text x="30" y="124" {...title}>Prescription</text>
            <text x="30" y="142">image, to S3</text>

            <rect x="180" y="40" width="152" height="48" rx="10" className={box} />
            <text x="194" y="60" {...title}>Whisper large</text>
            <text x="194" y="78">via Deepgram</text>
            <rect x="180" y="104" width="152" height="48" rx="10" className={box} />
            <text x="194" y="124" {...title}>PaddleOCR</text>
            <text x="194" y="142">model loaded once</text>

            <rect x="360" y="40" width="188" height="112" rx="10" className={box} />
            <text x="374" y="64" {...title}>LLM, JSON mode</text>
            <text x="374" y="84">fills a FHIR</text>
            <text x="374" y="100">DocumentReference:</text>
            <text x="374" y="116">17 clinical sections,</text>
            <text x="374" y="132">meds, allergies, plan</text>

            <rect x="568" y="58" width="138" height="76" rx="10" className={box} />
            <text x="582" y="82" {...title}>MongoDB</text>
            <text x="582" y="102">saved as</text>
            <text x="582" y="118">unverified</text>

            {/* 2: verify, then index (right to left) */}
            <rect x="568" y="204" width="138" height="64" rx="10" fill={`${color}14`} stroke={color} />
            <text x="582" y="228" {...title}>Doctor reviews</text>
            <text x="582" y="246">edits, then</text>
            <text x="582" y="261" fill={color}>verifies</text>

            <rect x="360" y="204" width="188" height="64" rx="10" className={box} />
            <text x="374" y="228" {...title}>Embedding</text>
            <text x="374" y="246">all-MiniLM-L6-v2</text>
            <text x="374" y="261">384 dimensions</text>

            <rect x="180" y="204" width="152" height="64" rx="10" className={box} />
            <text x="194" y="228" {...title}>Milvus</text>
            <text x="194" y="246">verified reports</text>
            <text x="194" y="261">per patient</text>

            {/* 3: ask */}
            <rect x="16" y="324" width="136" height="64" rx="10" className={box} />
            <text x="30" y="348" {...title}>Doctor asks</text>
            <text x="30" y="366">about a patient</text>

            <rect x="180" y="324" width="152" height="64" rx="10" className={box} />
            <text x="194" y="348" {...title}>Search</text>
            <text x="194" y="366">this patient's</text>
            <text x="194" y="381">records only</text>

            <rect x="360" y="324" width="188" height="64" rx="10" className={box} />
            <text x="374" y="348" {...title}>LLM answers</text>
            <text x="374" y="366">top 5 matches +</text>
            <text x="374" y="381">last 5 messages</text>

            <rect x="568" y="324" width="138" height="64" rx="10" className={box} />
            <text x="582" y="348" {...title}>Answer</text>
            <text x="582" y="366">grounded in</text>
            <text x="582" y="381">verified notes</text>

            <g stroke={color} strokeWidth="1.6" fill="none" markerEnd="url(#scribe-arr)">
              <path d="M152 64H178" />
              <path d="M152 128H178" />
              <path d="M332 64H358" />
              <path d="M332 128H358" />
              <path d="M548 96H566" />
              <path d="M637 134V202" />
              <path d="M568 236H550" />
              <path d="M360 236H334" />
              <path d="M256 268V322" />
              <path d="M152 356H178" />
              <path d="M332 356H358" />
              <path d="M548 356H566" />
            </g>
          </g>
        </svg>
      </div>
      {caption && (
        <figcaption className="relative mt-4 text-[14.5px] leading-relaxed text-faint">
          Only reports a doctor has verified are embedded, so the assistant never answers from an unchecked draft.
        </figcaption>
      )}
    </figure>
  );
}
