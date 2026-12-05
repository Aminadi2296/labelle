'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { BOOKING_URL } from '@/lib/data';

const phoenixBenefits = [
  {
    title: 'Deep nourishment',
    text: 'Helps replenish dry and dehydrated skin.',
  },
  {
    title: 'Anti-aging care',
    text: 'Softens the appearance of fine lines.',
  },
  {
    title: 'Skin renewal',
    text: 'Promotes smoother, healthier-looking skin.',
  },
  {
    title: 'Antioxidant protection',
    text: 'Helps protect against environmental stress.',
  },
  {
    title: 'Skin barrier support',
    text: 'Helps retain moisture and improve softness.',
  },
  {
    title: 'Radiant glow',
    text: 'Leaves skin looking luminous and revitalized.',
  },
];

const featuredSlides = [
  {
    src: '/products/phoenix-facial-oil.webp',
    alt: 'Éclat Belleve PHOENIX Rosehip + Sea Buckthorn Facial Oil',
    label: 'PHOENIX · Deep Renewal Facial Oil',
  },
  {
    src: '/products/collection-trio.webp',
    alt: 'Éclat Belleve Maison Carolina collection: Phoenix, Nova, and Lapis',
    label: 'ÉCLAT BELLEVE · Signature Oils',
  },
  {
    src: '/products/tremella-lifestyle.webp',
    alt: 'Éclat Belleve Tremella Silky Hydration Gel Cream',
    label: 'TREMELLA · Silky Hydration Gel Cream',
  },
];

const collectionItems = [
  {
    name: 'PHOENIX',
    subtitle: 'Deep Renewal Facial Oil',
    src: '/products/phoenix-facial-oil.webp',
    fit: 'cover' as const,
  },
  {
    name: 'NOVA Serum',
    subtitle: '15% Vitamin C + Turmeric',
    src: '/products/nova-vitamin-c-serum.webp',
    fit: 'contain' as const,
  },
  {
    name: 'TREMELLA',
    subtitle: 'Silky Hydration Gel Cream',
    src: '/products/tremella-lifestyle.webp',
    fit: 'cover' as const,
  },
  {
    name: 'BAKUCHIOL',
    subtitle: 'Dual-Retinol Alternative Serum',
    src: '/products/bakuchiol-serum.webp',
    fit: 'contain' as const,
  },
  {
    name: 'ROSE HIBISCUS',
    subtitle: 'Coconut Water Hydrating Mist',
    src: '/products/rose-hibiscus-mist.webp',
    fit: 'cover' as const,
  },
  {
    name: 'NOVA Facial Oil',
    subtitle: 'Huile Pour Le Visage',
    src: '/products/nova-facial-oil.webp',
    fit: 'contain' as const,
  },
  {
    name: 'TREMELLA Jar',
    subtitle: '50 ml · Silky Gel Cream',
    src: '/products/tremella-cream.webp',
    fit: 'contain' as const,
  },
  {
    name: 'Signature Trio',
    subtitle: 'Phoenix · Nova · Lapis',
    src: '/products/collection-trio.webp',
    fit: 'cover' as const,
  },
];

/** Editorial showcase for the Éclat Belleve — Maison Carolina skincare line. */
export function EclatBelleve() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % featuredSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="skincare"
      aria-labelledby="eclat-heading"
      className="px-6 pt-16 md:px-12 md:pt-20"
    >
      {/* Featured PHOENIX Editorial Card */}
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">
                Maison Carolina · Skincare Collection
              </span>
              <span className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-plum">
                Available in clinic
              </span>
            </div>

            <h2
              id="eclat-heading"
              className="mt-3 font-serif text-4xl font-medium leading-tight text-plum md:text-5xl"
            >
              Why Choose PHOENIX?
            </h2>
            <p className="mt-1.5 text-base font-semibold text-ink">
              ÉCLAT BELLEVE — Deep Renewal Facial Oil
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">
              A luxurious blend of Rosehip and Sea Buckthorn oils designed to nourish, replenish and restore your skin&apos;s natural glow.
            </p>

            <ul className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {phoenixBenefits.map((b) => (
                <li key={b.title} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-rose"
                  />
                  <span>
                    <strong className="text-ink">{b.title}</strong> —{' '}
                    <span className="text-muted">{b.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-2xl bg-blush/55 px-4 py-3 text-sm text-plum">
              Especially beneficial for dry, mature and dull-looking skin.{' '}
              <strong className="font-semibold">Renew. Nourish. Glow.</strong>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={BOOKING_URL}
                data-pickspot-open
                data-service="free-consultation"
                className="hover-glow rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-white"
              >
                Book skin consultation
              </a>
              <a
                href="/contact"
                className="rounded-full border border-line bg-cream px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:border-rose"
              >
                Ask about Éclat Belleve
              </a>
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted">
              MAISON CAROLINA — Timeless Beauty, Naturally.
            </p>
          </div>

          {/* Crossfade Featured Visual */}
          <div className="relative min-h-[360px] overflow-hidden bg-[#f5efe9] lg:col-span-5 lg:min-h-[540px]">
            {featuredSlides.map((slide, i) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  i === slideIdx ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/55 lg:via-transparent lg:to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between gap-3">
              <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-plum backdrop-blur-sm">
                {featuredSlides[slideIdx].label}
              </span>
              <div className="flex items-center gap-1.5">
                {featuredSlides.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Show ${s.label}`}
                    onClick={() => setSlideIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === slideIdx ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Faded-Edge Collection Marquee */}
      <div className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl font-medium text-plum md:text-3xl">
            Explore the Éclat Belleve Collection
          </h3>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Available at Irvine · Tustin · Henderson
          </p>
        </div>

        <div className="eclat-fade-mask overflow-hidden py-2">
          <div className="eclat-marquee-track flex w-max gap-4 hover:[animation-play-state:paused]">
            {[...collectionItems, ...collectionItems].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="w-52 shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:w-60"
              >
                <div className="relative aspect-[4/5] w-full bg-white">
                  <Image
                    src={item.src}
                    alt={`${item.name} — ${item.subtitle}`}
                    fill
                    sizes="240px"
                    className={
                      item.fit === 'contain'
                        ? 'object-contain p-4'
                        : 'object-cover object-center'
                    }
                  />
                </div>
                <div className="border-t border-line/70 px-4 py-3">
                  <p className="font-serif text-lg leading-snug text-plum">{item.name}</p>
                  <p className="text-xs text-muted">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
