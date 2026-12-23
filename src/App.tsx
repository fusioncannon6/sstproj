import { useEffect, useState } from 'react';
import { ArrowDown, Check, ExternalLink, X } from 'lucide-react';
import {
  COMPARISON_ROWS,
  FEATURES,
  IMAGE_SLOTS,
  PRICE_LADDER,
  PROBLEMS,
  SELL_CHANNELS,
  SITE_CONFIG,
  type PopTone,
} from './config/siteConfig';
import { ImagePlaceholder } from './components/ImagePlaceholder';
import { Navbar } from './components/Navbar';
import { PitchDeck } from './components/PitchDeck';
import { SpecsSection } from './components/SpecsSection';
import { VideoSection } from './components/VideoSection';

const ACCENT_BAR: Record<PopTone, string> = {
  sun: 'bg-pop-sun',
  cobalt: 'bg-pop-cobalt',
  mint: 'bg-pop-mint',
  coral: 'bg-pop-coral',
  black: 'bg-ink',
};

const CHANNEL_SURFACE: Record<PopTone, string> = {
  sun: 'bg-pop-sun-soft',
  cobalt: 'bg-pop-cobalt-soft',
  mint: 'bg-pop-mint-soft',
  coral: 'bg-pop-coral-soft',
  black: 'bg-ink text-white',
};

function isPitchRoute(): boolean {
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return hash === '#/pitch' || hash === '#pitch' || params.has('pitch');
}

