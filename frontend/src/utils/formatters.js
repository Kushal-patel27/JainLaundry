export function buildWhatsAppRequestUrl({ area, service, garmentNote, preferredWindow }) {
  const lines = [
    'Hello JainLaundry,',
    'I would like to request a garment pickup:',
    area ? `- Area / Locality: ${area}` : '- Area / Locality: (Please confirm service coverage)',
    service ? `- Service: ${service}` : '- Service: To be discussed',
    preferredWindow ? `- Preferred Window: ${preferredWindow}` : null,
    garmentNote ? `- Garment Notes: ${garmentNote}` : null,
  ].filter(Boolean);

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function formatStepIndex(index) {
  return String(index + 1).padStart(2, '0');
}
