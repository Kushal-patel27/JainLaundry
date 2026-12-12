export function validatePickupRequest({ area, service }) {
  const errors = {};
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
