'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

export function TrustBar() {
  const { lang } = useLanguage();
  const t = uiCopy[lang];
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      setProgress(1);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(eased);
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [visible]);

  const ratingValue = (4.9 * progress).toFixed(1);
  const yearsValue = `${Math.round(24 * progress)} ${lang === 'es' ? 'años' : 'yrs'}`;

  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-2 gap-6 border-b border-line px-6 py-9 text-center md:grid-cols-4 md:px-12"
    >
      {t.trust.map((item, idx) => (
        <div
          key={item.label}
          style={{ transitionDelay: `${idx * 90}ms` }}
          className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="inline-flex items-center justify-center gap-1.5 font-serif text-4xl tabular-nums text-rose">
            {idx === 0 ? (
              <>
                <span>{ratingValue}</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-7 fill-current"
                >
                  <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9L12 2.5z" />
                </svg>
              </>
            ) : idx === 1 ? (
              yearsValue
            ) : (
              item.value
            )}
          </div>
          <div className="text-sm">{item.label}</div>
        </div>
      ))}
    </section>
  );
}
