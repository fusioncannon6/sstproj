import { ExternalLink, Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function VideoSection() {
  const hasVideo = Boolean(SITE_CONFIG.youtubeVideoId.trim());

  return (
    <section id="youtube" className="border-y-2 border-ink bg-pop-cobalt py-10 text-white sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
        <div className="max-w-md">
          <p className="text-xs font-semibold text-pop-sun">Official SmartCarry YouTube</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Watch it in action
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/85">
            Quick clips showing the upright frame, thermal pod, and backpack flip.
          </p>
          <a
            href={SITE_CONFIG.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-pop-sun px-4 py-2 text-xs font-bold text-ink transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Official YouTube
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="w-full max-w-sm shrink-0">
          {hasVideo ? (
            <div className="aspect-video w-full overflow-hidden rounded-xl border-2 border-ink bg-ink pop-shadow-sm">
              <iframe
                title="Official SmartCarry YouTube Video"
                src={`https://www.youtube-nocookie.com/embed/${SITE_CONFIG.youtubeVideoId}?rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            <a
              href={SITE_CONFIG.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border-2 border-ink bg-ink px-5 py-4 text-left pop-shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-pop-sun text-ink transition-transform duration-150 group-hover:scale-105">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-white truncate">
                  @smartcarryofficial
                </p>
                <p className="text-xs text-white/70">Video showcase on YouTube</p>
              </div>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
