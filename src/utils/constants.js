export const BRAND = Object.freeze({
  NAME: 'THE WoW FELLOWSHIP',
  PILLARS: 'WORSHIP • OUTREACH • WORD',
  TAGLINE: 'Rooted in the Word. United in Worship. Driven by Outreach.',
});

export const ADMIN_ROLES = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
});

export const ENQUIRY_STATUSES = ['NEW', 'IN_PROGRESS', 'RESOLVED'];

export const ENQUIRY_STATUS_LABELS = Object.freeze({
  NEW: 'New',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CONTACTED: 'Contacted',
  CLOSED: 'Closed',
});

export function formatEnquiryStatus(status) {
  return ENQUIRY_STATUS_LABELS[status] || String(status || '—').replace(/_/g, ' ');
}
