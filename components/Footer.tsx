'use client';

import Image from 'next/image';
import { locations } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function Footer() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  return (
    <footer className="bg-plum px-6 py-10 text-sm text-[#ebd3e0] md:px-12">
      <div className="grid gap-8 md:grid-cols-4 md:items-center">
        <div>
          <a href="/" aria-label="La Belle Medspa home" className="inline-block">
            <Image src="/logo.svg" alt="La Belle Medspa" width={190} height={100} />
          </a>
        </div>
        {locations.map((l) => (
          <div key={l.slug}>
            <a href={`/locations/${l.slug}`} className="font-serif text-2xl text-white">
              {l.name}
            </a>
            <p className="mt-1">
              {l.address}, {l.zip}
            </p>
            <a href={`tel:${l.phone.replace(/\D/g, '')}`}>{l.phone}</a>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-plum-2 pt-6 text-[13px]">
        <span>
          © {new Date().getFullYear()} {t.footerRights}
        </span>
        <span className="flex flex-wrap gap-4">
          <a href="/notice-of-privacy-practices-hipaa">{t.hipaaNotice}</a>
          <a href="/privacy-policy">{t.privacy}</a>
          <a href="/cookies-policy">{t.cookies}</a>
          <a href="/website-accessibility-policy">{t.accessibility}</a>
        </span>
      </div>
    </footer>
  );
}