export default function App() {
  const [showPitch, setShowPitch] = useState<boolean>(() => isPitchRoute());

  useEffect(() => {
    const onRouteChange = () => setShowPitch(isPitchRoute());
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const exitPitchToMain = () => {
    window.history.replaceState(null, '', window.location.pathname);
    setShowPitch(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (showPitch) {
    return <PitchDeck onExit={exitPitchToMain} />;
  }

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b-2 border-ink bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-pop-cobalt">
                {SITE_CONFIG.colorwayNote} · {SITE_CONFIG.pricing.launchNote}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.45rem,4.7vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                {SITE_CONFIG.subtitle} One structured tote with a zip-out thermal pod, upright
                bottle sleeves, and stowable backpack straps.
              </p>

              {/* Single colorway swatch (bag comes ONLY in Matte Black) */}
              <div className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-7 w-7 rounded-lg border-2 border-ink bg-ink pop-shadow-sm"
                />
                <span className="text-sm font-medium text-ink">
                  Matte Black <span className="text-ink-subtle font-normal">· Only available color</span>
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#features"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-ink bg-pop-sun px-6 py-2.5 text-sm font-bold text-ink pop-shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  Explore features
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-ink bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-soft whitespace-nowrap shrink-0"
                >
                  Official YouTube
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-6 border-t-2 border-ink/10 pt-6">
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">Launch price</dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-ink tabular-nums">
                    ₹{SITE_CONFIG.pricing.launch}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">MRP</dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-ink-subtle line-through tabular-nums">
                    ₹{SITE_CONFIG.pricing.mrp}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">2-Pack</dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-ink tabular-nums">
                    ₹{SITE_CONFIG.pricing.twoPack.toLocaleString('en-IN')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border-2 border-ink pop-shadow">
                <ImagePlaceholder slot={IMAGE_SLOTS.hero} className="h-full w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Why Normal Totes Fail -> SmartCarry's Fix */}
        <section id="features" className="bg-surface-soft py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pop-coral">Why switch?</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Normal totes fail. SmartCarry fixes all of it.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: 3 Problems */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl border-2 border-ink bg-ink p-6 text-white pop-shadow">
                  <p className="text-xs font-semibold text-pop-sun">The daily struggle</p>
                  <div className="mt-4 divide-y divide-white/15">
                    {PROBLEMS.map((problem, index) => (
                      <div key={problem.title} className="py-5 first:pt-2 last:pb-1">
                        <p className="font-mono text-xs text-white/55 tabular-nums">
                          0{index + 1}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">
                          {problem.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                          {problem.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: 4 Color-Popping Feature Cards */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {FEATURES.map((feature) => (
                    <article
                      key={feature.id}
                      className="pop-card flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-white"
                    >
                      <div className={`h-2 w-full ${ACCENT_BAR[feature.tone]}`} aria-hidden="true" />
                      <ImagePlaceholder slot={feature.imageSlot} compact />
                      <div className="flex flex-1 flex-col border-t-2 border-ink p-5">
                        <span className="font-mono text-xs font-medium text-ink-subtle tabular-nums">
                          {feature.number}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-semibold text-ink">{feature.tagline}</p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {feature.detail}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dimensions, Materials, Manufacturing Cost & Premium Build */}
        <SpecsSection />

        {/* Beating the Competition */}
        <section id="compare" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pop-mint">Side by side</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Beating the competition
              </h2>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border-2 border-ink pop-shadow">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-ink text-white">
                    <th scope="col" className="px-6 py-4 font-display font-bold">
                      Option
                    </th>
                    <th scope="col" className="px-6 py-4 font-display font-bold">
                      Pros
                    </th>
                    <th scope="col" className="px-6 py-4 font-display font-bold">
                      Cons
                    </th>
                    <th scope="col" className="px-6 py-4 font-display font-bold">
                      Verdict
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.option}
                      className={row.isWinner ? 'bg-pop-mint-soft font-semibold' : 'bg-white'}
                    >
                      <td className="px-6 py-4 font-display font-bold text-ink">{row.option}</td>
                      <td className="px-6 py-4 text-ink-muted">{row.pros}</td>
                      <td className="px-6 py-4 text-ink-muted">{row.cons}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {row.isWinner ? (
                          <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
                            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {row.verdict}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-ink-muted">
                            <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {row.verdict}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 rounded-2xl border-2 border-ink bg-pop-sun-soft px-6 py-4 text-sm font-medium leading-relaxed text-ink">
              Bag inserts don&apos;t fix the real problem: you still carry a separate cooler{' '}
              <em>and</em> deal with shoulder strain. SmartCarry solves it in one shot.
            </p>

            {/* 4-Angle Matte Black Studio Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {[
                { slot: IMAGE_SLOTS.studioFront, caption: 'Front studio view' },
                { slot: IMAGE_SLOTS.studioDeployed, caption: 'Straps out for backpack' },
                { slot: IMAGE_SLOTS.studioStowed, caption: 'Straps stowed cleanly' },
                { slot: IMAGE_SLOTS.studioMacro, caption: 'Woven fabric & patch' },
              ].map((item) => (
                <div
                  key={item.slot.id}
                  className="overflow-hidden rounded-2xl border-2 border-ink bg-white pop-card"
                >
                  <ImagePlaceholder slot={item.slot} className="w-full" />
                  <div className="border-t-2 border-ink px-4 py-3 text-xs font-semibold text-ink sm:text-sm">
                    {item.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official YouTube Section */}
        <VideoSection />

        {/* Pricing Showcase (info only — no buy/checkout) */}
        <section id="pricing" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold text-pop-coral">
                Launch pricing · {SITE_CONFIG.pricing.launchNote}
              </p>
              <div className="mt-3 font-display text-6xl font-bold tracking-tight text-ink tabular-nums sm:text-7xl">
                ₹{SITE_CONFIG.pricing.launch}
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                One clean color — Matte Black. Built for everyday grocery runs.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted sm:text-sm tabular-nums">
                {PRICE_LADDER.map((tier, idx) => (
                  <span key={tier.label} className="inline-flex items-center gap-3">
                    <span
                      className={
                        tier.strike
                          ? 'line-through text-ink-subtle'
                          : 'font-bold text-ink underline decoration-pop-sun decoration-4 underline-offset-4'
                      }
                    >
                      {tier.label} ₹{tier.amount}
                    </span>
                    {idx < PRICE_LADDER.length - 1 && (
                      <span aria-hidden="true" className="text-hairline">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="pop-card flex flex-col justify-between rounded-2xl border-2 border-ink bg-pop-sun p-7">
                <div>
                  <p className="text-xs font-bold text-ink">Launch deal</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">Single Bag</h3>
                  <p className="mt-3 font-mono text-4xl font-medium text-ink tabular-nums">
                    ₹{SITE_CONFIG.pricing.launch}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink/75 tabular-nums">
                    Matte Black · MRP ₹{SITE_CONFIG.pricing.mrp}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t-2 border-ink/15 pt-5 text-sm font-medium text-ink">
                  <li>Box-structured Matte Black bag</li>
                  <li>Zip-out silver thermal pod included</li>
                  <li>Dual upright bottle sleeves</li>
                  <li>Stowable backpack straps</li>
                </ul>
              </div>

              <div className="pop-card flex flex-col justify-between rounded-2xl border-2 border-ink bg-pop-mint-soft p-7">
                <div>
                  <p className="text-xs font-bold text-emerald-800">Save ₹{SITE_CONFIG.pricing.twoPackSavings}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">2-Pack Bundle</h3>
                  <p className="mt-3 font-mono text-4xl font-medium text-ink tabular-nums">
                    ₹{SITE_CONFIG.pricing.twoPack.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">Two Matte Black bags</p>
                </div>
                <ul className="mt-6 space-y-2 border-t-2 border-ink/10 pt-5 text-sm text-ink-muted">
                  <li>2 × SmartCarry structured bags</li>
                  <li>2 × Zip-out thermal pods included</li>
                  <li>Split cold & weekly market trips</li>
                  <li>Great for family grocery runs</li>
                </ul>
              </div>

              <div className="pop-card flex flex-col justify-between rounded-2xl border-2 border-ink bg-pop-cobalt-soft p-7">
                <div>
                  <p className="text-xs font-bold text-pop-cobalt">Optional extra</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">Thermal Pod</h3>
                  <p className="mt-3 font-mono text-4xl font-medium text-ink tabular-nums">
                    ₹{SITE_CONFIG.pricing.extraPod}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">Spare insulated liner</p>
                </div>
                <ul className="mt-6 space-y-2 border-t-2 border-ink/10 pt-5 text-sm text-ink-muted">
                  <li>Extra zip-out foil compartment</li>
                  <li>Keep one chilled in the fridge</li>
                  <li>Wipes clean in seconds</li>
                  <li>Fits every SmartCarry bag</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Where to find SmartCarry + Fun Poster Banner */}
        <section className="bg-surface-soft py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pop-cobalt">Around your neighborhood</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Where to find SmartCarry
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SELL_CHANNELS.map((channel, index) => (
                <div
                  key={channel.title}
                  className={`pop-card rounded-2xl border-2 border-ink p-6 ${CHANNEL_SURFACE[channel.tone]}`}
                >
                  <span className="font-mono text-xs font-medium text-ink/60 tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-ink">
                    {channel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {channel.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-ink bg-pop-coral px-7 py-10 text-white pop-shadow sm:px-10 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-pop-sun">Matte Black · SmartCarry</p>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  “{SITE_CONFIG.posterLine}”
                </p>
              </div>
              <a
                href={SITE_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-ink bg-white px-6 py-2.5 text-sm font-bold text-ink transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Official YouTube
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Customer Footer */}
      <footer className="border-t-2 border-ink bg-ink py-12 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-1 text-sm text-white/70">
                {SITE_CONFIG.tagline} · Available in Matte Black.
              </p>
            </div>
            <a
              href={SITE_CONFIG.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pop-sun hover:underline whitespace-nowrap"
            >
              Official YouTube Channel
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-1.5 border-t border-white/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-white/90">
              Created by {SITE_CONFIG.team.school}
            </p>
            <p className="text-white/70">
              {SITE_CONFIG.team.members.join(' · ')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
