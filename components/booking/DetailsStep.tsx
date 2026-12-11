'use client';

import { useState } from 'react';
import type { Location } from '@/lib/data';
import {
  formatBookingDate,
  formatDuration,
  formatSlotDisplay,
  type BookingService,
} from '@/lib/booking-catalog';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';
import { SmsDisclosure } from '@/components/SmsDisclosure';

interface DetailsStepProps {
  location: Location;
  service: BookingService;
  date: string;
  time: string;
  onBack: () => void;
  onConfirmed: (bookingRef: string) => void;
}

const inputClass =
  'mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70';

export function DetailsStep({
  location,
  service,
  date,
  time,
  onBack,
  onConfirmed,
}: DetailsStepProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locationSlug: location.slug,
          serviceId: service.id,
          date,
          time,
          guestName: name,
          guestEmail: email,
          guestPhone: phone,
          notes,
          consent,
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        bookingRef?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.bookingRef) {
        throw new Error(data.error || 'Could not complete your booking. Please try again.');
      }

      onConfirmed(data.bookingRef);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-ink">{b.detailsTitle}</h3>
      <p className="mt-0.5 text-sm text-muted">
        {b.detailsSub}
      </p>

      {/* Booking Summary */}
      <div className="mt-4 rounded-2xl border border-line bg-blush/45 p-4 text-xs">
        <p className="mb-2 text-sm font-semibold text-plum">{b.summaryTitle}</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
          <dt className="text-muted">{b.service}:</dt>
          <dd className="font-semibold text-ink">{service.name}</dd>
          <dt className="text-muted">{b.price}:</dt>
          <dd className="font-semibold text-rose">{service.priceLabel}</dd>
          <dt className="text-muted">{b.duration}:</dt>
          <dd className="font-semibold text-ink">{formatDuration(service.durationMin)}</dd>
          <dt className="text-muted">{b.date}:</dt>
          <dd className="font-semibold text-ink">{formatBookingDate(date)}</dd>
          <dt className="text-muted">{b.time}:</dt>
          <dd className="font-semibold text-ink">{formatSlotDisplay(time)} PT</dd>
          <dt className="text-muted">{b.location}:</dt>
          <dd className="font-semibold text-ink">{location.name}</dd>
        </dl>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-rose/30 bg-rose/10 px-4 py-2.5 text-sm text-rose">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <label className="block text-sm font-medium text-ink">
          {b.fullName}
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            placeholder="Jane Doe"
          />
        </label>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-ink">
            {b.email}
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="jane@example.com"
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            {b.phone}
            <input
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
              placeholder="(949) 555-0123"
            />
          </label>
        </div>

        <SmsDisclosure />

        <label className="block text-sm font-medium text-ink">
          {b.notes}
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={inputClass}
            placeholder={b.notesPlaceholder}
          />
        </label>

        {/* Honeypot anti-spam */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <label className="flex items-start gap-2.5 text-xs text-muted">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-4 accent-plum"
          />
          <span>{b.consent}</span>
        </label>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-muted hover:bg-blush/50 hover:text-ink"
          >
            <span aria-hidden="true">←</span> {b.back}
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="hover-glow flex-1 rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
          >
            {submitting ? b.confirming : b.confirmBooking}
          </button>
        </div>
      </form>
    </div>
  );
}
