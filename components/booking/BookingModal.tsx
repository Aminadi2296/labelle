'use client';

import { useCallback, useEffect, useState } from 'react';
import { locations, type Location } from '@/lib/data';
import {
  findBookingService,
  isServiceAvailableAtLocation,
  isValidLocationSlug,
  type BookingService,
  type LocationSlug,
} from '@/lib/booking-catalog';
import { LocationStep } from './LocationStep';
import { ServiceStep } from './ServiceStep';
import { DateTimeStep } from './DateTimeStep';
import { DetailsStep } from './DetailsStep';
import { ConfirmationStep } from './ConfirmationStep';
import { useLanguage } from '@/components/LanguageProvider';
import { uiCopy } from '@/lib/i18n';

interface BookingModalProps {
  showFloatingButton?: boolean;
}

function parseTriggerParams(el: Element): { location?: string; service?: string } {
  let location = el.getAttribute('data-location') ?? undefined;
  let service = el.getAttribute('data-service') ?? undefined;

  const href = el.getAttribute('href');
  if (href && href.includes('?')) {
    const query = href.slice(href.indexOf('?') + 1);
    const params = new URLSearchParams(query);
    if (!location) location = params.get('location') ?? undefined;
    if (!service) service = params.get('service') ?? undefined;
  }

  return { location, service };
}

