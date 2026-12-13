// Venue data model, defaults and storage helpers. Everything stays in the browser.

export type Contact = { role: string; name: string; phone: string };

export type Venue = {
  // About the venue
  venueName: string;
  organisation: string;
  address: string;
  venueType: "village-hall" | "church" | "community-centre" | "sports-club" | "pub" | "theatre" | "other";
  responsiblePerson: string; // the person or body in control, e.g. "the hall management committee"
  // Capacity evidence
  safeOccupancy: string; // fire risk assessment figure, if known
  busiestEvents: string; // e.g. "Christmas bazaar, quiz nights, weddings"
  peakAttendance: string; // highest realistic number incl. staff/volunteers
  capacityMethod: string; // how the figure was worked out
  regularBookings: string; // how often events reach 200+
  // Layout
  floors: string;
  exits: string; // list of exits
  assemblyPoints: string; // primary and secondary
  saferAreas: string; // rooms for invacuation / lockdown
  lockableDoors: string; // which doors lock and how
  keyHolders: string; // where keys are kept
  shutoffs: string; // lights, music, shutters
  // Communication
  alertMethod: string; // how people are alerted
  codeWords: string; // optional discreet phrase
  neighbours: string; // nearby premises to warn
  // People
  contacts: Contact[];
  // Hirers
  hireAgreementClause: boolean;
  hirersBriefed: string; // how hirers are briefed
  // Review
  lastReview: string; // yyyy-mm-dd
};

export const emptyVenue: Venue = {
  venueName: "",
  organisation: "",
  address: "",
  venueType: "village-hall",
  responsiblePerson: "",
  safeOccupancy: "",
  busiestEvents: "",
  peakAttendance: "",
  capacityMethod: "",
  regularBookings: "",
  floors: "",
  exits: "",
  assemblyPoints: "",
  saferAreas: "",
  lockableDoors: "",
  keyHolders: "",
  shutoffs: "",
  alertMethod: "",
  codeWords: "",
  neighbours: "",
  contacts: [
    { role: "Venue contact (bookings)", name: "", phone: "" },
    { role: "Deputy / key holder", name: "", phone: "" },
  ],
  hireAgreementClause: true,
  hirersBriefed: "",
  lastReview: "",
};

export const sampleVenue: Venue = {
  venueName: "Ashcombe Village Hall",
  organisation: "Ashcombe Village Hall Management Committee (registered charity)",
  address: "Church Lane, Ashcombe",
  venueType: "village-hall",
  responsiblePerson: "The management committee, through its chair",
  safeOccupancy: "300 (main hall, from fire risk assessment)",
  busiestEvents: "Christmas fair, summer quiz night, two or three wedding receptions a year",
  peakAttendance: "240 at the Christmas fair, including 15 volunteers",
  capacityMethod:
    "Ticket sales and door counts from the last two Christmas fairs (226 and 240), plus volunteers on duty. Weekly hires (toddler group, yoga, parish council) are under 60.",
  regularBookings: "About 4 events a year reach 200 or more",
  floors: "Single storey",
  exits: "Main entrance (front, double doors); kitchen fire exit (side, onto car park); stage fire exit (rear, onto playing field)",
  assemblyPoints: "Primary: far corner of the playing field by the pavilion. Secondary: churchyard gate on Church Lane.",
  saferAreas: "Committee room (no external windows, lockable door); kitchen store room",
  lockableDoors: "Main doors: thumb-turn lock and top/bottom bolts. Fire exits: push bars, can be held shut but not locked against escape.",
  keyHolders: "Key safe by the main door (code held by the bookings secretary and chair)",
  shutoffs: "Main lights: panel behind the stage. Music/PA: hirer's own equipment, unplug at the wall.",
  alertMethod: "Shout clearly and use the hand bell kept by the main door. Use the hall's microphone if set up.",
  codeWords: "",
  neighbours: "St Mary's Church office; The Plough pub across the lane",
  contacts: [
    { role: "Venue contact (bookings)", name: "Sam Patel", phone: "07700 900123" },
    { role: "Deputy / key holder", name: "Jo Whitfield", phone: "07700 900456" },
  ],
  hireAgreementClause: true,
  hirersBriefed: "Hirers get the briefing link with their booking confirmation and confirm they have read it before the key code is released.",
  lastReview: "",
};

const KEY = "hallready.venue.v1";
const UNLOCK = "hallready.unlocked.v1";

export function loadVenue(): Venue | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...emptyVenue, ...JSON.parse(raw) } : null;
  } catch {
    return null;
  }
}
export function saveVenue(v: Venue) {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {}
}
export function isUnlocked(): boolean {
  try {
    return localStorage.getItem(UNLOCK) === "yes";
  } catch {
    return false;
  }
}
export function setUnlocked() {
  try {
    localStorage.setItem(UNLOCK, "yes");
  } catch {}
}

export const venueTypeLabel: Record<Venue["venueType"], string> = {
  "village-hall": "Village or community hall",
  church: "Church or place of worship",
  "community-centre": "Community centre",
  "sports-club": "Sports or social club",
  pub: "Pub, bar or music venue",
  theatre: "Small theatre or arts venue",
  other: "Other venue",
};

export function or(v: string, fallback: string) {
  // Trailing full stops are dropped because the templates add their own punctuation.
  return v && v.trim() ? v.trim().replace(/[.\s]+$/, "") : fallback;
}

export function addMonths(iso: string, months: number): string {
  const d = iso ? new Date(iso + "T12:00:00") : new Date();
  d.setMonth(d.getMonth() + months);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
