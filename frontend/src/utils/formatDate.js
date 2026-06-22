export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function toInputDate(isoString) {
  if (!isoString) return '';
  return isoString.slice(0, 10);
}

export function toTimestamp(dateInput) {
  if (!dateInput) return '';
  return new Date(`${dateInput}T00:00:00.000Z`).toISOString();
}
