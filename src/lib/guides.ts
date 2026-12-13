// Search landing pages: "Martyn's Law for village halls", "...churches", etc.
export type Guide = {
  slug: string;
  sample: "hall" | "church" | "club" | "pub";
  short: string; // e.g. "village halls"
  title: string;
  description: string;
  h1: string;
  lead: string;
  inScope: string[];
  watch: { q: string; a: string }[];
  hirers: string;
  checklist: string[];
};

export const guides: Guide[] = [
  {
    slug: "village-halls",
    sample: "hall",
    short: "village halls",
    title: "Martyn's Law for village halls: what your committee must do · HallReady",
    description:
      "Does Martyn's Law apply to your village or community hall? A plain-English guide to the 200-person test, the four procedures, hirers and what trustees need to do before spring 2027.",
    h1: "Martyn's Law for village halls",
    lead: "What the Terrorism (Protection of Premises) Act 2025 means for village, community and church halls run by volunteer committees, and how to get it done in an evening.",
    inScope: [
      "Halls are one of the uses listed in Schedule 1 of the Act, so a hall building is the right kind of premises.",
      "The test is whether 200 or more people can reasonably be expected inside at the same time, from time to time. Count everyone: guests, volunteers, performers and caterers.",
      "A hall that is only ever full for one unusual event a year is unlikely to be in scope. A hall that regularly hosts discos, weddings, shows, quiz nights or markets of 200 or more probably is.",
      "Your fire risk assessment's safe occupancy figure is a good starting point, but the duty is about the number you can expect, not the number the building could hold.",
    ],
    watch: [
      { q: "Who is the responsible person?", a: "Usually the management committee or the charity's trustees, as the body in control of the building. It is not each hirer, even though hirers are the ones in the room." },
      { q: "We have dozens of different hirers. How do we cope?", a: "Write the procedures once for the building, then give every hirer a short briefing with each booking and keep a record that they had it. That is the gap HallReady fills." },
      { q: "Do we have to buy anything?", a: "No. The standard tier asks for procedures, not equipment, searches, CCTV or building works." },
    ],
    hirers:
      "Most village halls are run by volunteers but used by hirers: party hosts, clubs, classes and promoters. Your procedures only work if the person in charge on the night knows them. Add a line to your hire agreement, send a two-minute briefing with every booking, and log a confirmation.",
    checklist: [
      "Work out your busiest regular events and the peak number at once.",
      "Agree who is the responsible person (committee or trustees).",
      "Write the four procedures: evacuate, invacuate, lockdown, communicate.",
      "Add a Martyn's Law clause to your hire agreement.",
      "Brief key holders and regular hirers, and keep a record.",
      "Register with the SIA when the notification service opens.",
    ],
  },
  {
    slug: "churches",
    sample: "church",
    short: "churches",
    title: "Martyn's Law for churches and places of worship · HallReady",
    description:
      "How Martyn's Law applies to churches, chapels, mosques, temples and other places of worship: always standard tier, the 200-person test, church halls, hirers and what PCCs and trustees must do.",
    h1: "Martyn's Law for churches and places of worship",
    lead: "Places of worship get special treatment under the Act. Here is what it means for a parochial church council, chapel trustees or a faith community's committee.",
    inScope: [
      "Places of worship are a listed use in Schedule 1. If 200 or more people can reasonably be expected at once, the building is in scope.",
      "Places of worship are always in the standard tier, even if 800 or more people attend. So the duty is procedures, not the enhanced-tier security measures.",
      "Think about your busiest services, not a normal Sunday: Christmas, Easter, festivals, weddings, funerals and concerts all count.",
      "A church hall used for community hire may be separate premises with its own count. If both buildings are under the same control, you can cover them in one pack.",
    ],
    watch: [
      { q: "Who is the responsible person?", a: "The person or body in control of the premises, which for a Church of England parish is usually the PCC, and for other churches the trustees or managing committee. Check your own governance." },
      { q: "Do we need to search people coming to worship?", a: "No. The standard tier does not require searches, bag checks or physical security measures." },
      { q: "Who needs to know the procedures?", a: "Anyone who might be in charge when the building is busy: clergy, wardens, sides people, stewards, vergers and the organisers of concerts or hires." },
    ],
    hirers:
      "Many churches host concerts, choirs, school services and community groups. Give every visiting organiser a short briefing with their booking and keep a record. Wardens and stewards should get the 10-minute briefing script at the start of each season.",
    checklist: [
      "Identify your largest services and events and the peak number at once.",
      "Confirm who is responsible (PCC, trustees or committee).",
      "Write the four procedures, using sidesmen or stewards as your team.",
      "Plan how to make announcements quickly (PA, microphone, hand bell).",
      "Brief clergy, wardens, stewards and visiting organisers.",
      "Register with the SIA when the notification service opens.",
    ],
  },
  {
    slug: "sports-clubs",
    sample: "club",
    short: "sports clubs",
    title: "Martyn's Law for sports clubs and clubhouses · HallReady",
    description:
      "Does Martyn's Law apply to your cricket, football, rugby or bowls club? A plain-English guide to clubhouses, open pitches, finals days and functions, and what committees must do.",
    h1: "Martyn's Law for sports clubs",
    lead: "Grassroots clubs sit in a grey area: open pitches are often out, but clubhouses that host functions and finals days can be in. Here is how to tell.",
    inScope: [
      "The Act covers premises with a building on them, used mainly for a listed use such as sport, leisure, halls or food and drink, where 200 or more people can be expected at once from time to time.",
      "Open-air recreation grounds are excluded where there is nothing to secure or check who comes in. A public park pitch with no clubhouse is usually out.",
      "A club site with a clubhouse and controlled entry (gates, paid entry, members only) is more likely to be in scope if busy days regularly reach 200 or more.",
      "Count your biggest regular days: finals and tournament days, presentation nights, discos and private functions in the clubhouse, fireworks nights.",
    ],
    watch: [
      { q: "Who is the responsible person?", a: "The club or company in control of the site, usually acting through its committee. If you lease a pavilion from a council or school, check who actually controls it." },
      { q: "We let the clubhouse out for parties. Does that matter?", a: "Yes. Functions are often what takes a clubhouse over 200. Those hirers need a briefing, just like a village hall's." },
      { q: "Is this the same as the big-stadium rules?", a: "No. Large stadia and designated sports grounds are usually enhanced tier. Grassroots clubs that qualify are almost always standard tier: procedures, not security measures." },
    ],
    hirers:
      "Clubs rely on volunteers who change every week, and on outside hirers for the clubhouse. A one-page briefing for the duty volunteer, a briefing link for function hirers, and a log of who was told is usually enough evidence.",
    checklist: [
      "List your busiest days and functions and the peak number at once.",
      "Check if your site is open land, or has a clubhouse and controlled access.",
      "Agree who is responsible (club committee or company).",
      "Write the four procedures for the clubhouse and grounds.",
      "Brief bar staff, duty volunteers and function hirers.",
      "Register with the SIA if you are in scope.",
    ],
  },
  {
    slug: "pubs",
    sample: "pub",
    short: "pubs and small venues",
    title: "Martyn's Law for pubs and small music venues · HallReady",
    description:
      "How Martyn's Law applies to pubs, bars and small music venues with 200 or more people: function rooms, gigs, beer gardens, the four procedures and briefing staff and promoters.",
    h1: "Martyn's Law for pubs and small venues",
    lead: "Food and drink premises are covered, and a beer garden attached to the pub counts as part of it. Here is what a busy pub or small venue needs to do.",
    inScope: [
      "Food and drink is a listed use in Schedule 1. A pub, bar or club that can expect 200 or more people at once from time to time is in scope.",
      "Land attached to the building counts. The official factsheet uses a pub with a beer garden as an example, so count the garden on a busy summer day.",
      "Think about live music, sports screenings, quiz nights, festivals and private hires in a function room.",
      "Under 800 at once means the standard tier: written procedures that staff know, not the enhanced-tier security measures.",
    ],
    watch: [
      { q: "Who is the responsible person?", a: "Whoever controls the premises: often the operator or tenant rather than the freeholder or brewery. Check your lease and licence." },
      { q: "Is this part of our premises licence?", a: "No. Martyn's Law is regulated by the Security Industry Authority, separately from licensing, though your licensing and fire paperwork will help." },
      { q: "What about promoters and private hires?", a: "Give them the briefing with every booking, and make sure door staff and the duty manager know the lockdown and evacuation routes." },
    ],
    hirers:
      "Staff turnover is high and promoters change every night. A short briefing script for each shift, a briefing link for every promoter or private hire, and a simple log are the quickest ways to show the procedures are known.",
    checklist: [
      "Count your busiest nights, including the beer garden.",
      "Confirm who is responsible (operator, tenant or company).",
      "Write the four procedures for the bar, function room and garden.",
      "Train duty managers with the 10-minute briefing script.",
      "Brief promoters and private hirers and log it.",
      "Register with the SIA when the notification service opens.",
    ],
  },
];

export const guideBySlug = (s: string) => guides.find((g) => g.slug === s);
