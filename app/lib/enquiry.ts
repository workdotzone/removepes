/** Sends a submitted enquiry form to /api/contact. Throws if it was not accepted. */
export async function sendEnquiry(form: HTMLFormElement) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), page: window.location.pathname }),
  });
  if (!res.ok) throw new Error('Enquiry not sent');
}
