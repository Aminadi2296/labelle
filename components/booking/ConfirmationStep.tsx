'use client';

import type { Location } from '@/lib/data';
import {
  formatBookingDate,
  formatDuration,
  formatSlotDisplay,
  type BookingService,
} from '@/lib/booking-catalog';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

interface ConfirmationStepProps {
  location: Location;
  service: BookingService;
  date: string;
  time: string;
  bookingRef: string;
  onReset: () => void;
  onClose: () => void;
}

export function ConfirmationStep({
  location,
  service,
  date,
  time,
  bookingRef,
  onReset,
  onClose,
}: ConfirmationStepProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;

  return (
    <div className="py-4 text-center">
      <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
        <svg
          viewBox="0 0 24 24"
          className="size-9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>

      <h3 className="font-serif text-3xl font-medium text-plum">{b.bookedTitle}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">{b.bookedSub}</p>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-line bg-white p-5 text-left text-sm">
        <p className="mb-3 font-semibold text-plum">{b.appointmentDetails}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs sm:text-sm">
          <dt className="text-muted">{b.reference}</dt>
          <dd className="font-mono font-semibold text-ink">{bookingRef}</dd>
          <dt className="text-muted">{b.service}</dt>
          <dd className="font-semibold text-ink">{service.name}</dd>
          <dt className="text-muted">{b.price}</dt>
          <dd className="font-semibold text-rose">{service.priceLabel}</dd>
          <dt className="text-muted">{b.duration}</dt>
          <dd className="font-semibold text-ink">{formatDuration(service.durationMin)}</dd>
          <dt className="text-muted">{b.date}</dt>
          <dd className="font-semibold text-ink">{formatBookingDate(date)}</dd>
          <dt className="text-muted">{b.time}</dt>
          <dd className="font-semibold text-ink">{formatSlotDisplay(time)} PT</dd>
          <dt className="text-muted">{b.location}</dt>
          <dd>
            <span className="block font-semibold text-ink">{location.name}</span>
            <span className="block text-xs text-muted">{location.address}</span>
            <span className="block text-xs text-muted">{location.phone}</span>
          </dd>
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onClose}
          className="hover-glow rounded-full bg-plum px-7 py-3 text-sm font-semibold text-white"
        >
          {b.done}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-plum"
        >
          {b.bookAnother}
        </button>
      </div>
    </div>
  );
}
