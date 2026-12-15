export type LocationSlug = 'irvine' | 'tustin' | 'henderson';

export type BookingCategory =
  | 'Consultation'
  | 'Specials & Memberships'
  | 'Injectables'
  | 'Dermal Fillers'
  | 'Anti-Aging & Facials'
  | 'Laser Treatments'
  | 'Body & Wellness'
  | 'Plastic Surgery'
  | "Men's Care";

export interface BookingService {
  id: string;
  category: BookingCategory;
  name: string;
  menuName?: string;
  description: string;
  durationMin: number;
  priceLabel: string;
  /** If omitted, available at all locations. */
  locations?: LocationSlug[];
  /** Whether to include in the Service Menu on /services. */
  showInMenu?: boolean;
  /** Optional mapping from /services/[slug] for automatic preselection. */
  servicePageSlug?: string;
}

export interface LocationSchedule {
  timezone: 'America/Los_Angeles';
  /** 0 = Sunday ... 6 = Saturday */
  openDays: number[];
  startTime: string; // "09:00"
  endTime: string; // "18:00"
  slotStepMin: number;
}

export const CLINIC_TIMEZONE = 'America/Los_Angeles' as const;

export const BOOKING_CATEGORIES: BookingCategory[] = [
  'Consultation',
  'Specials & Memberships',
  'Injectables',
  'Dermal Fillers',
  'Anti-Aging & Facials',
  'Laser Treatments',
  'Body & Wellness',
  'Plastic Surgery',
  "Men's Care",
];

export const locationSchedules: Record<LocationSlug, LocationSchedule> = {
  irvine: {
    timezone: CLINIC_TIMEZONE,
    openDays: [1, 2, 3, 4, 5, 6],
    startTime: '09:00',
    endTime: '18:00',
    slotStepMin: 30,
  },
  tustin: {
    timezone: CLINIC_TIMEZONE,
    openDays: [1, 2, 3, 4, 5, 6],
    startTime: '09:00',
    endTime: '18:00',
    slotStepMin: 30,
  },
  henderson: {
    timezone: CLINIC_TIMEZONE,
    openDays: [1, 2, 3, 4, 5, 6],
    startTime: '09:00',
    endTime: '18:00',
    slotStepMin: 30,
  },
};

