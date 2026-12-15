'use client';

import Image from 'next/image';
import { useLanguage } from '@/components/LanguageProvider';
import { getDirectorForLocation, philosophyCopy } from '@/lib/medical-directors';

interface LocationDirectorProps {
  locationSlug: string;
}

/** Displays the Medical Director assigned to a specific clinic location. */
export function LocationDirector({ locationSlug }: LocationDirectorProps) {
  const { lang } = useLanguage();
  const director = getDirectorForLocation(locationSlug);
  if (!director) return null;

  const philosophy = philosophyCopy[lang];

  return (
    <section aria-labelledby="location-director-heading" className="px-6 pb-8 md:px-12">
      <div className="overflow-hidden rounded-3xl border border-line bg-white">
        <div className="grid md:grid-cols-12">
          <div className="relative aspect-[4/5] bg-blush/40 md:col-span-4 md:aspect-auto md:min-h-[380px]">
            <Image
              src={director.image}
              alt={director.name}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between p-8 md:col-span-8 md:p-12">
            <div>
              <p className="text-sm font-medium text-rose">
                {lang === 'es'
                  ? 'Conoce a Tu Director Médico'
                  : 'Meet Your Medical Director'}
              </p>
              <h2
                id="location-director-heading"
                className="mt-1.5 font-serif text-3xl font-medium text-plum md:text-4xl"
              >
                {director.name}
              </h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">
                {director.role[lang]}
              </p>

              <div className="mt-5 space-y-3 leading-relaxed text-muted">
                {director.paragraphs[lang].map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-blush/55 px-5 py-4">
              <p className="font-serif text-xl text-plum md:text-2xl">
                {philosophy.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
