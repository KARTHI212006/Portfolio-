/**
 * Concept diagram for the Smart Irrigation System.
 * Shows only the verified workflow (soil moisture sensing → automation logic → irrigation).
 * Deliberately a diagram, not an image that could be mistaken for a prototype photograph.
 */
const nodes = [
  { x: 60, label: "Soil moisture", sub: "sensor reading" },
  { x: 260, label: "Automation", sub: "logic decides" },
  { x: 460, label: "Irrigation", sub: "water on / off" },
];

export default function IrrigationDiagram() {
  return (
    <figure className="persp relative flex h-full w-full flex-col justify-center overflow-hidden bg-raised p-6">
      <div aria-hidden className="horizon !inset-x-[-10%] !-bottom-[30%] !h-full opacity-50" />
      <svg
        viewBox="0 0 600 260"
        role="img"
        aria-labelledby="irr-title"
        className="relative mx-auto hidden w-full max-w-xl sm:block"
      >
        <title id="irr-title">
          Concept diagram: a soil moisture sensor reading feeds automation logic, which switches irrigation on or off;
          watering raises the soil moisture again.
        </title>
        <defs>
          <marker id="irr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="#C8F135" />
          </marker>
        </defs>

        {/* forward flow */}
        <path d="M152 110 H254" stroke="#C8F135" strokeWidth="1.5" markerEnd="url(#irr-arrow)" />
        <path d="M352 110 H454" stroke="#C8F135" strokeWidth="1.5" markerEnd="url(#irr-arrow)" />
        {/* feedback loop */}
        <path
          d="M506 150 V210 H106 V156"
          fill="none"
          stroke="#8A8D96"
          strokeWidth="1.2"
          strokeDasharray="5 6"
          markerEnd="url(#irr-arrow)"
        />
        <text x="310" y="238" textAnchor="middle" fill="#8A8D96" fontFamily="var(--font-geist-mono)" fontSize="12">
          moisture restored → next reading
        </text>

        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x} y="70" width="92" height="80" rx="14" fill="#0B0C0F" stroke="#2B2F37" />
            <circle cx={n.x + 46} cy="96" r="5" fill="#C8F135" />
            <text x={n.x + 46} y="122" textAnchor="middle" fill="#ECEAE4" fontFamily="var(--font-geist-sans)" fontSize="12.5">
              {n.label}
            </text>
            <text x={n.x + 46} y="138" textAnchor="middle" fill="#8A8D96" fontFamily="var(--font-geist-mono)" fontSize="10">
              {n.sub}
            </text>
          </g>
        ))}
      </svg>
      {/* Phones: same flow, stacked vertically so the labels stay readable. */}
      <ol aria-label="Concept diagram of the irrigation workflow" className="relative mx-auto flex flex-col items-center gap-2 sm:hidden">
        {nodes.map((n, i) => (
          <li key={n.label} className="flex flex-col items-center gap-2">
            <span className="flex w-52 items-center gap-3 rounded-xl border border-edge-strong bg-base px-4 py-3">
              <span className="h-2 w-2 shrink-0 rounded-full bg-signal" />
              <span>
                <span className="block text-sm">{n.label}</span>
                <span className="block font-mono text-[11px] text-faint">{n.sub}</span>
              </span>
            </span>
            {i < nodes.length - 1 && <span className="text-signal">↓</span>}
          </li>
        ))}
        <li className="pt-1 font-mono text-[11px] text-faint">↑ moisture restored → next reading</li>
      </ol>
      <figcaption className="tag relative mt-4 text-center">Concept diagram · not a prototype photo</figcaption>
    </figure>
  );
}
