export function formatINR(amount) {
  return `₹${new Intl.NumberFormat('en-IN').format(Number(amount) || 0)}`;
}

export function buildWhatsAppUrl(rawNumber, message = '') {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email, subject, body) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${email}?${params.toString()}`;
}
