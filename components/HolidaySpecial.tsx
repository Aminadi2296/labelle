'use client';

import { useEffect, useRef, useState } from 'react';
import { BOOKING_URL, CHERRY_URL } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

/** Seasonal Holiday Special ($999 / 50% OFF) banner with vertical promo video. */
export function HolidaySpecial() {
  const { lang } = useLanguage();
  const h = uiCopy[lang].holiday;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section
      id="specials"
      aria-labelledby="holiday-special-heading"
      className="px-6 pt-12 md:px-12 md:pt-16"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#e6c27a]/35 bg-gradient-to-br from-[#4b0024] via-[#6b0d26] to-[#3a001c] text-white shadow-xl">
        {/* Subtle champagne radial accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#e6c27a]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#e6c27a]/10 blur-3xl"
        />

        <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Left column: Offer details & CTAs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#e6c27a]/45 bg-black/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#f3dba2]">
                ✦ {h.eyebrow}
              </span>
              <span className="rounded-full bg-[#e6c27a] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3a001c]">
                {h.discountBadge}
              </span>
            </div>

            <h2
              id="holiday-special-heading"
              className="mt-4 font-serif text-4xl font-medium leading-[1.05] text-white sm:text-5xl lg:text-[3.25rem]"
            >
              {h.title}
            </h2>
            <p className="mt-2.5 text-base text-[#f5dce6] sm:text-lg">
              {h.subtitle}
            </p>

            {/* Pricing comparison callout */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-[#e6c27a]/35 bg-black/25 px-5 py-4 backdrop-blur-xs">
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  {h.regularLabel}
                </span>
                <span className="font-serif text-2xl text-white/65 line-through decoration-[#e6c27a] decoration-2 sm:text-3xl">
                  $1,999
                </span>
              </div>

              <div aria-hidden="true" className="hidden h-10 w-px bg-[#e6c27a]/30 sm:block" />

              <div className="flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3dba2]">
                  {h.holidayLabel}
                </span>
                <span className="font-serif text-5xl leading-none text-[#f3dba2] sm:text-6xl">
                  $999
                </span>
              </div>

              <span className="rounded-full bg-[#e6c27a] px-3 py-1 text-xs font-bold tracking-wider text-[#3a001c]">
                50% OFF
              </span>
            </div>

            {/* Included treatments */}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#f3dba2]">
              {h.includesHeading}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {h.perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[#fff6fa] sm:text-[15px]"
                >
                  <span aria-hidden="true" className="mt-0.5 shrink-0 text-[#e6c27a]">
                    ✦
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            {/* Cherry bonus banner */}
            <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#e6c27a]/30 bg-white/10 px-4 py-3 text-sm">
              <span className="rounded-full bg-[#e6c27a] px-2.5 py-0.5 text-xs font-bold text-[#3a001c]">
                {h.cherryBadge}
              </span>
              <span className="font-medium text-white">{h.cherryText}</span>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={BOOKING_URL}
                data-pickspot-open
                data-service="holiday-glow-special"
                className="hover-glow rounded-full bg-gradient-to-r from-[#e6c27a] to-[#f3dba2] px-7 py-3.5 text-sm font-semibold text-[#3a001c] transition-transform hover:scale-[1.01] sm:text-base"
              >
                {h.bookCta}
              </a>
              <a
                href={CHERRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#e6c27a]/55 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 sm:text-base"
              >
                {h.cherryCta}
              </a>
            </div>

            <p className="mt-4 text-xs text-white/70">{h.buyNowNote}</p>
          </div>

          {/* Right column: Vertical 9:16 video showcase */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#e6c27a]/45 bg-[#2a0014] shadow-2xl sm:max-w-[330px]">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                poster="/holiday/holiday-special-poster.webp"
                className="h-full w-full object-cover"
              >
                <source src="/holiday/holiday-special.webm" type="video/webm" />
                <source src="/holiday/holiday-special.mp4" type="video/mp4" />
              </video>

              {/* Floating video playback & audio controls */}
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? h.unmuteLabel : h.muteLabel}
                  title={isMuted ? h.unmuteLabel : h.muteLabel}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                >
                  {isMuted ? (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? h.pauseLabel : h.playLabel}
                  title={isPlaying ? h.pauseLabel : h.playLabel}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
                >
                  {isPlaying ? (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-4"
                      fill="currentColor"
                    >
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-4"
                      fill="currentColor"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
