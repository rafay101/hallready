// A plain-English first check of whether the standard tier is likely to apply.
// Based on the Terrorism (Protection of Premises) Act 2025 and the Home Office statutory guidance.
// It is a guide only; the responsible person makes the final judgement.

export type ScopeInput = {
  publicAccess: "yes" | "no" | "";
  building: "yes" | "no" | "";
  peak: number | null; // greatest number reasonably expected at the same time, incl. staff and volunteers
  worshipOrSchool: boolean;
};

export type ScopeResult = {
  tier: "out" | "standard" | "enhanced" | "unsure";
  headline: string;
  detail: string;
};

export function checkScope(i: ScopeInput): ScopeResult {
  if (i.publicAccess === "no") {
    return {
      tier: "out",
      headline: "Probably out of scope",
      detail:
        "The Act covers premises the public can enter. If members of the public never come in (for example, a private members-only space), the duty is unlikely to apply. Check the guidance if hirers ever run public events there.",
    };
  }
  if (i.building === "no") {
    return {
      tier: "unsure",
      headline: "Check the guidance",
      detail:
        "Open sites with no building and no access control, like a public playing field, are usually out of scope. Sports grounds with spectator accommodation are treated differently. Read chapter 4 of the statutory guidance before deciding.",
    };
  }
  if (i.peak === null || Number.isNaN(i.peak)) {
    return { tier: "unsure", headline: "Enter your busiest realistic number", detail: "Use your busiest event, not your average week, and include staff and volunteers." };
  }
  if (i.peak < 200) {
    return {
      tier: "out",
      headline: "Probably out of scope",
      detail:
        "Below 200 people at once, the duty does not apply. A rare one-off event that tipped over 200 does not bring you in, but regular events that reach 200 do. Keep a note of how you worked this out, because the regulator can ask.",
    };
  }
  if (i.peak >= 800 && !i.worshipOrSchool) {
    return {
      tier: "enhanced",
      headline: "Likely enhanced tier",
      detail:
        "800 or more people means the enhanced tier, which has extra duties such as a security plan and a designated senior individual. This kit is built for the standard tier, so get specialist advice.",
    };
  }
  return {
    tier: "standard",
    headline: "Likely standard tier",
    detail:
      i.peak >= 800
        ? "Places of worship and schools stay in the standard tier however large they are. You need to notify the regulator and have four public protection procedures that your people know."
        : "You need to notify the regulator (the Security Industry Authority) once the duty starts, and have four public protection procedures that your staff, volunteers and hirers know: evacuation, invacuation, lockdown and communication.",
  };
}
