export function mapsUrl(location: string, address: string): string {
  const query = [location.trim(), address.trim()].filter(Boolean).join(", ");
  if (!query) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}