/** Native 4-step booking modal replacing the external Pickspot iframe widget. */
export function BookingModal({ showFloatingButton = false }: BookingModalProps) {
  const { lang } = useLanguage();
  const b = uiCopy[lang].booking;
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [selectedService, setSelectedService] = useState<BookingService | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [serviceNotice, setServiceNotice] = useState<string | null>(null);

  const openModal = useCallback((opts?: { location?: string; service?: string }) => {
    const loc =
      opts?.location && isValidLocationSlug(opts.location)
        ? locations.find((l) => l.slug === opts.location) ?? null
        : null;
    const svc = findBookingService(opts?.service);

    setBookingRef(null);
    setDate('');
    setTime('');
    setServiceNotice(null);

    if (loc && svc) {
      if (isServiceAvailableAtLocation(svc, loc.slug as LocationSlug)) {
        setSelectedLocation(loc);
        setSelectedService(svc);
        setStep(2);
      } else {
        setSelectedLocation(loc);
        setSelectedService(null);
        setServiceNotice(
          `${svc.name} is only available at our California locations (Irvine & Tustin). Choose another treatment for ${loc.name}.`
        );
        setStep(1);
      }
    } else if (loc) {
      setSelectedLocation(loc);
      setSelectedService(null);
      setStep(1);
    } else if (svc) {
      setSelectedLocation(null);
      setSelectedService(svc);
      setStep(0);
    } else {
      setSelectedLocation(null);
      setSelectedService(null);
      setStep(0);
    }

    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  // Listen to any [data-booking-open] or [data-pickspot-open] trigger across the site
  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const trigger = target?.closest('[data-booking-open], [data-pickspot-open]');
      if (!trigger) return;
      e.preventDefault();
      openModal(parseTriggerParams(trigger));
    }

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [openModal]);

  // Lock body scroll and close on Escape while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeModal();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, closeModal]);

  function handleLocationSelect(loc: Location) {
    setSelectedLocation(loc);
    setDate('');
    setTime('');
    setServiceNotice(null);

    if (selectedService) {
      if (isServiceAvailableAtLocation(selectedService, loc.slug as LocationSlug)) {
        setStep(2);
      } else {
        setServiceNotice(
          `${selectedService.name} is only available at our California locations (Irvine & Tustin). Choose another treatment for ${loc.name}.`
        );
        setSelectedService(null);
        setStep(1);
      }
    } else {
      setStep(1);
    }
  }

  function handleServiceSelect(svc: BookingService) {
    setSelectedService(svc);
    setServiceNotice(null);
    setDate('');
    setTime('');
    setStep(2);
  }

  return (
    <>
      {showFloatingButton && (
        <button
          type="button"
          onClick={() => openModal()}
          className="hover-glow fixed bottom-6 right-6 z-40 rounded-full bg-plum px-6 py-3.5 text-sm font-semibold text-white shadow-xl transition-transform hover:-translate-y-0.5"
        >
          📅 Book Appointment
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book an appointment at La Belle Medspa"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-3 backdrop-blur-sm sm:p-4"
        >
          <div className="relative flex max-h-[92vh] w-full max-w-[720px] flex-col overflow-hidden rounded-[20px] bg-cream shadow-2xl">
            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close booking modal"
              className="absolute right-4 top-4 z-20 grid size-9 place-items-center rounded-full border border-line bg-white/95 text-sm font-semibold text-muted shadow-sm transition-colors hover:bg-blush hover:text-plum"
            >
              ✕
            </button>

            <div className="booking-scroll overflow-y-auto">
              <div className="px-5 py-6 sm:px-8 sm:py-7">
              {bookingRef && selectedLocation && selectedService ? (
                <ConfirmationStep
                  location={selectedLocation}
                  service={selectedService}
                  date={date}
                  time={time}
                  bookingRef={bookingRef}
                  onReset={() => openModal()}
                  onClose={closeModal}
                />
              ) : (
                <>
                  {/* Header */}
                  <div className="text-center">
                    <h2 className="font-serif text-3xl font-medium text-plum sm:text-4xl">
                      La Belle Medspa
                    </h2>
                    <p className="mt-1 text-xs text-muted sm:text-sm">
                      {b.subtitle}
                    </p>
                  </div>

                  {/* 4-Step Stepper */}
                  <ol
                    aria-label="Booking progress"
                    className="mt-5 grid grid-cols-4 gap-2"
                  >
                    {b.steps.map((label, idx) => {
                      const done = idx < step;
                      const current = idx === step;
                      return (
                        <li key={label} className="flex flex-col items-center text-center">
                          <span
                            className={`grid size-7 place-items-center rounded-full text-xs font-bold transition-colors ${
                              done
                                ? 'bg-rose text-white'
                                : current
                                  ? 'bg-plum text-white'
                                  : 'border border-line bg-white text-muted'
                            }`}
                          >
                            {done ? '✓' : idx + 1}
                          </span>
                          <span
                            className={`mt-1 text-[11px] font-medium sm:text-xs ${
                              current || done ? 'text-plum' : 'text-muted'
                            }`}
                          >
                            {label}
                          </span>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Active step card */}
                  <div className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                    {step === 0 && (
                      <LocationStep
                        selectedSlug={(selectedLocation?.slug as LocationSlug) ?? null}
                        preselectedService={selectedService}
                        onSelect={handleLocationSelect}
                      />
                    )}

                    {step === 1 && selectedLocation && (
                      <ServiceStep
                        locationSlug={selectedLocation.slug as LocationSlug}
                        locationName={selectedLocation.name}
                        selectedId={selectedService?.id ?? null}
                        notice={serviceNotice}
                        onSelect={handleServiceSelect}
                        onBack={() => setStep(0)}
                      />
                    )}

                    {step === 2 && selectedLocation && selectedService && (
                      <DateTimeStep
                        locationSlug={selectedLocation.slug as LocationSlug}
                        service={selectedService}
                        initialDate={date}
                        initialTime={time}
                        onSelect={(nextDate, nextTime) => {
                          setDate(nextDate);
                          setTime(nextTime);
                          setStep(3);
                        }}
                        onBack={() => setStep(1)}
                      />
                    )}

                    {step === 3 && selectedLocation && selectedService && (
                      <DetailsStep
                        location={selectedLocation}
                        service={selectedService}
                        date={date}
                        time={time}
                        onBack={() => setStep(2)}
                        onConfirmed={(ref) => setBookingRef(ref)}
                      />
                    )}
                  </div>
                </>
              )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
