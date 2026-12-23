import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  MessageSquareText,
  Minimize2,
  X,
} from 'lucide-react';
import {
  COMPARISON_ROWS,
  COST_BREAKDOWN,
  DIMENSIONS,
  FEATURES,
  IMAGE_SLOTS,
  MATERIALS,
  PREMIUM_POINTS,
  PRICE_LADDER,
  PROBLEMS,
  SELL_CHANNELS,
  SITE_CONFIG,
  UNIT_ECONOMICS,
  type PopTone,
} from '../config/siteConfig';

interface PitchDeckProps {
  onExit: () => void;
}

const TOTAL_SLIDES = 9;

const SLIDE_NOTES: string[] = [
  'Open strong: "Every evening millions of people walk home with squished bread and sore hands. Meet SmartCarry — one Matte Black bag that fixes it all."',
  'Ask the room: "Raise your hand if your grocery bag has ever tipped over or crushed bread." Pause 2 seconds, then walk through the 3 fails.',
  'Point to each photo: box-structured frame stands square, silver thermal pod isolates milk & ice cream, dual sleeves lock bottles upright, backpack straps go hands-free.',
  'Highlight specificity: 42 × 24 × 33 cm, 33 L volume, only 680 g empty, holds up to 12 kg safely, and folds flat to 7 cm beside a fridge.',
  'Explain why it is NOT a ₹150 cloth tote: 600D water-resistant polyester, 2.5 mm PP honey-board, 5 mm EPE + PEVA foil, and 38 mm box-X stitched webbing.',
  'Address bag inserts directly: inserts still leave you carrying a second cooler and feeling shoulder strain. SmartCarry solves all three in one shot.',
  'Own the math: ₹335 landed cost per bag at a 500-unit Indian batch gives 44.1% gross margin even at our ₹599 launch price — scaling to 58.1% at ₹799.',
  'Walk down the ladder: MRP ₹999 down to ₹599 for the first 50 buyers. Growth comes from society pop-ups, kirana tie-ups, and Give ₹100 / Get ₹100 referrals.',
  'Close with confidence: invite judges to explore smartcarry.pntr.dev and check @smartcarryofficial on YouTube. Thank the panel and credit Class 9A!',
];

const HEADER_STYLE: Record<PopTone, string> = {
  sun: 'bg-pop-sun text-ink',
  cobalt: 'bg-pop-cobalt text-white',
  mint: 'bg-pop-mint text-ink',
  coral: 'bg-pop-coral text-ink',
  black: 'bg-ink text-white',
};

const SOFT_BG: Record<PopTone, string> = {
  sun: 'bg-pop-sun-soft',
  cobalt: 'bg-pop-cobalt-soft',
  mint: 'bg-pop-mint-soft',
  coral: 'bg-pop-coral-soft',
  black: 'bg-ink text-white',
};

