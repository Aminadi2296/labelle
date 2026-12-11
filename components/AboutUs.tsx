'use client';

import { BOOKING_URL } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';

const copy = {
  en: {
    eyebrow: 'About Us',
    title: '24 years of trusted aesthetic care',
    p1: 'La Belle Medspa is a full-service medical spa with locations in Irvine, Tustin, and Henderson, NV. For more than 24 years, we have combined clinical precision with a warm, personalized touch so every client feels heard, cared for, and confident.',
    p2: 'Our experienced providers and board-certified plastic surgery team specialize in natural-looking Botox®, dermal fillers, Sculptra®, Fractional RF Microneedling, Geneo® facials, laser treatments, and medical-grade skincare—always beginning with a complimentary consultation and clear, transparent pricing.',
    highlights: [
      {
        title: 'Natural-looking results',
        text: 'Customized treatment plans tailored to your unique facial anatomy and skin goals.',
      },
      {
        title: 'Three convenient clinics',
        text: 'Serving Orange County (Irvine & Tustin, CA) and the Las Vegas Valley (Henderson, NV).',
      },
      {
        title: 'Bilingual, welcoming team',
        text: 'English and Spanish speaking specialists dedicated to your comfort at every visit.',
      },
    ],
    cta: 'Book free consultation',
    contact: 'Contact our team',
  },
  es: {
    eyebrow: 'Acerca de Nosotros',
    title: '24 años de experiencia en cuidado estético',
    p1: 'La Belle Medspa es un medical spa integral con sedes en Irvine, Tustin y Henderson, NV. Durante más de 24 años hemos combinado precisión clínica con un trato cercano y personalizado para que cada paciente se sienta escuchado, cuidado y seguro.',
    p2: 'Nuestro equipo de especialistas y cirujanos plásticos certificados se enfoca en resultados naturales con Botox®, rellenos dérmicos, Sculptra®, Fractional RF Microneedling, faciales Geneo®, tratamientos láser y cuidado de la piel de grado médico—siempre comenzando con una consulta gratuita y precios transparentes.',
    highlights: [
      {
        title: 'Resultados naturales',
        text: 'Planes personalizados según tu anatomía facial y objetivos reales de cuidado de la piel.',
      },
      {
        title: 'Tres clínicas convenientes',
        text: 'Atendiendo en Orange County (Irvine y Tustin, CA) y el área de Las Vegas (Henderson, NV).',
      },
      {
        title: 'Equipo bilingüe y cercano',
        text: 'Especialistas que hablan inglés y español dedicados a tu comodidad en cada visita.',
      },
    ],
    cta: 'Reservar consulta gratis',
    contact: 'Contáctanos',
  },
} as const;

/** About Us section introducing La Belle Medspa's mission, history, and clinical standards. */
export function AboutUs() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-8 px-6 pt-16 md:px-12 md:pt-20"
    >
      <div className="rounded-3xl border border-line bg-white p-8 md:p-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-rose">{t.eyebrow}</p>
            <h2
              id="about-heading"
              className="mt-2 font-serif text-4xl font-medium leading-tight text-plum md:text-5xl"
            >
              {t.title}
            </h2>
            <p className="mt-5 leading-relaxed text-ink">{t.p1}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.p2}</p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={BOOKING_URL}
                data-pickspot-open
                data-service="free-consultation"
                className="hover-glow rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-white"
              >
                {t.cta}
              </a>
              <a
                href="/contact"
                className="rounded-full border border-line bg-cream px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:border-rose"
              >
                {t.contact}
              </a>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {t.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line/80 bg-cream/70 p-5"
              >
                <h3 className="font-serif text-2xl text-plum">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
