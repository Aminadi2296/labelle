'use client';

import { useLanguage } from '@/components/LanguageProvider';

/** Inline client text switcher for use inside Server Component pages. */
export function T({ en, es }: { en: string; es: string }) {
  const { lang } = useLanguage();
  return <>{lang === 'es' ? es : en}</>;
}
