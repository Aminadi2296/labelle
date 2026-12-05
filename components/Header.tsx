'use client';

import Image from 'next/image';
import { BOOKING_URL, nav } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { navLabels, uiCopy } from '@/lib/i18n';

export function Header() {
  const { lang, setLang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-plum px-6 py-2.5 text-[13px] text-blush md:px-12">
        <span>{t.topBarStats}</span>

        <button
          type="button"
          onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#f0b6d3]"
          title={lang === 'en' ? 'Cambiar idioma a Español' : 'Switch language to English'}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-4 shrink-0 text-[#f0b6d3]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
          </svg>
          <span>{lang === 'en' ? 'Hablamos español' : 'View in English'}</span>
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3 md:px-12">
        <a href="/" aria-label="La Belle Medspa home" className="shrink-0">
          <Image src="/logo.svg" alt="La Belle Medspa" width={110} height={58} priority />
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] font-medium lg:flex">
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="hover:text-rose">
              {navLabels[n.href]?.[lang] ?? n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={BOOKING_URL}
            data-pickspot-open
            className="hover-glow rounded-full bg-rose px-5 py-3 text-[15px] font-semibold text-white hover:bg-plum-2 md:px-6"
          >
            {t.bookFreeConsultation}
          </a>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-3 text-sm font-medium">
              {t.menu}
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 z-10 mt-2 flex w-48 flex-col gap-1 rounded-2xl border border-line bg-white p-3 shadow-lg"
            >
              {nav.map((n) => (
                <a key={n.label} href={n.href} className="rounded-lg px-3 py-2 hover:bg-blush">
                  {navLabels[n.href]?.[lang] ?? n.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
