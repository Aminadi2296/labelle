'use client';

import { locations, type Location } from '@/lib/data';
import {
  isServiceAvailableAtLocation,
  type BookingService,
  type LocationSlug,
} from '@/lib/booking-catalog';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

interface LocationStepProps {
  selectedSlug: LocationSlug | null;
  preselectedService: BookingService | null;
  onSelect: (location: Location) => void;
}

export function LocationStep({
  selectedSlug,
  preselectedService,
  onSelect,
}: LocationStepProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;

  return (
    <div>
      <h3 className="text-lg font-semibold text-ink">{b.chooseLocationTitle}</h3>
      <p className="mt-0.5 text-sm text-muted">
        {b.chooseLocationSub}
      </p>

      {preselectedService && (
        <div className="mt-4 rounded-xl border border-line bg-blush/50 px-4 py-2.5 text-sm text-ink">
          {b.selectedTreatment}{' '}
          <strong className="text-plum">{preselectedService.name}</strong>{' '}
          <span className="font-semibold text-rose">({preselectedService.priceLabel})</span>
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {locations.map((loc) => {
          const slug = loc.slug as LocationSlug;
          const isSelected = selectedSlug === slug;
          const compatible = preselectedService
            ? isServiceAvailableAtLocation(preselectedService, slug)
            : true;

          return (
            <button
              key={loc.slug}
              type="button"
              onClick={() => onSelect(loc)}
              className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-plum bg-blush/35 ring-2 ring-plum/20'
                  : 'border-line bg-white hover:border-rose/60 hover:shadow-sm'
              }`}
            >
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-blush text-plum"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{loc.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{loc.address}</span>
                <span className="block text-xs text-muted">{loc.phone}</span>
                {!compatible && (
                  <span className="mt-1.5 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                    {b.caOnlyBadge}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
