export function validatePickupRequest({ name, phone, area, service }) {
  const errors = {};
  if (!name || !name.trim()) {
    errors.name = 'Please enter your name so our team knows who to contact.';
  }
  const phoneDigits = phone ? phone.replace(/\D/g, '') : '';
  if (!phone || !phone.trim()) {
    errors.phone = 'Please enter your phone number for pickup coordination.';
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!area || !area.trim()) {
    errors.area = 'Please select or enter your locality so we can check pickup availability.';
  }
  if (!service || !service.trim()) {
    errors.service = 'Please choose a garment care service.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
