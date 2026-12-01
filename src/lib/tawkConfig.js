/** Tawk.to IDs from Vite env (see `.env.example`). */

export function getTawkIds() {
  const propertyId = import.meta.env.VITE_TAWK_PROPERTY_ID;
  const widgetId = import.meta.env.VITE_TAWK_WIDGET_ID;
  if (!propertyId?.trim() || !widgetId?.trim()) return null;
  return { propertyId: propertyId.trim(), widgetId: widgetId.trim() };
}