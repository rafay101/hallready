import { Venue, addMonths, or, venueTypeLabel } from "./venue";

// The pack is plain data (headings, paragraphs, lists, tables) so the same content
// can be printed, previewed and shortened for the hirer briefing link.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][]; blankRows?: number }
  | { kind: "note"; text: string }
  | { kind: "cards"; cards: { title: string; tag: string; lines: string[] }[] }
  | { kind: "plan"; legend: string[] };

export type Section = { id: string; part: string; title: string; intro?: string; blocks: Block[] };

const blank = "________________";

export function buildPack(v: Venue): Section[] {
  const name = or(v.venueName, "[Venue name]");
  const rp = or(v.responsiblePerson, "[the person or committee in control of the venue]");
  const exits = or(v.exits, "[list every exit and where it leads]");
  const assembly = or(v.assemblyPoints, "[primary and secondary assembly points]");
  const safer = or(v.saferAreas, "[rooms away from windows and outside walls that can be secured]");
  const locks = or(v.lockableDoors, "[which doors lock, and how]");
  const keys = or(v.keyHolders, "[where keys or codes are kept]");
  const alert = or(v.alertMethod, "[how you will get everyone's attention, e.g. shout, hand bell, microphone]");
  const shutoffs = or(v.shutoffs, "[how to turn off music and dim or switch off lights]");
  const review = addMonths(v.lastReview, 12);
  const contactRows = v.contacts.map((c) => [c.role, or(c.name, blank), or(c.phone, blank)]);

  return [
    {
      id: "cover",
      part: "Cover",
      title: `${name}: public protection procedures`,
      intro: `Prepared for the standard tier of the Terrorism (Protection of Premises) Act 2025 ("Martyn's Law").`,
      blocks: [
        {
          kind: "table",
          head: ["", ""],
          rows: [
            ["Venue", name],
            ["Type", venueTypeLabel[v.venueType]],
            ["Address", or(v.address, blank)],
            ["Organisation", or(v.organisation, blank)],
            ["Responsible person", rp],
            ["Version date", v.lastReview ? new Date(v.lastReview + "T12:00:00").toLocaleDateString("en-GB") : blank],
            ["Next review due", review],
          ],
        },
        {
          kind: "p",
          text:
            "These procedures say what we will do if there is an attack at or near the venue. They sit alongside our fire procedures, which stay as they are. In any emergency, the first rule is to keep yourself safe: nobody is expected to put themselves in danger.",
        },
        {
          kind: "note",
          text:
            "Keep the full pack somewhere private: it names your safer areas, locks and keys. Give volunteers and hirers the briefing (Part I) and cards (Part L) instead.",
        },
        {
          kind: "note",
          text:
            "This pack is a template to help you meet the standard tier duties. It is not legal advice and is not produced or endorsed by the Home Office or the Security Industry Authority. Check it against the latest official guidance before relying on it.",
        },
      ],
    },
    {
      id: "capacity",
      part: "Part A",
      title: "Why we are in the standard tier",
      intro:
        "The duty applies where 200 to 799 people can reasonably be expected at the same time, from time to time. Places of worship stay in the standard tier at any size above 200. The regulator can ask how we worked out our number, so we record it here.",
      blocks: [
        {
          kind: "table",
          head: ["Question", "Our answer"],
          rows: [
            ["Safe occupancy figure (fire risk assessment)", or(v.safeOccupancy, blank)],
            ["Our busiest events", or(v.busiestEvents, blank)],
            ["Greatest number reasonably expected at once (including staff and volunteers)", or(v.peakAttendance, blank)],
            ["How we worked it out", or(v.capacityMethod, blank)],
            ["How often we reach 200 or more", or(v.regularBookings, blank)],
            ["When we are open, and who is usually on duty", blank],
            ["Where people gather just outside (queues, car park, pavement)", blank],
          ],
        },
        {
          kind: "p",
          text:
            "We used our busiest realistic times, not our average week. A one-off surge that we could not have expected and do not expect again would not count, but regular events that reach 200 do.",
        },
      ],
    },
    {
      id: "evacuation",
      part: "Part B",
      title: "Procedure 1: Evacuation",
      intro: "Use this when the danger is inside the building, or the building itself is unsafe. Get people out and away.",
      blocks: [
        { kind: "p", text: `Exits: ${exits}.` },
        { kind: "p", text: `Assembly points: ${assembly}.` },
        {
          kind: "ol",
          items: [
            "Raise the alarm (see Procedure 4) and call 999 when it is safe to do so.",
            "Tell people clearly which way to go. Send them away from the danger, using the nearest safe exit, which may not be the usual one.",
            "Help anyone who needs assistance to leave, including people with mobility needs, children and anyone who does not know the building.",
            "Do not stop to collect belongings. Do not let anyone go back in until the police say it is safe.",
            "Move people well away from the building. If the assembly point is crowded or close to the danger, keep moving to the secondary point or further: a crowd can itself become a target.",
            "If you can, do a rough head count and tell the emergency services what you saw and who may still be inside.",
          ],
        },
        {
          kind: "note",
          text: "This differs from a fire drill: you may need to choose a different exit or keep moving past the usual assembly point, depending on where the threat is.",
        },
      ],
    },
    {
      id: "invacuation",
      part: "Part C",
      title: "Procedure 2: Invacuation",
      intro: "Use this when the danger is outside, and it is safer to bring people in and keep them inside.",
      blocks: [
        { kind: "p", text: `Safer areas inside: ${safer}.` },
        {
          kind: "ol",
          items: [
            "Bring people in from outside spaces (car park, garden, smoking area, queues) if it is safe to do so.",
            "Move everyone away from glass doors, windows and outside walls, into the safer areas listed above.",
            "Close doors and, if needed, move to lockdown (Procedure 3).",
            "Keep people calm and inside. Do not let anyone leave until it is clear that it is safe or the police tell you.",
            "Call 999 when it is safe and keep listening for instructions.",
          ],
        },
      ],
    },
    {
      id: "lockdown",
      part: "Part D",
      title: "Procedure 3: Lockdown",
      intro: "Use this to stop an attacker getting in, or to stop people walking out into danger. It can follow invacuation.",
      blocks: [
        { kind: "p", text: `Doors that can be secured: ${locks}.` },
        { kind: "p", text: `Keys and codes: ${keys}.` },
        { kind: "p", text: `Lights, music and shutters: ${shutoffs}.` },
        {
          kind: "ol",
          items: [
            "Secure entrances only if you can do so safely. Never lock fire exits in a way that stops people escaping.",
            "Move people into the safer areas, away from doors and windows, and keep them quiet and out of sight.",
            "Turn off music. Dim or switch off lights where that helps people stay hidden. Ask people to silence phones.",
            "Stay put. Be ready to evacuate instead if the situation changes, for example a fire.",
            "Call 999 when it is safe and follow police instructions. Only reopen when the police say so.",
          ],
        },
        {
          kind: "note",
          text: "The public advice for anyone caught up in an attack is Run, Hide, Tell. Share it with volunteers and hirers.",
        },
      ],
    },
    {
      id: "communication",
      part: "Part E",
      title: "Procedure 4: Communication",
      intro: "How we alert people quickly and tell them what to do, without putting anyone at risk.",
      blocks: [
        { kind: "p", text: `How we raise the alarm: ${alert}.` },
        ...(v.codeWords.trim()
          ? [{ kind: "p", text: `Discreet phrase for volunteers: "${v.codeWords.trim()}".` } as Block]
          : []),
        { kind: "p", text: `Neighbours to warn if safe: ${or(v.neighbours, blank)}.` },
        {
          kind: "ol",
          items: [
            "Give short, clear instructions: what is happening, where to go, what to do. For example: \"Leave now by the rear exit and go to the playing field.\"",
            "Call 999 when it is safe. Say what you saw, where, how many people may be involved, and how many people are in the venue.",
            "Tell the venue contact and key holder (below) as soon as you can.",
            "Warn neighbouring premises if it is safe, by phone or message.",
            "Only the person in charge on the day speaks to the media or posts online. Do not share details or images that could help an attacker or upset families.",
          ],
        },
        { kind: "table", head: ["Role", "Name", "Phone"], rows: contactRows },
      ],
    },
    {
      id: "roles",
      part: "Part F",
      title: "Who does what on the day",
      intro: "At every event, one named person is in charge. For a hire, that is the hirer's nominated organiser unless the venue says otherwise.",
      blocks: [
        {
          kind: "table",
          head: ["Task", "Who", "Back-up"],
          rows: [
            ["In charge: decides which procedure to use", blank, blank],
            ["Calls 999 and briefs the police", blank, blank],
            ["Opens or secures doors", blank, blank],
            ["Leads people to exits or safer areas", blank, blank],
            ["Helps people who need assistance", blank, blank],
            ["Warns neighbours and the venue contact", blank, blank],
          ],
        },
        { kind: "p", text: `Responsible person for the venue: ${rp}.` },
      ],
    },
    {
      id: "hirers",
      part: "Part G",
      title: "Hirers and shared use",
      intro: "Hirers run most of our events, so they need to know these procedures before their booking.",
      blocks: [
        { kind: "p", text: `How hirers are briefed: ${or(v.hirersBriefed, "Hirers receive the one-page briefing and confirm they have read it before their booking.")}` },
        {
          kind: "ul",
          items: [
            "Every hirer receives the one-page briefing (Part I) or the briefing link, and names the organiser in charge on the day.",
            "Hirers who expect a large event tell us their expected numbers when booking.",
            "Hirers must not block exits or prop open secured doors, and must brief their own helpers.",
            "Where another organisation shares or controls part of the building, we agree with them who does what in an emergency.",
          ],
        },
        ...(v.hireAgreementClause
          ? [
              {
                kind: "p",
                text:
                  "Suggested clause for our hire agreement: \"The hirer confirms that they have read the venue's public protection briefing, will name an organiser in charge for the duration of the hire, will make sure their helpers know the evacuation, invacuation, lockdown and communication arrangements, and will follow instructions from the venue or the emergency services.\"",
              } as Block,
            ]
          : []),
      ],
    },
    {
      id: "notification",
      part: "Part H",
      title: "Notifying the regulator",
      intro:
        "The responsible person must tell the Security Industry Authority (SIA) that they are responsible for the premises, and tell them again if they stop being responsible or the details change. The SIA's online service opens when the duty starts, expected spring 2027.",
      blocks: [
        {
          kind: "table",
          head: ["Item", "Record"],
          rows: [
            ["Date notified", blank],
            ["Notified by", blank],
            ["Reference given by the SIA", blank],
            ["Details changed since (date and what)", blank],
          ],
        },
      ],
    },
    {
      id: "briefing",
      part: "Part I",
      title: `One-page briefing for volunteers and hirers: ${name}`,
      intro: "Give this to every volunteer and hirer. It names your safer areas, so if you pin it up, use a kitchen or office wall, not a public one.",
      blocks: [
        { kind: "p", text: `Exits: ${exits}.` },
        { kind: "p", text: `Assembly points: ${assembly}.` },
        { kind: "p", text: `Safer areas inside: ${safer}.` },
        { kind: "p", text: `Raise the alarm: ${alert}. Call 999 when it is safe.` },
        {
          kind: "ul",
          items: [
            "Danger inside: EVACUATE. Leave by the nearest safe exit, away from the danger. Keep moving if the assembly point is not safe.",
            "Danger outside: INVACUATE. Bring people in, away from windows, into the safer areas.",
            "Attacker nearby: LOCK DOWN. Secure doors if safe, hide, stay quiet, lights and music off.",
            "Remember Run, Hide, Tell. Never put yourself in danger.",
          ],
        },
        { kind: "table", head: ["Role", "Name", "Phone"], rows: contactRows },
      ],
    },
    {
      id: "log",
      part: "Part J",
      title: "Briefing log",
      intro: "Record each time someone is briefed on these procedures: volunteers, staff, trustees and hirers. ProtectUK also has free ACT Awareness online training.",
      blocks: [{ kind: "table", head: ["Date", "Name", "Role or hiring group", "How briefed", "Signature or confirmation code"], rows: [], blankRows: 14 }],
    },
    {
      id: "review",
      part: "Part K",
      title: "Annual review checklist",
      intro: `Review at least once a year (next due ${review}), and also after any change to the building, how it is used, or the official guidance, and after any incident or near miss.`,
      blocks: [
        {
          kind: "ul",
          items: [
            "Is our capacity evidence (Part A) still right? Have any new regular events reached 200?",
            "Have exits, safer areas, locks or key arrangements changed?",
            "Are the contact names and numbers up to date?",
            "Has everyone who needs to know been briefed this year? (check Part J)",
            "Does the hire agreement still include the briefing clause?",
            "Is our SIA notification still accurate?",
            "Have we walked through one scenario (for example, a lockdown) with volunteers this year?",
            "Has the official guidance changed since our last review?",
          ],
        },
        {
          kind: "table",
          head: ["Our reasons", "Why it suits our building, volunteers and budget", "What we considered but left out, and why"],
          rows: [
            ["Evacuation", blank, blank],
            ["Invacuation", blank, blank],
            ["Lockdown", blank, blank],
            ["Communication", blank, blank],
          ],
        },
        { kind: "table", head: ["Date reviewed", "Reviewed by", "Changes made"], rows: [], blankRows: 4 },
      ],
    },
    {
      id: "cards",
      part: "Part L",
      title: "Volunteer briefing cards",
      intro: "Print this page, cut out the four cards and keep them where volunteers can reach them and the public can't, such as behind the bar or in the stewards' folder.",
      blocks: [
        {
          kind: "cards",
          cards: [
            { tag: "Danger inside", title: "EVACUATE", lines: [`Exits: ${exits}.`, `Go to: ${assembly}.`, "Keep moving if it isn't safe there. Don't go back in."] },
            { tag: "Danger outside", title: "INVACUATE", lines: ["Bring people in from outside.", `Move to: ${safer}.`, "Keep away from windows and glass doors."] },
            { tag: "Attacker nearby", title: "LOCK DOWN", lines: [`Secure: ${locks}.`, `Keys: ${keys}.`, "Hide, stay quiet, music and lights off, phones on silent."] },
            { tag: "Every time", title: "RAISE THE ALARM", lines: [`${alert}.`, "Call 999 when it is safe.", ...contactRows.slice(0, 2).map((r) => `${r[0]}: ${r[1]} ${r[2]}`)] },
          ],
        },
      ],
    },
    {
      id: "script",
      part: "Part M",
      title: "10-minute briefing script",
      intro: "Read this out to volunteers, stewards or a hirer's helpers before a big event or at the start of the season. Then walk the route together if you can.",
      blocks: [
        {
          kind: "ol",
          items: [
            `“Thanks for helping today. Two minutes on safety, because ${name} now has procedures for a terrorist attack, alongside our fire plan.”`,
            `“If the danger is inside, we evacuate. The exits are: ${exits}. We meet at ${assembly}. If that isn't safe, keep going.”`,
            `“If the danger is outside, we invacuate. Bring people in, away from glass, into ${safer}.”`,
            `“If an attacker is nearby, we lock down. ${locks}. Keys are ${keys}. Then hide, keep quiet and turn music and lights off.”`,
            `“To raise the alarm: ${alert}. Anyone can call 999 once they are safe.”`,
            ...(v.codeWords.trim() ? [`“If you hear '${v.codeWords.trim().replace(/^"|"$/g, "")}', that means something is wrong. Find the person in charge.”`] : []),
            `“Today the person in charge is ______. If you see something that worries you, tell them straight away.”`,
            "Questions? Then walk the exits and the safer room together, and record the briefing in the log (Part J).",
          ],
        },
      ],
    },
    {
      id: "plan",
      part: "Part N",
      title: "Floor plan",
      intro: "Sketch your building in the box, or stick a printed plan over it. Mark the symbols below. Keep it with this pack, not on public display.",
      blocks: [{ kind: "plan", legend: ["Exits", "Assembly points (outside)", "Safer areas", "Doors that lock", "Key safe", "Alarm, bell or PA", "Light and music switches", "First aid kit"] }],
    },
  ];
}

// A short version for the shareable hirer briefing link and QR code.
export type Brief = { n: string; e: string; a: string; s: string; al: string; c: [string, string, string][] };

export function toBrief(v: Venue): Brief {
  return {
    n: or(v.venueName, "This venue"),
    e: or(v.exits, ""),
    a: or(v.assemblyPoints, ""),
    s: or(v.saferAreas, ""),
    al: or(v.alertMethod, ""),
    c: v.contacts.filter((c) => c.name || c.phone).map((c) => [c.role, c.name, c.phone]),
  };
}
