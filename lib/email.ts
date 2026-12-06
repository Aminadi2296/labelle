export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ResendEmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface ResendSendResult {
  ok: boolean;
  status: number;
  error?: string;
}

export function getEmailConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY,
    toEmail: process.env.CONTACT_TO_EMAIL,
    fromEmail:
      process.env.CONTACT_FROM_EMAIL || 'La Belle Medspa <onboarding@resend.dev>',
  };
}

/** Sends an email via the Resend REST API without extra SDK dependencies. */
export async function sendResendEmail(
  payload: ResendEmailPayload
): Promise<ResendSendResult> {
  const { apiKey, fromEmail } = getEmailConfig();
  if (!apiKey) {
    return { ok: false, status: 500, error: 'Missing RESEND_API_KEY' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => '');
      return { ok: false, status: res.status, error: errorText };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}

function renderRow(label: string, valueHtml: string, isLast = false): string {
  const border = isLast ? '' : 'border-bottom: 1px solid #ebdde3;';
  return `
    <tr>
      <td style="padding: 12px 16px 12px 0; ${border} color: #5c4352; font-size: 14px; vertical-align: top; width: 130px;">
        ${escapeHtml(label)}
      </td>
      <td style="padding: 12px 0; ${border} color: #2a1220; font-size: 14px; font-weight: 600; text-align: right; vertical-align: top;">
        ${valueHtml}
      </td>
    </tr>
  `;
}

function wrapBrandTemplate(title: string, heading: string, bodyHtml: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title)}</title>
      </head>
      <body style="font-family: Arial, Helvetica, sans-serif; background-color: #fbf6f3; margin: 0; padding: 24px 12px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 10px rgba(85,0,45,0.08);">
          <tr>
            <td style="background-color: #55002D; padding: 28px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;">${escapeHtml(heading)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 28px 24px; color: #2a1220; font-size: 15px; line-height: 1.55;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background-color: #f6e3ec; padding: 14px 24px; text-align: center; color: #5c4352; font-size: 12px;">
              La Belle Medspa · Irvine · Tustin · Henderson — ${new Date().getFullYear()}
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

export interface BookingEmailDetails {
  bookingRef: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string | null;
  serviceName: string;
  priceLabel: string;
  durationLabel: string;
  locationName: string;
  locationAddress: string;
  locationPhone: string;
  formattedDate: string;
  formattedTime: string;
}

export async function sendBookingBusinessNotification(
  toEmail: string,
  details: BookingEmailDetails
): Promise<ResendSendResult> {
  const locationHtml = `${escapeHtml(details.locationName)}<br/><span style="font-weight: 400; color: #5c4352; font-size: 13px;">${escapeHtml(details.locationAddress)}</span>`;
  const notesHtml = details.notes
    ? escapeHtml(details.notes).replace(/\n/g, '<br/>')
    : '';

  const bodyHtml = `
    <p style="margin: 0 0 20px 0;">A new appointment request has been submitted on <strong>La Belle Medspa</strong>.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
      ${renderRow('Booking Ref', escapeHtml(details.bookingRef))}
      ${renderRow('Client', escapeHtml(details.guestName))}
      ${renderRow('Email', escapeHtml(details.guestEmail))}
      ${renderRow('Phone', escapeHtml(details.guestPhone))}
      ${renderRow('Location', locationHtml)}
      ${renderRow('Service', escapeHtml(details.serviceName))}
      ${renderRow('Price', escapeHtml(details.priceLabel))}
      ${renderRow('Duration', escapeHtml(details.durationLabel))}
      ${renderRow('Date', escapeHtml(details.formattedDate))}
      ${renderRow('Time (PT)', escapeHtml(details.formattedTime), !details.notes)}
      ${details.notes ? renderRow('Notes', notesHtml, true) : ''}
    </table>
  `;

  const text = [
    `New Booking Request (${details.bookingRef})`,
    `Client: ${details.guestName}`,
    `Email: ${details.guestEmail}`,
    `Phone: ${details.guestPhone}`,
    `Location: ${details.locationName} (${details.locationAddress})`,
    `Service: ${details.serviceName} (${details.priceLabel}, ${details.durationLabel})`,
    `Date: ${details.formattedDate}`,
    `Time (PT): ${details.formattedTime}`,
    ...(details.notes ? ['', 'Notes:', details.notes] : []),
  ].join('\n');

  return sendResendEmail({
    to: toEmail,
    replyTo: details.guestEmail,
    subject: `New Booking (${details.locationName}): ${details.guestName} — ${details.serviceName} on ${details.formattedDate}`,
    html: wrapBrandTemplate('New Booking', 'New Appointment Request', bodyHtml),
    text,
  });
}

export async function sendBookingClientConfirmation(
  businessReplyTo: string,
  details: BookingEmailDetails
): Promise<ResendSendResult> {
  const locationHtml = `${escapeHtml(details.locationName)}<br/><span style="font-weight: 400; color: #5c4352; font-size: 13px;">${escapeHtml(details.locationAddress)} · ${escapeHtml(details.locationPhone)}</span>`;

  const bodyHtml = `
    <p style="margin: 0 0 12px 0;">Hi ${escapeHtml(details.guestName)},</p>
    <p style="margin: 0 0 20px 0;">Thank you for choosing <strong>La Belle Medspa</strong>. We have received your appointment request and our team will contact you within the next <strong>24 hours</strong> to confirm your appointment:</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
      ${renderRow('Reference', escapeHtml(details.bookingRef))}
      ${renderRow('Service', escapeHtml(details.serviceName))}
      ${renderRow('Price', escapeHtml(details.priceLabel))}
      ${renderRow('Duration', escapeHtml(details.durationLabel))}
      ${renderRow('Date', escapeHtml(details.formattedDate))}
      ${renderRow('Time (PT)', escapeHtml(details.formattedTime))}
      ${renderRow('Location', locationHtml, true)}
    </table>
    <p style="margin: 24px 0 0 0; color: #5c4352; font-size: 13px;">
      Need to reschedule or have a question? Reply to this email or call us at <strong>${escapeHtml(details.locationPhone)}</strong>.
    </p>
  `;

  const text = [
    `Hi ${details.guestName},`,
    '',
    'Thank you for choosing La Belle Medspa. We have received your appointment request and our team will contact you within the next 24 hours to confirm your appointment:',
    `Reference: ${details.bookingRef}`,
    `Service: ${details.serviceName} (${details.priceLabel}, ${details.durationLabel})`,
    `Date: ${details.formattedDate}`,
    `Time (PT): ${details.formattedTime}`,
    `Location: ${details.locationName} — ${details.locationAddress}`,
    `Phone: ${details.locationPhone}`,
    '',
    'Need to reschedule? Reply to this email or call us directly.',
  ].join('\n');

  return sendResendEmail({
    to: details.guestEmail,
    replyTo: businessReplyTo,
    subject: `Appointment Request Received: ${details.serviceName} at La Belle Medspa`,
    html: wrapBrandTemplate(
      'Appointment Request Received',
      'Appointment Request Received',
      bodyHtml
    ),
    text,
  });
}
