'use client';

import Image from 'next/image';
import { BOOKING_URL, locations } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function Hero() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <section className="relative overflow-hidden bg-plum text-white lg:grid lg:grid-cols-2">
      {/* On mobile: full-bleed background image with translucent plum overlay for contrast.
          On desktop (lg+): right-column split image. */}
      <div className="absolute inset-0 lg:relative lg:order-2 lg:h-[560px]">
        <Image
          src="/hero.webp"
          alt="Three smiling clients with glowing skin"
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover object-[center_35%] lg:object-[center_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-plum/95 via-plum/75 to-plum/55 lg:hidden"
        />
      </div>

      <div className="relative z-10 flex min-h-[460px] flex-col justify-end gap-4 px-6 py-10 sm:min-h-[500px] md:px-14 md:py-12 lg:order-1 lg:min-h-0 lg:justify-center lg:gap-3 lg:py-3">
        <p className="text-sm font-medium text-[#f0b6d3]">{t.heroEyebrow}</p>
        <h1 className="font-serif text-5xl font-medium leading-[1.02] drop-shadow-sm md:text-6xl lg:text-5xl lg:drop-shadow-none xl:text-6xl">
          {t.heroTitleLine1}
          <br />
          {t.heroTitleLine2}
        </h1>
        <p className="max-w-md text-base leading-relaxed text-[#f6e3ec] sm:text-lg lg:text-[#ebd3e0]">
          {t.heroSubtitle}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={BOOKING_URL}
            data-pickspot-open
            className="hover-glow rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-plum sm:px-7 sm:py-4 sm:text-base"
          >
            {t.bookFreeConsultation}
          </a>
          <a
            href="#specials"
            className="hover-glow rounded-full border-[1.5px] border-[#f0b6d3] bg-plum/45 px-6 py-3.5 text-sm backdrop-blur-xs sm:px-7 sm:py-4 sm:text-base lg:bg-transparent lg:backdrop-blur-none"
          >
            {t.viewAllSpecials}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#f6e3ec] lg:gap-2.5 lg:text-[#ebd3e0]">
          <span>{t.chooseYourLocation}</span>
          {locations.map((l) => (
            <a
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="hover-glow rounded-full bg-plum-2/85 px-4 py-2 backdrop-blur-xs lg:bg-plum-2 lg:py-2.5 lg:backdrop-blur-none"
            >
              {l.name.split(',')[0]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
