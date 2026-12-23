import {
  COST_BREAKDOWN,
  DIMENSIONS,
  MATERIALS,
  PREMIUM_POINTS,
  UNIT_ECONOMICS,
  type PopTone,
} from '../config/siteConfig';

const MATERIAL_HEADER: Record<PopTone, { bg: string; metric: string; label: string }> = {
  sun: { bg: 'bg-pop-sun', metric: 'text-ink', label: 'text-ink/80' },
  cobalt: { bg: 'bg-pop-cobalt', metric: 'text-white', label: 'text-white/85' },
  mint: { bg: 'bg-pop-mint', metric: 'text-ink', label: 'text-ink/80' },
  coral: { bg: 'bg-pop-coral', metric: 'text-ink', label: 'text-ink/85' },
  black: { bg: 'bg-ink', metric: 'text-white', label: 'text-white/80' },
};

export function SpecsSection() {
  return (
    <section id="specs" className="border-t-2 border-ink bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-pop-cobalt">Specs, materials &amp; unit cost</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built like gear, priced like a tote
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Exact Matte Black SmartCarry dimensions, real materials, and transparent manufacturing
            costs showing why it beats flimsy ₹150 cloth bags.
          </p>
        </div>

        {/* Dimensions + Orthographic Schematic */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-surface-soft p-6 sm:p-8 lg:col-span-6 pop-shadow">
            <div>
              <p className="font-mono text-xs font-medium text-ink-muted">
                Top-down zone blueprint · Outer 42 × 24 × 33 cm
              </p>

              {/* Crisp SVG Dimension Schematic */}
              <svg
                viewBox="0 0 460 230"
                className="mt-5 w-full h-auto"
                role="img"
                aria-label="SmartCarry dimension schematic showing 42 cm width, 24 cm depth, 33 cm height, and 3 interior bays: 14 cm thermal pod, 19 cm dry bay, and dual bottle sleeves"
              >
                {/* Top width arrow */}
                <line x1="36" y1="22" x2="388" y2="22" stroke="#111317" strokeWidth="2" />
                <line x1="36" y1="14" x2="36" y2="30" stroke="#111317" strokeWidth="2" />
                <line x1="388" y1="14" x2="388" y2="30" stroke="#111317" strokeWidth="2" />
                <rect x="174" y="8" width="76" height="24" rx="4" fill="#facc15" stroke="#111317" strokeWidth="2" />
                <text x="212" y="24" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  42 cm
                </text>

                {/* Main bag outline */}
                <rect x="36" y="42" width="352" height="156" rx="10" fill="#111317" stroke="#111317" strokeWidth="2.5" />

                {/* Left: Thermal Pod (14 cm) */}
                <rect x="48" y="54" width="102" height="132" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                <text x="99" y="106" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Thermal
                </text>
                <text x="99" y="122" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Pod
                </text>
                <text x="99" y="142" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
                  14 cm · 7 L
                </text>

                {/* Center: Dry Bread Bay (19 cm) */}
                <rect x="160" y="54" width="136" height="132" rx="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
                <text x="228" y="106" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Dry Bread &amp;
                </text>
                <text x="228" y="122" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Grocery Bay
                </text>
                <text x="228" y="142" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
                  19 cm wide
                </text>

                {/* Right: Bottle Sleeves */}
                <rect x="306" y="54" width="70" height="132" rx="8" fill="#d1fae5" stroke="#10b981" strokeWidth="2" />
                <circle cx="341" cy="92" r="21" fill="#ffffff" stroke="#111317" strokeWidth="2" />
                <circle cx="341" cy="148" r="21" fill="#ffffff" stroke="#111317" strokeWidth="2" />
                <text x="341" y="96" textAnchor="middle" fill="#111317" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  1 L
                </text>
                <text x="341" y="152" textAnchor="middle" fill="#111317" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  1 L
                </text>

                {/* Right depth arrow */}
                <line x1="406" y1="42" x2="406" y2="198" stroke="#111317" strokeWidth="2" />
                <line x1="398" y1="42" x2="414" y2="42" stroke="#111317" strokeWidth="2" />
                <line x1="398" y1="198" x2="414" y2="198" stroke="#111317" strokeWidth="2" />
                <rect x="394" y="106" width="58" height="24" rx="4" fill="#10b981" stroke="#111317" strokeWidth="2" />
                <text x="423" y="122" textAnchor="middle" fill="#111317" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  24 cm
                </text>

                {/* Bottom height & capacity callout */}
                <text x="212" y="220" textAnchor="middle" fill="#4b5563" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Standing Height: 33 cm · Capacity: ~33 Liters · Max Load: 12 kg
                </text>
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t-2 border-ink/10 pt-5 sm:grid-cols-3">
              {DIMENSIONS.map((dim) => (
                <div key={dim.label}>
                  <p className="text-[11px] font-medium text-ink-subtle">{dim.label}</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                    {dim.value}
                  </p>
                  <p className="text-[11px] text-ink-muted">{dim.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Manufacturing Cost Breakdown */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-white lg:col-span-6 pop-shadow">
            <div>
              <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-ink px-6 py-4 text-white">
                <div>
                  <p className="text-xs font-semibold text-pop-sun">Manufacturing cost</p>
                  <h3 className="font-display text-lg font-bold">
                    ₹{UNIT_ECONOMICS.totalCost} per bag
                  </h3>
                </div>
                <span className="font-mono text-xs text-white/70 text-right">
                  {UNIT_ECONOMICS.batchNote}
                </span>
              </div>

              <div className="divide-y divide-hairline px-6">
                {COST_BREAKDOWN.map((row) => (
                  <div
                    key={row.item}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm"
                  >
                    <span className="text-ink-muted">{row.item}</span>
                    <span className="font-mono font-medium text-ink tabular-nums shrink-0">
                      ₹{row.cost}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 py-4 font-display text-base font-bold text-ink">
                  <span>Total estimated build cost</span>
                  <span className="font-mono tabular-nums">₹{UNIT_ECONOMICS.totalCost}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x-2 divide-ink border-t-2 border-ink bg-pop-sun-soft">
              {UNIT_ECONOMICS.tiers.map((tier) => (
                <div key={tier.label} className="px-4 py-4 text-center">
                  <p className="text-[11px] font-semibold text-ink/75">{tier.label}</p>
                  <p className="mt-0.5 font-mono text-base font-bold text-ink tabular-nums">
                    ₹{tier.price}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-emerald-800 tabular-nums">
                    +₹{tier.margin} ({tier.pct})
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Materials Used — Punchy Hardware Spec Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIALS.map((mat) => {
            const header = MATERIAL_HEADER[mat.tone];
            return (
              <div
                key={mat.part}
                className="pop-card flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-white"
              >
                <div
                  className={`flex items-baseline justify-between gap-2 border-b-2 border-ink px-5 py-4 ${header.bg}`}
                >
                  <span
                    className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${header.metric}`}
                  >
                    {mat.metric}
                  </span>
                  <span className={`font-mono text-[11px] font-medium ${header.label}`}>
                    {mat.part}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold tracking-tight text-ink">
                    {mat.material}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-ink-muted">{mat.why}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why SmartCarry Is Premium */}
        <div className="mt-10 rounded-2xl border-2 border-ink bg-ink p-7 text-white sm:p-9 pop-shadow">
          <p className="text-xs font-semibold text-pop-sun">Why it feels premium</p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
            Engineered to outlast cheap totes
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {PREMIUM_POINTS.map((point, idx) => (
              <div key={point.title}>
                <span className="font-mono text-xs text-pop-sun tabular-nums">0{idx + 1}</span>
                <h4 className="mt-1 font-display text-base font-bold text-white">{point.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
