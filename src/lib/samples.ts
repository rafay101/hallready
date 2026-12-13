import { Venue, emptyVenue, sampleVenue } from "./venue";

// Worked examples for the most common small venues. All names and numbers are fictional.
export type SampleKey = "hall" | "church" | "club" | "pub";

export const sampleLabels: Record<SampleKey, string> = {
  hall: "Village hall",
  church: "Church",
  club: "Sports club",
  pub: "Pub or bar",
};

export const samples: Record<SampleKey, Venue> = {
  hall: sampleVenue,
  church: {
    ...emptyVenue,
    venueName: "St Aidan's Church",
    organisation: "St Aidan's Parochial Church Council",
    address: "Market Street, Thornbury Green",
    venueType: "church",
    responsiblePerson: "The parochial church council, through the churchwardens",
    safeOccupancy: "350 (nave and side aisles, from fire risk assessment)",
    busiestEvents: "Christmas Eve services, Easter Sunday, carol concerts, funerals of well-known local people",
    peakAttendance: "320 at the Christmas Eve crib service, including 12 volunteers and the choir",
    capacityMethod:
      "Head counts recorded in the service register for the last three Christmas Eves (288, 305 and 320). Sunday services average 70. The church hall is assessed separately.",
    regularBookings: "About 6 services and concerts a year reach 200 or more",
    floors: "Ground floor nave, with a gallery at the west end",
    exits:
      "West door (main entrance, onto the churchyard); south porch door (onto the path to Market Street); vestry door (north side, onto the car park)",
    assemblyPoints: "Primary: the lychgate on Market Street. Secondary: the church hall car park on Mill Lane.",
    saferAreas: "Vestry (solid walls, small high window, lockable door); choir vestry; the crypt (if unlocked beforehand)",
    lockableDoors:
      "West door: large key and drop bar. South porch: Yale lock. Vestry door: key held by churchwardens. Do not lock the gallery stair door.",
    keyHolders: "Keys in the vestry key cabinet; spare set with the parish office and both churchwardens",
    shutoffs: "Nave lights: switch panel inside the south porch. Sound system: mixer at the back of the nave, main switch beneath.",
    alertMethod:
      "The person leading the service uses the microphone. Sidesmen and stewards spread the word aisle by aisle. Ring the vestry hand bell if the microphone is off.",
    codeWords: "\"Could the churchwardens come to the vestry, please\"",
    neighbours: "Thornbury Green Primary School; the Co-op on Market Street; the church hall",
    contacts: [
      { role: "Churchwarden (lead)", name: "Ruth Adeyemi", phone: "07700 900211" },
      { role: "Churchwarden (deputy)", name: "Tom Hughes", phone: "07700 900322" },
      { role: "Parish office", name: "Parish administrator", phone: "01632 960555" },
    ],
    hireAgreementClause: true,
    hirersBriefed:
      "Visiting choirs, concert organisers and wedding and funeral parties get the briefing link with their booking. Stewards are briefed at the start of each large service.",
  },
  club: {
    ...emptyVenue,
    venueName: "Hartfield Cricket and Football Club",
    organisation: "Hartfield Sports Club (community amateur sports club)",
    address: "Recreation Ground, Station Road, Hartfield",
    venueType: "sports-club",
    responsiblePerson: "The club committee, through the club secretary",
    safeOccupancy: "220 (clubhouse bar and function room, from fire risk assessment)",
    busiestEvents: "Presentation night, New Year's Eve party, cup final screenings, private 18th and 40th parties",
    peakAttendance: "210 at presentation night, including bar staff and volunteers",
    capacityMethod:
      "Ticket sales for the last two presentation nights (186 and 198), plus 12 bar staff and volunteers. Match days are mostly outdoors; the clubhouse rarely holds more than 80.",
    regularBookings: "3 to 4 events a year reach 200 or more inside the clubhouse",
    floors: "Single storey clubhouse with changing rooms at the rear",
    exits:
      "Main entrance (front, onto the car park); function room fire doors (side, onto the pitch); changing room corridor fire exit (rear, onto the path to Station Road)",
    assemblyPoints: "Primary: the far side of the cricket square by the scoreboard. Secondary: the Station Road gate.",
    saferAreas: "Home changing room (no outside windows, lockable door); referees' room; kit store",
    lockableDoors:
      "Main entrance: mortice lock and shutter. Function room fire doors: push bars, can be held shut but not locked against escape. Changing room corridor door: keypad.",
    keyHolders: "Key safe in the bar office (code held by the secretary, bar manager and chair)",
    shutoffs: "Lights: board in the bar office. Music and TVs: isolator switch behind the bar.",
    alertMethod: "Bar manager or event lead uses the DJ or PA microphone. If not set up, turn off the music and shout from the bar.",
    codeWords: "\"Is Mr Wicket in the building?\"",
    neighbours: "Hartfield Bowls Club next door; the station car park",
    contacts: [
      { role: "Club secretary", name: "Dan Price", phone: "07700 900433" },
      { role: "Bar manager", name: "Leanne Fox", phone: "07700 900544" },
    ],
    hireAgreementClause: true,
    hirersBriefed:
      "Private party hirers get the briefing link with their booking form and must confirm before the deposit is returned. Bar staff are briefed at the start of each season.",
  },
  pub: {
    ...emptyVenue,
    venueName: "The Wheatsheaf",
    organisation: "Wheatsheaf Inns Ltd (independent free house)",
    address: "High Street, Long Barton",
    venueType: "pub",
    responsiblePerson: "The licensee and designated premises supervisor",
    safeOccupancy: "260 (bar, lounge and beer garden marquee, from fire risk assessment)",
    busiestEvents: "Live music Saturdays, quiz night, big football matches, Christmas and New Year's Eve",
    peakAttendance: "230 on New Year's Eve and for major football finals, including 9 staff",
    capacityMethod:
      "Door counts on ticketed nights and till data for the last 12 months. Live music Saturdays average 170 to 190; around 8 nights a year go over 200.",
    regularBookings: "About 8 nights a year reach 200 or more",
    floors: "Ground floor bar and lounge; function room upstairs (closed on busy nights)",
    exits:
      "Front door (High Street); side door (onto the car park); beer garden gate (onto Church Walk); kitchen fire exit (staff only, onto the yard)",
    assemblyPoints: "Primary: the village green opposite. Secondary: the church car park on Church Walk.",
    saferAreas: "Cellar (solid walls, lockable door, staff lead people down); upstairs function room (lockable, away from the street)",
    lockableDoors:
      "Front and side doors: bolts top and bottom plus deadlock. Beer garden gate: padlock. Never lock the kitchen fire exit against escape.",
    keyHolders: "Keys on the hook in the office behind the bar; spare set with the licensee",
    shutoffs: "Music: amp switch behind the bar. Lights: dimmer panel by the office door. TV screens: wall switch in the bar.",
    alertMethod: "Shift manager kills the music and makes the announcement from behind the bar. Staff use the code phrase on the radio.",
    codeWords: "\"Can Ben from the brewery come to the office?\"",
    neighbours: "Long Barton Village Shop; The Old Bakery restaurant; Pubwatch WhatsApp group",
    contacts: [
      { role: "Licensee", name: "Gary Mills", phone: "07700 900655" },
      { role: "Assistant manager", name: "Aisha Khan", phone: "07700 900766" },
    ],
    hireAgreementClause: false,
    hirersBriefed:
      "Bands and private function bookers get the briefing link with their confirmation. Staff are briefed at induction and at the start of each busy shift.",
  },
};

export function isSampleKey(k: string | null): k is SampleKey {
  return k === "hall" || k === "church" || k === "club" || k === "pub";
}
