export function getCountdown(target: string, now = Date.now()) {
  const total = Math.max(0, Math.floor((new Date(target).getTime() - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function calendarLink(names: string, date: string, venue: string, mapsUrl: string) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const compact = (value: string) => value.replaceAll("-", "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${names} — Wedding`,
    dates: `${compact(date)}/${compact(next.toISOString().slice(0, 10))}`,
    ctz: "Asia/Kolkata",
    location: `${venue} — ${mapsUrl}`,
    details: `Together with our families, we invite you to celebrate our wedding.\nVenue: ${mapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function whatsappLink(names: string, dateLabel: string, url: string) {
  const message = `You're invited to celebrate the wedding of ${names} on ${dateLabel}. Open our beautiful wedding invitation here: ${url}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}