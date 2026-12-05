'use client';

import { useMemo, useState } from 'react';
import {
  formatSlotDisplay,
  getAvailableTimeSlots,
  getTodayInPacific,
  type BookingService,
  type LocationSlug,
} from '@/lib/booking-catalog';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

interface DateTimeStepProps {
  locationSlug: LocationSlug;
  service: BookingService;
  initialDate: string;
  initialTime: string;
  onSelect: (date: string, time: string) => void;
  onBack: () => void;
}

function getNextOpenDate(locationSlug: LocationSlug, durationMin: number): string {
  const today = getTodayInPacific();
  const base = new Date(`${today}T12:00:00Z`);
  for (let offset = 0; offset < 14; offset++) {
    const candidate = new Date(base.getTime() + offset * 86_400_000)
      .toISOString()
      .slice(0, 10);
    if (getAvailableTimeSlots(locationSlug, candidate, durationMin).length > 0) {
      return candidate;
    }
  }
  return today;
}

export function DateTimeStep({
  locationSlug,
  service,
  initialDate,
  initialTime,
  onSelect,
  onBack,
}: DateTimeStepProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;
  const minDate = useMemo(() => getTodayInPacific(), []);
  const [date, setDate] = useState(
    () => initialDate || getNextOpenDate(locationSlug, service.durationMin)
  );
  const [time, setTime] = useState(initialTime);

  const slots = useMemo(
    () => getAvailableTimeSlots(locationSlug, date, service.durationMin),
    [locationSlug, date, service.durationMin]
  );

  const selectedTimeValid = slots.includes(time);

  function handleDateChange(nextDate: string) {
    setDate(nextDate);
    setTime('');
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-ink">{b.chooseDateTimeTitle}</h3>
      <p className="mt-0.5 text-sm text-muted">
        {b.chooseDateTimeSub}{' '}
        <strong className="text-ink">{service.name}</strong>.
      </p>

      <div className="mt-5">
        <label className="block text-sm font-semibold text-ink">
          {b.selectDate}
          <input
            type="date"
            value={date}
            min={minDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="mt-1.5 block w-full max-w-[220px] rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink"
          />
        </label>
        <p className="mt-1 text-xs text-muted">{b.clinicHours}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold text-ink">{b.availableTimes}</p>
        {slots.length === 0 ? (
          <p className="mt-2 rounded-xl border border-line bg-cream px-4 py-3 text-sm text-muted">
            {b.noSlots}
          </p>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {slots.map((slot) => {
              const active = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-plum bg-plum text-white'
                      : 'border-line bg-white text-ink hover:border-rose/60 hover:bg-blush/35'
                  }`}
                >
                  {formatSlotDisplay(slot)}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-7 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-muted hover:bg-blush/50 hover:text-ink"
        >
          <span aria-hidden="true">←</span> {b.back}
        </button>
        <button
          type="button"
          disabled={!date || !selectedTimeValid}
          onClick={() => onSelect(date, time)}
          className="hover-glow inline-flex items-center gap-1.5 rounded-full bg-rose px-6 py-2.5 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
        >
          {b.continue} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
