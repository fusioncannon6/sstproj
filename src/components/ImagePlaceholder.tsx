import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ImageSlotConfig, PopTone } from '../config/siteConfig';

interface ImagePlaceholderProps {
  slot: ImageSlotConfig;
  className?: string;
  compact?: boolean;
}

const TONE_CLASSES: Record<PopTone, { bg: string; ink: string; subtle: string; rule: string }> = {
  sun: {
    bg: 'bg-pop-sun-soft',
    ink: 'text-ink',
    subtle: 'text-ink/70',
    rule: 'border-ink/15',
  },
  cobalt: {
    bg: 'bg-pop-cobalt-soft',
    ink: 'text-ink',
    subtle: 'text-ink/70',
    rule: 'border-pop-cobalt/20',
  },
  mint: {
    bg: 'bg-pop-mint-soft',
    ink: 'text-ink',
    subtle: 'text-ink/70',
    rule: 'border-pop-mint/25',
  },
  coral: {
    bg: 'bg-pop-coral-soft',
    ink: 'text-ink',
    subtle: 'text-ink/70',
    rule: 'border-pop-coral/25',
  },
  black: {
    bg: 'bg-ink',
    ink: 'text-white',
    subtle: 'text-white/70',
    rule: 'border-white/20',
  },
};

export function ImagePlaceholder({
  slot,
  className = '',
  compact = false,
}: ImagePlaceholderProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const style = TONE_CLASSES[slot.tone];
  const hasValidSrc = Boolean(slot.src) && !loadFailed;

  if (hasValidSrc) {
    return (
      <div
        className={`relative overflow-hidden ${
          slot.fit === 'contain' ? 'bg-[#d4d4d4]' : 'bg-ink'
        } ${slot.aspectClass} ${className}`}
      >
        <img
          src={slot.src}
          alt={slot.alt}
          referrerPolicy="no-referrer"
          onError={() => setLoadFailed(true)}
          className={`h-full w-full ${slot.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden ${style.bg} ${style.ink} ${slot.aspectClass} ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      } ${className}`}
    >
      <div className={`flex items-center justify-between gap-3 font-mono text-[11px] tabular-nums ${style.subtle}`}>
        <span>Photo placeholder</span>
        <span>{slot.ratioLabel}</span>
      </div>

      <div className="my-auto flex flex-col items-start py-4">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.rule} ${
            slot.tone === 'black' ? 'bg-white/10 text-white' : 'bg-white/80 text-ink'
          }`}
          aria-hidden="true"
        >
          <ImageIcon className="h-5 w-5" />
        </div>
        <p
          className={`mt-4 font-display font-bold tracking-tight ${
            compact ? 'text-base' : 'text-xl sm:text-2xl'
          }`}
        >
          {slot.title}
        </p>
        <p className={`mt-1.5 max-w-md leading-relaxed ${compact ? 'text-xs' : 'text-sm'} ${style.subtle}`}>
          {slot.hint}
        </p>
      </div>

      <div className={`border-t pt-3 text-xs font-medium ${style.rule} ${style.subtle}`}>
        Matte Black SmartCarry
      </div>
    </div>
  );
}