export function PitchDeck({ onExit }: PitchDeckProps) {
  const [slide, setSlide] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const next = useCallback(() => {
    setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
  }, []);

  const prev = useCallback(() => {
    setSlide((s) => Math.max(0, s - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'Home') {
        setSlide(0);
      } else if (e.key === 'End') {
        setSlide(TOTAL_SLIDES - 1);
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [next, prev, onExit, toggleFullscreen]);

  const progressPct = ((slide + 1) / TOTAL_SLIDES) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-surface-soft text-ink">
      {/* Slim Top Presenter Chrome */}
      <div className="flex h-12 shrink-0 items-center justify-between gap-4 border-b-2 border-ink bg-white px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-sm font-bold tracking-tight text-ink whitespace-nowrap">
            SmartCarry Deck
          </span>
          <span className="hidden sm:inline font-mono text-xs text-ink-subtle tabular-nums whitespace-nowrap">
            Slide {slide + 1} / {TOTAL_SLIDES}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              showNotes
                ? 'border-ink bg-pop-sun text-ink'
                : 'border-hairline bg-white text-ink-muted hover:text-ink'
            }`}
            title="Toggle speaker notes (N)"
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title="Fullscreen (F)"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-hairline bg-white text-ink-muted hover:text-ink cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-ink px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-pop-coral hover:text-ink cursor-pointer whitespace-nowrap"
          >
            Open site
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-7 flex items-center justify-center">
        <div className="w-full max-w-6xl rounded-2xl border-2 border-ink bg-white pop-shadow overflow-hidden">
          {/* Progress hairline */}
          <div className="h-1.5 w-full bg-surface-muted">
            <div
              className="h-full bg-pop-sun transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12 min-h-[480px] lg:min-h-[560px] flex flex-col justify-center">
            {/* SLIDE 1 — Cover */}
            {slide === 0 && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold text-pop-cobalt">
                    {SITE_CONFIG.team.school} · Sales Pitch
                  </p>
                  <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl">
                    {SITE_CONFIG.tagline}
                  </h1>
                  <p className="mt-4 text-base text-ink-muted sm:text-lg">
                    {SITE_CONFIG.subtitle}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
                    <span className="inline-flex items-center gap-2 text-ink">
                      <span className="inline-block h-5 w-5 rounded-md border-2 border-ink bg-ink" />
                      Matte Black only
                    </span>
                    <span className="text-ink-subtle">·</span>
                    <span className="font-mono text-ink tabular-nums">
                      Launch ₹{SITE_CONFIG.pricing.launch}
                    </span>
                    <span className="text-ink-subtle">·</span>
                    <span className="font-mono text-pop-cobalt">smartcarry.pntr.dev</span>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ink aspect-[4/3] pop-shadow-sm">
                    <img
                      src={IMAGE_SLOTS.hero.src}
                      alt={IMAGE_SLOTS.hero.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 2 — Why Normal Totes Fail */}
            {slide === 1 && (
              <div>
                <p className="text-xs font-semibold text-pop-coral">The problem</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Why normal grocery totes fail
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {PROBLEMS.map((p, idx) => (
                    <div
                      key={p.title}
                      className="rounded-2xl border-2 border-ink bg-ink p-7 text-white flex flex-col justify-between min-h-[240px]"
                    >
                      <span className="font-mono text-3xl font-bold text-pop-sun tabular-nums">
                        0{idx + 1}
                      </span>
                      <div className="mt-6">
                        <h3 className="font-display text-xl font-bold tracking-tight text-white">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/75">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 rounded-xl border-2 border-ink bg-pop-sun-soft px-5 py-3 text-sm font-semibold text-ink">
                  Every shopper feels at least one of these on their very next milk run.
                </p>
              </div>
            )}

            {/* SLIDE 3 — SmartCarry's 4 Fixes */}
            {slide === 2 && (
              <div>
                <p className="text-xs font-semibold text-pop-mint">The solution</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  SmartCarry&apos;s 4 fixes in one Matte Black bag
                </h2>
                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {FEATURES.map((f) => (
                    <div
                      key={f.id}
                      className="overflow-hidden rounded-2xl border-2 border-ink bg-white flex flex-col"
                    >
                      <div
                        className={`aspect-[4/3] overflow-hidden border-b-2 border-ink ${
                          f.imageSlot.fit === 'contain' ? 'bg-[#d4d4d4]' : 'bg-ink'
                        }`}
                      >
                        <img
                          src={f.imageSlot.src}
                          alt={f.imageSlot.alt}
                          className={`h-full w-full ${
                            f.imageSlot.fit === 'contain' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>
                      <div className={`p-4 flex-1 ${SOFT_BG[f.tone]}`}>
                        <span className="font-mono text-xs font-bold text-ink/70 tabular-nums">
                          {f.number}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-ink">
                          {f.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-ink/80">{f.tagline}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 4 — Exact Dimensions & Capacity */}
            {slide === 3 && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-pop-cobalt">Dimensions &amp; capacity</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Sized for a real Indian grocery run
                  </h2>
                  <div className="mt-6 rounded-2xl border-2 border-ink bg-surface-soft p-5">
                    <svg
                      viewBox="0 0 460 230"
                      className="w-full h-auto"
                      role="img"
                      aria-label="SmartCarry blueprint: 42 cm wide, 24 cm deep, 33 cm tall"
                    >
                      <line x1="36" y1="22" x2="388" y2="22" stroke="#111317" strokeWidth="2" />
                      <line x1="36" y1="14" x2="36" y2="30" stroke="#111317" strokeWidth="2" />
                      <line x1="388" y1="14" x2="388" y2="30" stroke="#111317" strokeWidth="2" />
                      <rect x="174" y="8" width="76" height="24" rx="4" fill="#facc15" stroke="#111317" strokeWidth="2" />
                      <text x="212" y="24" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                        42 cm
                      </text>
                      <rect x="36" y="42" width="352" height="156" rx="10" fill="#111317" stroke="#111317" strokeWidth="2.5" />
                      <rect x="48" y="54" width="102" height="132" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
                      <text x="99" y="110" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        Thermal Pod
                      </text>
                      <text x="99" y="130" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                        14 cm · 7 L
                      </text>
                      <rect x="160" y="54" width="136" height="132" rx="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
                      <text x="228" y="110" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                        Dry Bread Bay
                      </text>
                      <text x="228" y="130" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                        19 cm wide
                      </text>
                      <rect x="306" y="54" width="70" height="132" rx="8" fill="#d1fae5" stroke="#10b981" strokeWidth="2" />
                      <circle cx="341" cy="92" r="21" fill="#ffffff" stroke="#111317" strokeWidth="2" />
                      <circle cx="341" cy="148" r="21" fill="#ffffff" stroke="#111317" strokeWidth="2" />
                      <text x="341" y="96" textAnchor="middle" fill="#111317" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                        1 L
                      </text>
                      <text x="341" y="152" textAnchor="middle" fill="#111317" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                        1 L
                      </text>
                      <line x1="406" y1="42" x2="406" y2="198" stroke="#111317" strokeWidth="2" />
                      <line x1="398" y1="42" x2="414" y2="42" stroke="#111317" strokeWidth="2" />
                      <line x1="398" y1="198" x2="414" y2="198" stroke="#111317" strokeWidth="2" />
                      <rect x="394" y="106" width="58" height="24" rx="4" fill="#10b981" stroke="#111317" strokeWidth="2" />
                      <text x="423" y="122" textAnchor="middle" fill="#111317" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                        24 cm
                      </text>
                      <text x="212" y="220" textAnchor="middle" fill="#4b5563" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                        Height: 33 cm · Volume: ~33 L · Folded Flat: ~7 cm
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  {DIMENSIONS.map((d) => (
                    <div
                      key={d.label}
                      className="rounded-xl border-2 border-ink bg-white p-4"
                    >
                      <p className="text-[11px] font-medium text-ink-subtle">{d.label}</p>
                      <p className="mt-1 font-mono text-lg font-bold text-ink tabular-nums">
                        {d.value}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">{d.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 5 — Materials & Why It Feels Premium */}
            {slide === 4 && (
              <div>
                <p className="text-xs font-semibold text-pop-coral">Materials &amp; build</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Built like gear, not a disposable tote
                </h2>
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {MATERIALS.map((mat) => (
                    <div
                      key={mat.part}
                      className="overflow-hidden rounded-2xl border-2 border-ink bg-white"
                    >
                      <div className={`border-b-2 border-ink px-5 py-4 ${HEADER_STYLE[mat.tone]}`}>
                        <span className="font-mono text-2xl font-bold tabular-nums">
                          {mat.metric}
                        </span>
                        <span className="block text-[11px] font-medium opacity-85">
                          {mat.part}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-display text-sm font-bold text-ink">{mat.material}</h3>
                        <p className="mt-1 text-xs font-medium text-ink-muted">{mat.why}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border-2 border-ink bg-ink p-6 text-white sm:grid-cols-2 lg:grid-cols-4">
                  {PREMIUM_POINTS.map((pt, i) => (
                    <div key={pt.title}>
                      <span className="font-mono text-xs text-pop-sun tabular-nums">0{i + 1}</span>
                      <h4 className="mt-1 font-display text-sm font-bold text-white">{pt.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">{pt.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 6 — Beating the Competition */}
            {slide === 5 && (
              <div>
                <p className="text-xs font-semibold text-pop-mint">Competition</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  One bag beats every alternative
                </h2>
                <div className="mt-7 overflow-x-auto rounded-2xl border-2 border-ink">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-ink text-white">
                        <th className="px-5 py-3.5 font-display font-bold">Option</th>
                        <th className="px-5 py-3.5 font-display font-bold">Pros</th>
                        <th className="px-5 py-3.5 font-display font-bold">Cons</th>
                        <th className="px-5 py-3.5 font-display font-bold">Verdict</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {COMPARISON_ROWS.map((row) => (
                        <tr
                          key={row.option}
                          className={row.isWinner ? 'bg-pop-mint-soft font-semibold' : 'bg-white'}
                        >
                          <td className="px-5 py-3.5 font-display font-bold text-ink">
                            {row.option}
                          </td>
                          <td className="px-5 py-3.5 text-ink-muted">{row.pros}</td>
                          <td className="px-5 py-3.5 text-ink-muted">{row.cons}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            {row.isWinner ? (
                              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
                                <Check className="h-4 w-4" aria-hidden="true" />
                                {row.verdict}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                {row.verdict}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 rounded-xl border-2 border-ink bg-pop-sun-soft px-5 py-3.5 text-sm font-medium text-ink">
                  Bag inserts don&apos;t fix the real problem: you still juggle a separate cooler{' '}
                  <em>and</em> deal with shoulder strain.
                </p>
                <div className="mt-5 grid grid-cols-4 gap-3">
                  {[
                    IMAGE_SLOTS.studioFront,
                    IMAGE_SLOTS.studioDeployed,
                    IMAGE_SLOTS.studioStowed,
                    IMAGE_SLOTS.studioMacro,
                  ].map((img) => (
                    <div
                      key={img.id}
                      className="aspect-square max-h-32 w-full overflow-hidden rounded-xl border-2 border-ink bg-[#d4d4d4]"
                    >
                      <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 7 — Manufacturing Cost & Unit Economics */}
            {slide === 6 && (
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-ink bg-white">
                  <div>
                    <div className="flex items-center justify-between bg-ink px-6 py-4 text-white">
                      <div>
                        <p className="text-xs font-semibold text-pop-sun">Manufacturing cost</p>
                        <h2 className="font-display text-2xl font-bold tabular-nums">
                          ₹{UNIT_ECONOMICS.totalCost} per bag
                        </h2>
                      </div>
                      <span className="font-mono text-xs text-white/70 text-right">
                        {UNIT_ECONOMICS.batchNote}
                      </span>
                    </div>
                    <div className="divide-y divide-hairline px-6">
                      {COST_BREAKDOWN.map((row) => (
                        <div key={row.item} className="flex items-center justify-between gap-4 py-3 text-sm">
                          <span className="text-ink-muted">{row.item}</span>
                          <span className="font-mono font-bold text-ink tabular-nums shrink-0">
                            ₹{row.cost}
                          </span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between py-3.5 font-display text-base font-bold text-ink">
                        <span>Total build cost</span>
                        <span className="font-mono tabular-nums">₹{UNIT_ECONOMICS.totalCost}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center gap-4">
                  <p className="text-xs font-semibold text-pop-cobalt">Gross margin snapshot</p>
                  {UNIT_ECONOMICS.tiers.map((t, i) => (
                    <div
                      key={t.label}
                      className={`rounded-2xl border-2 border-ink p-5 ${
                        i === 0 ? 'bg-pop-sun' : i === 1 ? 'bg-pop-mint-soft' : 'bg-pop-cobalt-soft'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-base font-bold text-ink">{t.label}</span>
                        <span className="font-mono text-2xl font-bold text-ink tabular-nums">
                          ₹{t.price}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums">
                        +₹{t.margin} profit per bag ({t.pct} margin)
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 8 — Pricing, Launch Deal & Go-To-Market */}
            {slide === 7 && (
              <div>
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-semibold text-pop-coral">Pricing &amp; launch plan</p>
                    <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                      ₹{SITE_CONFIG.pricing.launch} Launch Deal
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm tabular-nums">
                    {PRICE_LADDER.map((tier, idx) => (
                      <span key={tier.label} className="inline-flex items-center gap-2">
                        <span
                          className={
                            tier.strike
                              ? 'line-through text-ink-subtle'
                              : 'font-bold text-ink underline decoration-pop-sun decoration-4 underline-offset-4'
                          }
                        >
                          {tier.label} ₹{tier.amount}
                        </span>
                        {idx < PRICE_LADDER.length - 1 && <span className="text-hairline">→</span>}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border-2 border-ink bg-pop-sun p-5">
                    <p className="text-xs font-bold text-ink">First 50 buyers</p>
                    <p className="mt-1 font-mono text-3xl font-bold text-ink tabular-nums">
                      ₹{SITE_CONFIG.pricing.launch}
                    </p>
                    <p className="mt-1 text-xs font-medium text-ink/80">Single Matte Black bag</p>
                  </div>
                  <div className="rounded-2xl border-2 border-ink bg-pop-mint-soft p-5">
                    <p className="text-xs font-bold text-emerald-800">
                      Save ₹{SITE_CONFIG.pricing.twoPackSavings}
                    </p>
                    <p className="mt-1 font-mono text-3xl font-bold text-ink tabular-nums">
                      ₹{SITE_CONFIG.pricing.twoPack.toLocaleString('en-IN')}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">2-Pack family bundle</p>
                  </div>
                  <div className="rounded-2xl border-2 border-ink bg-pop-cobalt-soft p-5">
                    <p className="text-xs font-bold text-pop-cobalt">Optional add-on</p>
                    <p className="mt-1 font-mono text-3xl font-bold text-ink tabular-nums">
                      ₹{SITE_CONFIG.pricing.extraPod}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">Extra zip-out thermal pod</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {SELL_CHANNELS.map((ch, idx) => (
                    <div
                      key={ch.title}
                      className={`rounded-xl border-2 border-ink p-4 ${SOFT_BG[ch.tone]}`}
                    >
                      <span className="font-mono text-[11px] font-bold text-ink/60 tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 font-display text-sm font-bold text-ink">{ch.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink/75">{ch.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 9 — Ready to Upgrade & Team Credits */}
            {slide === 8 && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-pop-coral">Thank you</p>
                  <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                    “{SITE_CONFIG.posterLine}”
                  </h2>
                  <p className="mt-4 text-base text-ink-muted">
                    One bag. Zero crushed bread. Hands-free home. — Exclusively in Matte Black.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onExit}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-ink bg-pop-sun px-6 py-2.5 text-sm font-bold text-ink pop-shadow-sm cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      Open smartcarry.pntr.dev
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={SITE_CONFIG.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-ink bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-soft"
                    >
                      @smartcarryofficial
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-8 border-t-2 border-ink/10 pt-5">
                    <p className="font-display text-sm font-bold text-ink">
                      Created by {SITE_CONFIG.team.school}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {SITE_CONFIG.team.members.join(' · ')}
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border-2 border-ink bg-[#d4d4d4] aspect-square pop-shadow-sm">
                    <img
                      src={IMAGE_SLOTS.studioFront.src}
                      alt={IMAGE_SLOTS.studioFront.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Discreet Optional Speaker Notes Bar */}
          {showNotes && (
            <div className="border-t-2 border-ink bg-pop-sun-soft px-6 py-3.5 text-xs leading-relaxed text-ink sm:text-sm">
              <span className="font-bold">Speaker note: </span>
              {SLIDE_NOTES[slide]}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Slide Controls */}
      <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-t-2 border-ink bg-white px-4 sm:px-6">
        <button
          type="button"
          onClick={prev}
          disabled={slide === 0}
          className="inline-flex items-center gap-1 rounded-lg border-2 border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink disabled:opacity-35 disabled:cursor-not-allowed hover:bg-surface-soft cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Prev
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Jump to slide">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={slide === idx}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setSlide(idx)}
              className={`h-2.5 rounded-full border border-ink transition-all cursor-pointer ${
                slide === idx ? 'w-7 bg-pop-sun' : 'w-2.5 bg-white hover:bg-surface-muted'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={slide === TOTAL_SLIDES - 1}
          className="inline-flex items-center gap-1 rounded-lg border-2 border-ink bg-pop-sun px-3.5 py-1.5 text-xs font-bold text-ink disabled:opacity-35 disabled:cursor-not-allowed hover:brightness-95 cursor-pointer"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
