'use client';

import type { Location } from '@/lib/data';
import {
  formatBookingDate,
  formatDuration,
  formatSlotDisplay,
  type BookingService,
} from '@/lib/booking-catalog';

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

      <h3 className="font-serif text-3xl font-medium text-plum">You&apos;re booked!</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
        Your appointment request at <strong className="text-ink">La Belle Medspa</strong> has been received. Our team will reach out if anything needs adjustment.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-line bg-white p-5 text-left text-sm">
        <p className="mb-3 font-semibold text-plum">Appointment Details</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs sm:text-sm">
          <dt className="text-muted">Reference</dt>
          <dd className="font-mono font-semibold text-ink">{bookingRef}</dd>
          <dt className="text-muted">Service</dt>
          <dd className="font-semibold text-ink">{service.name}</dd>
          <dt className="text-muted">Price</dt>
          <dd className="font-semibold text-rose">{service.priceLabel}</dd>
          <dt className="text-muted">Duration</dt>
          <dd className="font-semibold text-ink">{formatDuration(service.durationMin)}</dd>
          <dt className="text-muted">Date</dt>
          <dd className="font-semibold text-ink">{formatBookingDate(date)}</dd>
          <dt className="text-muted">Time</dt>
          <dd className="font-semibold text-ink">{formatSlotDisplay(time)} PT</dd>
          <dt className="text-muted">Location</dt>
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
          Done
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-plum"
        >
          Book Another Appointment
        </button>
      </div>
    </div>
  );
}
