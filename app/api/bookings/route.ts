import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { locations } from '@/lib/data';
import {
  findBookingService,
  formatBookingDate,
  formatDuration,
  formatSlotDisplay,
  getAvailableTimeSlots,
  isServiceAvailableAtLocation,
  isValidLocationSlug,
} from '@/lib/booking-catalog';
import {
  getEmailConfig,
  sendBookingBusinessNotification,
  sendBookingClientConfirmation,
} from '@/lib/email';

interface BookingRequestBody {
  locationSlug?: string;
  serviceId?: string;
  date?: string;
  time?: string;
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  notes?: string;
  consent?: boolean;
  website?: string;
}

function generateBookingRef(): string {
  return `LB-${randomBytes(3).toString('hex').toUpperCase()}`;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as BookingRequestBody | null;
  if (!body) {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot anti-spam: silently succeed for bots
  if (body.website) {
    return NextResponse.json({ ok: true, bookingRef: 'LB-000000' }, { status: 200 });
  }

  const locationSlug = body.locationSlug?.trim();
  const serviceId = body.serviceId?.trim();
  const date = body.date?.trim() ?? '';
  const time = body.time?.trim() ?? '';
  const guestName = body.guestName?.trim() ?? '';
  const guestEmail = body.guestEmail?.trim() ?? '';
  const guestPhone = body.guestPhone?.trim() ?? '';
  const notes = body.notes?.trim() || null;

  if (!isValidLocationSlug(locationSlug)) {
    return NextResponse.json({ ok: false, error: 'Please select a valid location.' }, { status: 400 });
  }

  const matchedLocation = locations.find((l) => l.slug === locationSlug);
  const service = findBookingService(serviceId);
  if (!matchedLocation || !service) {
    return NextResponse.json({ ok: false, error: 'Please select a valid service and location.' }, { status: 400 });
  }

  if (!isServiceAvailableAtLocation(service, locationSlug)) {
    return NextResponse.json(
      { ok: false, error: `${service.name} is only available at our California locations (Irvine & Tustin).` },
      { status: 400 }
    );
  }

  const validSlots = getAvailableTimeSlots(locationSlug, date, service.durationMin);
  if (!validSlots.includes(time)) {
    return NextResponse.json(
      { ok: false, error: 'Please choose an available date and time.' },
      { status: 400 }
    );
  }

  if (!guestName || !/^\S+@\S+\.\S+$/.test(guestEmail) || !guestPhone || body.consent !== true) {
    return NextResponse.json(
      { ok: false, error: 'Please complete your name, valid email, phone number, and consent.' },
      { status: 400 }
    );
  }

  const { apiKey, toEmail } = getEmailConfig();
  if (!apiKey || !toEmail) {
    console.error('[Bookings] Missing RESEND_API_KEY or CONTACT_TO_EMAIL');
    return NextResponse.json(
      { ok: false, error: 'Booking email service is not configured. Please call us directly.' },
      { status: 500 }
    );
  }

  const bookingRef = generateBookingRef();
  const emailDetails = {
    bookingRef,
    guestName,
    guestEmail,
    guestPhone,
    notes,
    serviceName: service.name,
    priceLabel: service.priceLabel,
    durationLabel: formatDuration(service.durationMin),
    locationName: matchedLocation.name,
    locationAddress: `${matchedLocation.address}, ${matchedLocation.city}, ${matchedLocation.state} ${matchedLocation.zip}`,
    locationPhone: matchedLocation.phone,
    formattedDate: formatBookingDate(date),
    formattedTime: formatSlotDisplay(time),
  };

  const bizRes = await sendBookingBusinessNotification(toEmail, emailDetails);

  if (!bizRes.ok) {
    console.error('[Bookings] Business notification failed:', bizRes.status, bizRes.error);
    return NextResponse.json(
      { ok: false, error: 'Could not complete your booking right now. Please try again or call us.' },
      { status: 502 }
    );
  }

  const clientRes = await sendBookingClientConfirmation(toEmail, emailDetails);

  if (!clientRes.ok) {
    console.warn('[Bookings] Client confirmation email failed (business notified):', clientRes.status, clientRes.error);
  }

  return NextResponse.json(
    { ok: true, bookingRef, clientEmailSent: clientRes.ok },
    { status: 201 }
  );
}
