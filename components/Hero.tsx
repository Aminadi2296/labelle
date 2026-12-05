'use client';

import Image from 'next/image';
import { BOOKING_URL, locations } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function Hero() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <section className="grid bg-plum text-white lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-4 px-6 py-10 md:px-14 md:py-12 lg:gap-3 lg:py-3">
        <p className="text-sm text-[#f0b6d3]">{t.heroEyebrow}</p>
        <h1 className="font-serif text-5xl font-medium leading-[1.02] md:text-6xl lg:text-5xl xl:text-6xl">
          {t.heroTitleLine1}
          <br />
          {t.heroTitleLine2}
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-[#ebd3e0]">
          {t.heroSubtitle}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href={BOOKING_URL}
            data-pickspot-open
            className="hover-glow rounded-full bg-white px-7 py-4 font-semibold text-plum"
          >
            {t.bookFreeConsultation}
          </a>
          <a
            href="#specials"
            className="hover-glow rounded-full border-[1.5px] border-[#f0b6d3] px-7 py-4"
          >
            {t.viewAllSpecials}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#ebd3e0]">
          <span>{t.chooseYourLocation}</span>
          {locations.map((l) => (
            <a
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="hover-glow rounded-full bg-plum-2 px-4 py-2.5"
            >
              {l.name.split(',')[0]}
            </a>
          ))}
        </div>
      </div>
      <div className="relative h-[360px] md:h-[440px] lg:h-[560px]">
        <Image
          src="/hero.webp"
          alt="Three smiling clients with glowing skin"
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover object-[center_60%]"
        />
      </div>
    </section>
  );
}
