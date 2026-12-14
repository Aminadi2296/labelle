'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { BOOKING_URL, nav } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { navLabels, uiCopy } from '@/lib/i18n';

export function Header() {
  const { lang, setLang } = useLanguage();
  const t = uiCopy[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="relative z-30 bg-cream">
      <div className="flex items-center justify-between gap-x-4 gap-y-1.5 bg-plum px-4 py-2 text-[13px] text-blush sm:px-6 md:px-12">
        <span className="md:hidden">{t.topBarMobileStat}</span>
        <span className="hidden md:inline">{t.topBarStats}</span>

        <button
          type="button"
          onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#f0b6d3]"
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
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={BOOKING_URL}
            data-pickspot-open
            className="hover-glow rounded-full bg-rose px-4 py-2.5 text-sm font-semibold text-white hover:bg-plum-2 sm:px-5 sm:py-3 sm:text-[15px] md:px-6"
          >
            <span className="sm:hidden">{t.bookShort}</span>
            <span className="hidden sm:inline">{t.bookFreeConsultation}</span>
          </a>
          <div ref={menuRef} className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rose"
            >
              <span>{t.menu}</span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {menuOpen && (
              <nav
                id="mobile-nav"
                aria-label="Mobile"
                className="absolute right-0 z-40 mt-2 flex w-56 flex-col gap-1 rounded-2xl border border-line bg-white p-3 shadow-xl"
              >
                {nav.map((n) => (
                  <a
                    key={n.label}
                    href={n.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-blush hover:text-plum"
                  >
                    {navLabels[n.href]?.[lang] ?? n.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
