import nodemailer from 'nodemailer';

/**
 * Emails each website enquiry to the owner through Gmail (same setup as our other sites).
 *
 * Set in Vercel → Project → Settings → Environment Variables:
 *   GMAIL_USER          the owner's Gmail address: sends the enquiries and receives them
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password for that account
 *   LEAD_EMAIL_TO       optional: send enquiries to a different address
 * This repository is public, so keep addresses and passwords out of the code.
 */
/** Exact subject requested by the owner. Do not "correct" it: inbox filters may rely on it. */
const SUBJECT = 'Enquery from Remove Pest';

const FIELDS = ['name', 'phone', 'email', 'service', 'area', 'message', 'page'] as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Invalid request' }, { status: 400 });

  // Hidden field: only spam bots fill it in.
  if (body.website) return Response.json({ success: true });

  const text = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim().slice(0, 2000) : '');
  const email = text('email');
  if (!text('name') || text('phone').replace(/\D/g, '').length < 8) {
    return Response.json({ error: 'Name and a valid phone number are required' }, { status: 400 });
  }

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!user || !pass) {
    console.error('Enquiry not sent: GMAIL_USER / GMAIL_APP_PASSWORD are not set');
    return Response.json({ error: 'Email is not set up' }, { status: 500 });
  }

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  try {
    await transport.sendMail({
      from: { name: 'RemovePest Website', address: user },
      to: process.env.LEAD_EMAIL_TO?.trim() || user,
      replyTo: /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ? email : undefined,
      subject: SUBJECT,
      text: FIELDS.filter(text)
        .map((key) => `${key[0].toUpperCase()}${key.slice(1)}: ${text(key)}`)
        .join('\n'),
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error('Enquiry email failed:', error);
    return Response.json({ error: 'Failed to send' }, { status: 500 });
  }
}