export const bookingServices: BookingService[] = [
  {
    id: 'free-consultation',
    category: 'Consultation',
    name: 'Free Consultation',
    description: 'Personalized skin and aesthetic assessment with our team.',
    durationMin: 30,
    priceLabel: 'Free',
  },
  {
    id: 'holiday-glow-special',
    category: 'Specials & Memberships',
    name: 'Holiday Glow Special (50% Off)',
    description:
      '50 units Botox®, 1 Dermal Filler, Fractional RF Microneedling with DNA Serum, 2 cc Sculptra® & 1 Geneo Facial (Regular $1,999 · Buy Now, Use Later).',
    durationMin: 90,
    priceLabel: '$999',
  },
  {
    id: 'botox-50-special',
    category: 'Specials & Memberships',
    name: 'Botox® 50 Units + Free Lips Offer',
    description: 'Limited-time offer: 50 units of Botox® including complimentary lips.',
    durationMin: 30,
    priceLabel: '$350',
  },
  {
    id: 'pretty-girl-glow-up',
    category: 'Specials & Memberships',
    name: 'Pretty Girl Glow-Up Special',
    description: '60 units Botox®, 2 Versa fillers, and RF Microneedling + PDRN Salmon DNA facial.',
    durationMin: 90,
    priceLabel: '$1,500',
  },
  {
    id: 'vip-beauty-membership',
    category: 'Specials & Memberships',
    name: 'VIP Beauty Membership (6 Months)',
    description: '100u Botox®, 3 filler syringes, 6 cc Sculptra®, 3 RF Microneedling & 3 Geneo® facials.',
    durationMin: 30,
    priceLabel: '$2,500',
  },
  {
    id: 'collagen-club-membership',
    category: 'Specials & Memberships',
    name: 'Sculptra® Membership — Collagen Club (12 Months)',
    description: 'Sculptra® 2 cc per treatment + 6 Fractional RF Microneedling sessions with Exosomes.',
    durationMin: 30,
    priceLabel: '$1,999',
  },
  {
    id: 'botox-unit',
    category: 'Injectables',
    name: 'Botox®',
    description: 'Smooth fine lines with natural-looking results. Free facial when you spend $399.',
    durationMin: 30,
    priceLabel: '$10/unit',
    showInMenu: true,
    servicePageSlug: 'botox',
  },
  {
    id: 'botox-40',
    category: 'Injectables',
    name: 'Botox® Special (40 units)',
    description: '40 units of Botox® customized to your facial anatomy.',
    durationMin: 30,
    priceLabel: '$299',
    showInMenu: true,
  },
  {
    id: 'botox-50',
    category: 'Injectables',
    name: 'Botox® (50 units)',
    description: '50 units of Botox® for forehead, frown lines, and crow’s feet.',
    durationMin: 30,
    priceLabel: '$350',
    showInMenu: true,
  },
  {
    id: 'botox-60',
    category: 'Injectables',
    name: 'Botox® (60 units)',
    description: '60 units of Botox®. Includes a free facial when you spend $399.',
    durationMin: 30,
    priceLabel: '$399',
    showInMenu: true,
  },
  {
    id: 'dysport',
    category: 'Injectables',
    name: 'Dysport®',
    description: 'Fast-acting wrinkle relaxer for smooth, natural movement.',
    durationMin: 30,
    priceLabel: '$5/unit',
    showInMenu: true,
  },
  {
    id: 'dermal-filler-full',
    category: 'Dermal Fillers',
    name: 'Dermal Filler (1 cc)',
    description: 'Full syringe for lips, cheeks, chin, or jawline contouring.',
    durationMin: 45,
    priceLabel: '$499',
    showInMenu: true,
    servicePageSlug: 'lip-fillers',
  },
  {
    id: 'dermal-filler-half',
    category: 'Dermal Fillers',
    name: 'Dermal Filler (0.5 cc)',
    description: 'Subtle half-syringe volume and definition.',
    durationMin: 30,
    priceLabel: '$299',
    showInMenu: true,
  },
  {
    id: 'sculptra-1',
    category: 'Injectables',
    name: 'Sculptra® 1 vial (8 cc)',
    description: 'Collagen biostimulator to gradually restore facial volume.',
    durationMin: 45,
    priceLabel: '$699',
    showInMenu: true,
    servicePageSlug: 'sculptra',
  },
  {
    id: 'sculptra-2',
    category: 'Injectables',
    name: 'Sculptra® 2 vials (16 cc)',
    description: 'Includes a FREE Fractional RF Microneedling session.',
    durationMin: 60,
    priceLabel: '$999',
    showInMenu: true,
  },
  {
    id: 'rf-microneedling',
    category: 'Anti-Aging & Facials',
    name: 'Fractional RF Microneedling',
    description: 'Tighter, smoother, and glowing skin with minimal downtime.',
    durationMin: 60,
    priceLabel: '$299',
    showInMenu: true,
    servicePageSlug: 'rf-microneedling',
  },
  {
    id: 'rf-microneedling-exosomes',
    category: 'Anti-Aging & Facials',
    name: 'Fractional RF Microneedling + Exosomes',
    description: 'Fractional RF Microneedling enhanced with regenerative Exosomes.',
    durationMin: 60,
    priceLabel: '$399',
    showInMenu: true,
  },
  {
    id: 'rf-microneedling-vamp',
    category: 'Anti-Aging & Facials',
    name: 'Fractional RF Microneedling + Vamp Booster',
    description: 'Fractional RF Microneedling paired with Vamp Booster.',
    durationMin: 60,
    priceLabel: '$499',
    showInMenu: true,
  },
  {
    id: 'rf-microneedling-prp',
    category: 'Anti-Aging & Facials',
    name: 'Fractional RF Microneedling + PRP Plasma',
    description: 'Fractional RF Microneedling combined with PRP Plasma therapy.',
    durationMin: 60,
    priceLabel: '$499',
    showInMenu: true,
  },
  {
    id: 'geneo-facial',
    category: 'Anti-Aging & Facials',
    name: 'Geneo® facial',
    description: 'Exfoliate, oxygenate, and nourish for an instant glow.',
    durationMin: 60,
    priceLabel: '$199',
    showInMenu: true,
    servicePageSlug: 'geneo-facial',
  },
  {
    id: 'thermage',
    category: 'Anti-Aging & Facials',
    name: 'Thermage',
    description: 'Non-invasive radiofrequency skin tightening.',
    durationMin: 60,
    priceLabel: '$299',
    showInMenu: true,
  },
  {
    id: 'glace-treatment',
    category: 'Anti-Aging & Facials',
    name: 'Glacé Treatment',
    description: 'Custom facial treatment tailored after a skin analysis.',
    durationMin: 60,
    priceLabel: 'Price on consultation',
    servicePageSlug: 'glace-treatment',
  },
  {
    id: 'carbon-laser',
    category: 'Laser Treatments',
    name: 'Carbon laser',
    menuName: 'Carbon laser (CA only)',
    description: 'Deep pore clarifying laser facial. Available at California locations only.',
    durationMin: 45,
    priceLabel: '$199',
    locations: ['irvine', 'tustin'],
    showInMenu: true,
  },
  {
    id: 'ipl-laser',
    category: 'Laser Treatments',
    name: 'IPL laser',
    menuName: 'IPL laser (CA only)',
    description: 'Targeted light therapy for pigmentation and skin rejuvenation. California only.',
    durationMin: 45,
    priceLabel: '$199',
    locations: ['irvine', 'tustin'],
    showInMenu: true,
    servicePageSlug: 'ipl-laser',
  },
  {
    id: 'co2-laser',
    category: 'Laser Treatments',
    name: 'CO2 laser',
    menuName: 'CO2 laser (CA only)',
    description: 'Resurfacing laser for texture, fine lines, and tone. California only.',
    durationMin: 60,
    priceLabel: '$299',
    locations: ['irvine', 'tustin'],
    showInMenu: true,
  },
  {
    id: 'endolaser',
    category: 'Laser Treatments',
    name: 'Endolaser',
    menuName: 'Endolaser (CA only)',
    description: 'Minimally invasive laser lifting and tightening. California only.',
    durationMin: 90,
    priceLabel: '$2,999',
    locations: ['irvine', 'tustin'],
    showInMenu: true,
  },
  {
    id: 'laser-hair-removal',
    category: 'Laser Treatments',
    name: 'Laser hair removal',
    description: 'Long-lasting smoothness with precise laser care.',
    durationMin: 45,
    priceLabel: 'From $199',
    showInMenu: true,
    servicePageSlug: 'laser-hair-removal',
  },
  {
    id: 'laserlift',
    category: 'Body & Wellness',
    name: 'Laserlift (Endolift)',
    description: 'Minimally invasive body contouring planned after consultation.',
    durationMin: 60,
    priceLabel: 'Price on consultation',
    servicePageSlug: 'laserlift',
  },
  {
    id: 'iv-drip',
    category: 'Body & Wellness',
    name: 'IV Drip Therapy',
    description: 'Hydration, energy, and wellness drips. Free Geneo® facial on Fri/Sat with 1000 ml drip.',
    durationMin: 60,
    priceLabel: 'Price on consultation',
    servicePageSlug: 'iv-drip',
  },
  {
    id: 'plastic-surgery-consult',
    category: 'Plastic Surgery',
    name: 'Plastic Surgery Consultation',
    description: 'Meet with our board-certified plastic surgery team.',
    durationMin: 45,
    priceLabel: 'Free',
    servicePageSlug: 'plastic-surgery',
  },
  {
    id: 'mens-care-consult',
    category: "Men's Care",
    name: "Men's Care & Aesthetics Consultation",
    description: 'Brotox, jawline contouring, facials, and laser care tailored for men.',
    durationMin: 30,
    priceLabel: 'Free',
  },
];

