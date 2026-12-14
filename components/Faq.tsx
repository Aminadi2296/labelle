'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function Faq() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <section id="faq" className="px-6 py-16 md:px-12 md:py-20">
      <h2 className="mb-8 font-serif text-4xl font-medium text-plum md:text-5xl">
        {t.faqTitle}
      </h2>
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {t.faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
              <span>{f.q}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl leading-none text-rose transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2.5 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
