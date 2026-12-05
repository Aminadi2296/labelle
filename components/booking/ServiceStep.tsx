'use client';

import { useMemo, useState } from 'react';
import {
  BOOKING_CATEGORIES,
  formatDuration,
  getServicesForLocation,
  type BookingCategory,
  type BookingService,
  type LocationSlug,
} from '@/lib/booking-catalog';
import { useLanguage } from '@/components/LanguageProvider';
import { categoryLabels, uiCopy } from '@/lib/i18n';

interface ServiceStepProps {
  locationSlug: LocationSlug;
  locationName: string;
  selectedId: string | null;
  notice?: string | null;
  onSelect: (service: BookingService) => void;
  onBack: () => void;
}

export function ServiceStep({
  locationSlug,
  locationName,
  selectedId,
  notice,
  onSelect,
  onBack,
}: ServiceStepProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;
  const [activeCategory, setActiveCategory] = useState<BookingCategory | 'All'>('All');

  const availableServices = useMemo(
    () => getServicesForLocation(locationSlug),
    [locationSlug]
  );

  const grouped = useMemo(() => {
    return BOOKING_CATEGORIES.map((category) => ({
      category,
      services: availableServices.filter((s) => s.category === category),
    })).filter((g) => g.services.length > 0);
  }, [availableServices]);

  const visibleGroups =
    activeCategory === 'All'
      ? grouped
      : grouped.filter((g) => g.category === activeCategory);

  return (
    <div>
      <h3 className="text-lg font-semibold text-ink">{b.chooseServiceTitle}</h3>
      <p className="mt-0.5 text-sm text-muted">
        {b.showingTreatmentsAt} <strong className="text-ink">{locationName}</strong>.
      </p>

      {notice && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          {notice}
        </div>
      )}

      {/* Category filter pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveCategory('All')}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
            activeCategory === 'All'
              ? 'bg-plum text-white'
              : 'border border-line bg-white text-muted hover:border-rose/50 hover:text-ink'
          }`}
        >
          {b.all}
        </button>
        {grouped.map((g) => (
          <button
            key={g.category}
            type="button"
            onClick={() => setActiveCategory(g.category)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeCategory === g.category
                ? 'bg-plum text-white'
                : 'border border-line bg-white text-muted hover:border-rose/50 hover:text-ink'
            }`}
          >
            {categoryLabels[g.category][lang]}
          </button>
        ))}
      </div>

      {/* Grouped service cards */}
      <div className="mt-5 space-y-6">
        {visibleGroups.map((group) => (
          <div key={group.category}>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              {categoryLabels[group.category][lang]}
            </p>
            <div className="mt-1.5 border-t border-line pt-3 space-y-2.5">
              {group.services.map((service) => {
                const isSelected = selectedId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onSelect(service)}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-plum bg-blush/35 ring-2 ring-plum/20'
                        : 'border-line bg-white hover:border-rose/60 hover:shadow-sm'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">{service.name}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {service.description}
                      </span>
                      <span className="mt-1 inline-block text-xs font-medium text-muted">
                        {formatDuration(service.durationMin)}
                      </span>
                    </span>
                    <span className="shrink-0 text-right text-sm font-bold text-plum">
                      {service.priceLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-muted hover:bg-blush/50 hover:text-ink"
        >
          <span aria-hidden="true">←</span> {b.back}
        </button>
      </div>
    </div>
  );
}
