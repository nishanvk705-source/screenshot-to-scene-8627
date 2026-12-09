import garden from "@/assets/wedding-garden.jpg";
import story from "@/assets/wedding-story.jpg";

// All wedding content lives here. The date starts at midnight in the wedding's local time zone.
export const wedding = {
  names: "Naja & Hainulla",
  firstName: "Naja",
  secondName: "Hainulla",
  initials: "N & H",
  date: "2026-12-30",
  target: "2026-12-30T00:00:00+05:30",
  timeZone: "Asia/Kolkata",
  dateLabel: "30 December 2026",
  weekday: "Wednesday",
  day: "30",
  month: "December",
  year: "2026",
  venue: "Khayaal Palace Convention Centre",
  venueAddress: "Karimala, Mankada · Malappuram, Kerala",
  mapsUrl: "https://share.google/OX9edmcU6oG5tkXN5",
  // The shared Google link redirects to kgmid /g/11x89158j5, Khayaal Palace.
  // Mankada location corroborated by Mandap; coordinates corroborated by Exa's place listing.
  mapEmbed: "https://maps.google.com/maps?q=Khayaal%20Palace%20Convention%20Centre%2C%20Mankada%2C%20Kerala&ll=11.008218,76.182191&z=15&output=embed",
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  invitation: "cordially invite you to celebrate their wedding.",
  storyQuote: "Some journeys are written in the stars. Ours was written by Allah.",
  storyText: "Two souls, two stories, one beautiful beginning.",
  quranArabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  quranEnglish: "And among His signs is that He created for you spouses from among yourselves so that you may find comfort in them, and He placed between you love and mercy.",
  quranReference: "Quran 30:21",
  duaArabic: "بارك الله لك وبارك عليك وجمع بينكما في خير",
  duaEnglish: "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
  // Served from public/ so the song also loads on hosts outside Lovable (e.g. Vercel).
  music: "/wedding-song.mp3",
  images: { garden, story },
};