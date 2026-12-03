export const WEBSITE_REGEX = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const INSTAGRAM_HANDLE_REGEX = /^@?[A-Za-z0-9._]{1,30}$/;
export const INSTAGRAM_URL_REGEX =
  /^https?:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._]{1,30}\/?(\?[^\s]*)?$/i;
export const WHATSAPP_REGEX = /^\+?[0-9\s()-]{7,20}$/;

export function formatWebsiteHref(website = '') {
  const trimmed = String(website || '').trim();
  if (!trimmed) return '#';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function formatWebsiteLabel(website = '') {
  return String(website || '').trim();
}

export function formatInstagramHref(instagram = '') {
  const trimmed = String(instagram || '').trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const handle = trimmed.replace(/^@/, '');
  return `https://www.instagram.com/${handle}/`;
}

export function formatInstagramLabel(instagram = '') {
  const trimmed = String(instagram || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    const match = trimmed.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
    return match ? `@${match[1]}` : trimmed;
  }
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function formatWhatsAppHref(whatsapp = '') {
  const digits = String(whatsapp || '').replace(/\D/g, '');
  if (!digits) return '#';
  return `https://wa.me/${digits}`;
}

export function formatMapsHref(location = '') {
  const trimmed = String(location || '').trim();
  if (!trimmed) return '#';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
}