export function isValidLocationSlug(value: string | null | undefined): value is LocationSlug {
  return value === 'irvine' || value === 'tustin' || value === 'henderson';
}

export function isServiceAvailableAtLocation(
  service: BookingService,
  locationSlug: LocationSlug
): boolean {
  if (!service.locations || service.locations.length === 0) return true;
  return service.locations.includes(locationSlug);
}

export function getServicesForLocation(locationSlug: LocationSlug): BookingService[] {
  return bookingServices.filter((s) => isServiceAvailableAtLocation(s, locationSlug));
}

export function findBookingService(idOrSlug: string | null | undefined): BookingService | null {
  if (!idOrSlug) return null;
  return (
    bookingServices.find((s) => s.id === idOrSlug || s.servicePageSlug === idOrSlug) ?? null
  );
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function formatSlotDisplay(slot: string): string {
  const [h, m] = slot.split(':').map(Number);
  const period = h < 12 ? 'AM' : 'PM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

export function getTodayInPacific(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getNowMinutesInPacific(): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CLINIC_TIMEZONE,
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  return hour * 60 + minute;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function toHHMM(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Generates available "HH:MM" slots for a given location, YYYY-MM-DD date, and duration.
 * Filters out closed days and past slots (with a 60-minute lead time when booking today in PT).
 */
export function getAvailableTimeSlots(
  locationSlug: LocationSlug,
  dateStr: string,
  durationMin: number
): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return [];
  const today = getTodayInPacific();
  if (dateStr < today) return [];

  const schedule = locationSchedules[locationSlug];
  const dayOfWeek = new Date(`${dateStr}T12:00:00Z`).getUTCDay();
  if (!schedule.openDays.includes(dayOfWeek)) return [];

  const start = toMinutes(schedule.startTime);
  const end = toMinutes(schedule.endTime);
  const minAllowedToday = dateStr === today ? getNowMinutesInPacific() + 60 : -1;

  const slots: string[] = [];
  for (let cur = start; cur + durationMin <= end; cur += schedule.slotStepMin) {
    if (cur < minAllowedToday) continue;
    slots.push(toHHMM(cur));
  }
  return slots;
}

export function formatBookingDate(dateStr: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const d = new Date(`${dateStr}T12:00:00Z`);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}
