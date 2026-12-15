'use client';

import { BOOKING_URL } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function Special() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <section
      id="pretty-girl-special"
      className="mx-6 grid items-center gap-10 rounded-3xl bg-blush p-8 md:mx-12 md:grid-cols-2 md:p-14"
    >
      <div>
        <p className="text-sm font-medium text-rose">{t.specialEyebrow}</p>
        <h2 className="mb-4 mt-2 font-serif text-4xl font-medium text-plum md:text-5xl">
          {t.specialTitle}
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          {t.specialPerks.map((perk) => (
            <li key={perk}>{perk}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl bg-white p-9 text-center">
        <div className="text-lg text-muted line-through">$2,500</div>
        <div className="font-serif text-7xl leading-none text-rose">$1,500</div>
        <div className="mb-5 mt-2.5 text-sm text-muted">{t.financingAvailable}</div>
        <a
          href={BOOKING_URL}
          data-pickspot-open
          data-service="pretty-girl-glow-up"
          className="hover-glow block rounded-full bg-rose py-4 font-semibold text-white"
        >
          {t.bookThisSpecial}
        </a>
      </div>
    </section>
  );
}
