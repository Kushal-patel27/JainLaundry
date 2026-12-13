import { CONTACT } from './constants';

export function buildDirectWhatsAppUrl(
  message = 'Hello JainLaundry, I would like to inquire about laundry pickup and garment care.',
) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppRequestUrl({
  name,
  phone,
  area,
  service,
  garmentNote,
  preferredWindow,
}) {
  const lines = [
    'Hello JainLaundry,',
    'I would like to request a garment pickup:',
    name ? `- Name: ${name.trim()}` : null,
    phone ? `- Phone: ${phone.trim()}` : null,
    area ? `- Area / Locality: ${area}` : '- Area / Locality: (Please confirm service coverage)',
    service ? `- Service: ${service}` : '- Service: To be discussed',
    preferredWindow ? `- Preferred Window: ${preferredWindow}` : null,
    garmentNote ? `- Garment Notes: ${garmentNote}` : null,
  ].filter(Boolean);

  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function formatStepIndex(index) {
  return String(index + 1).padStart(2, '0');
}
