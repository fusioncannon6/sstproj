import { ExternalLink, Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function VideoSection() {
  const hasVideo = Boolean(SITE_CONFIG.youtubeVideoId.trim());

  return (
    <section id="youtube" className="bg-pop-cobalt py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-pop-sun">
              Official SmartCarry Channel
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              See SmartCarry in action on YouTube
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Watch our official clips to see the box-structured frame stay upright, the zip-out
              thermal pod in action, and the quick flip from tote to hands-free backpack.
            </p>
            <div className="mt-7">
              <a
                href={SITE_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-ink bg-pop-sun px-6 py-3 text-sm font-bold text-ink pop-shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Visit official YouTube
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {hasVideo ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-ink bg-ink pop-shadow">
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
                className="group relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-ink p-8 text-center pop-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-pop-sun text-ink transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
                </div>
                <p className="mt-5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Official YouTube Showcase
                </p>
                <p className="mt-2 max-w-sm text-sm text-white/75">
                  SmartCarry video coming soon on our official YouTube channel.
                </p>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
