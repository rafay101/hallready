"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Venue, emptyVenue, loadVenue, saveVenue, venueTypeLabel } from "@/lib/venue";
import { Arrow, Check, Info } from "@/components/icons";
import { isSampleKey, sampleLabels, samples, SampleKey } from "@/lib/samples";

type Field = {
  key: keyof Venue;
  label: string;
  hint?: string;
  long?: boolean;
  type?: "text" | "date" | "select";
};

const steps: { title: string; intro: string; tip: string; fields: Field[] }[] = [
  {
    title: "Your venue",
    intro: "The basics. These appear on the cover of your pack.",
    tip: "The responsible person is whoever controls the building, not each hirer. For most halls that is the management committee or trustees, and for churches usually the PCC or trustees.",
    fields: [
      { key: "venueName", label: "Venue name" },
      { key: "venueType", label: "Type of venue", type: "select" },
      { key: "organisation", label: "Organisation that runs it", hint: "For example, the village hall management committee or parochial church council." },
      { key: "address", label: "Address" },
      { key: "responsiblePerson", label: "Who is in control of the venue?", hint: "This is the 'responsible person' who notifies the SIA. Usually the committee or trustees, acting through a named officer." },
    ],
  },
  {
    title: "Your numbers",
    intro: "The duty applies at 200 to 799 people at once. Use your busiest realistic events and keep a note of how you worked it out.",
    tip: "Think Christmas fair, weddings, Easter services. A rare surprise crowd does not count, but events that regularly reach 200 do. Write down how you counted: the regulator can ask.",
    fields: [
      { key: "safeOccupancy", label: "Safe occupancy figure, if you have one", hint: "From your fire risk assessment. This alone does not decide your tier." },
      { key: "busiestEvents", label: "Your busiest events", hint: "For example, Christmas fair, weddings, Sunday services at Easter." },
      { key: "peakAttendance", label: "Most people reasonably expected at once", hint: "Include staff, volunteers and performers." },
      { key: "capacityMethod", label: "How you worked that out", long: true, hint: "Ticket sales, door counts, head counts, booking forms. The regulator can ask." },
      { key: "regularBookings", label: "How often do you reach 200 or more?" },
    ],
  },
  {
    title: "Exits and safe places",
    intro: "Where people go to get out, and where they go to shelter inside.",
    tip: "Walk round the building with a notepad. The best safer room has no outside windows, solid walls and a door that closes. Pick an assembly point well away from the building, and a second one in another direction.",
    fields: [
      { key: "floors", label: "Floors", hint: "For example, single storey, or ground floor and gallery." },
      { key: "exits", label: "Every exit and where it leads", long: true },
      { key: "assemblyPoints", label: "Assembly points", long: true, hint: "Give a primary and a secondary point, well away from the building." },
      { key: "saferAreas", label: "Safer areas inside", long: true, hint: "Rooms away from windows, glass doors and outside walls, ideally with a door that closes or locks." },
    ],
  },
  {
    title: "Lockdown",
    intro: "How you would stop people getting in, using what you already have. No new equipment is required.",
    tip: "You do not need to buy anything. Just record which doors can be held shut, how, and who has the keys. Never lock fire exits in a way that stops people escaping.",
    fields: [
      { key: "lockableDoors", label: "Which doors can be secured, and how?", long: true, hint: "Never lock fire exits in a way that stops escape." },
      { key: "keyHolders", label: "Where are keys or codes kept?" },
      { key: "shutoffs", label: "How to turn off music and lights", long: true },
    ],
  },
  {
    title: "Raising the alarm",
    intro: "How you get everyone's attention quickly, and who people should call.",
    tip: "In a noisy hall a voice may not carry. A hand bell, whistle or the PA mic all work. A discreet phrase lets volunteers warn each other without panicking the room.",
    fields: [
      { key: "alertMethod", label: "How you raise the alarm", long: true, hint: "Voice, hand bell, whistle, microphone, group message." },
      { key: "codeWords", label: "Discreet phrase for volunteers (optional)", hint: "A phrase that warns volunteers without alarming everyone." },
      { key: "neighbours", label: "Neighbouring premises to warn" },
    ],
  },
  {
    title: "Hirers and review",
    intro: "How hirers find out about your procedures, and when you will check them again.",
    tip: "Most halls send the briefing link with the booking confirmation. Some only release the key code once the hirer has read it. Pick what fits how you take bookings.",
    fields: [
      { key: "hirersBriefed", label: "How do hirers get the briefing?", long: true, hint: "For example, with the booking confirmation, before the key code is released." },
      { key: "lastReview", label: "Date of this version", type: "date" },
    ],
  },
];

export default function Builder() {
  const router = useRouter();
  const [v, setV] = useState<Venue>(emptyVenue);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sample = new URLSearchParams(window.location.search).get("sample");
    const stored = loadVenue();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setV(sample ? samples[isSampleKey(sample) ? sample : "hall"] : stored ?? emptyVenue);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveVenue(v);
  }, [v, ready]);

  const [confirmDel, setConfirmDel] = useState(false);
  const [dataMsg, setDataMsg] = useState("");

  function exportData() {
    const blob = new Blob([JSON.stringify({ app: "HallReady", exported: new Date().toISOString(), venue: v }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hallready-my-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
    setDataMsg("Downloaded. Keep it somewhere safe; you can load it back here on any device.");
  }

  function importData(file: File) {
    file
      .text()
      .then((t) => {
        const j = JSON.parse(t);
        const venue = j.venue ?? j;
        if (typeof venue !== "object" || !("venueName" in venue)) throw new Error();
        setV({ ...emptyVenue, ...venue });
        setDataMsg("Loaded your saved answers.");
      })
      .catch(() => setDataMsg("That file isn't a HallReady export."));
  }

  function deleteData() {
    try {
      ["hallready.venue.v1", "hallready.unlocked.v1", "hallready.session.v1"].forEach((k) => localStorage.removeItem(k));
    } catch {}
    setV(emptyVenue);
    setStep(0);
    setConfirmDel(false);
    setDataMsg("Deleted from this browser. Nothing was stored on our servers.");
  }

  const set = (k: keyof Venue, val: unknown) => setV((x) => ({ ...x, [k]: val }));
  const s = steps[step];
  const isContactsStep = s.title === "Raising the alarm";
  const isHirerStep = s.title === "Hirers and review";
  const filled = (i: number) => steps[i].fields.some((f) => f.type !== "select" && String(v[f.key] ?? "").trim() !== "");

  const done = steps.filter((_, i) => filled(i)).length;

  return (
    <div className="wrap builder">
      <aside className="side">
        <span className="eyebrow">Your pack</span>
        <p className="small" style={{ margin: 0 }}>
          {done} of {steps.length} sections started · saved in this browser
        </p>
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${Math.round(((step + 1) / steps.length) * 100)}%` }} />
        </div>
        <nav className="stepnav" aria-label="Sections">
          {steps.map((st, i) => (
            <button
              key={st.title}
              type="button"
              aria-current={i === step ? "step" : undefined}
              className={filled(i) && i !== step ? "done" : ""}
              onClick={() => setStep(i)}
            >
              <span className="bullet">{filled(i) && i !== step ? <Check size={14} /> : i + 1}</span>
              {st.title}
            </button>
          ))}
          <button type="button" className="view" onClick={() => router.push("/pack")}>
            View your pack <Arrow size={16} />
          </button>
        </nav>
        <div className="datatools">
          <b>Your data</b>
          <p className="small">Your answers are stored only in this browser. Take a copy, move them to another device, or delete them.</p>
          <div className="row">
            <button type="button" className="btn alt sm" onClick={exportData}>
              Download
            </button>
            <label className="btn alt sm">
              Load file
              <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
            </label>
            {!confirmDel ? (
              <button type="button" className="btn alt sm danger" onClick={() => setConfirmDel(true)}>
                Delete
              </button>
            ) : (
              <span className="confirm-del">
                Delete everything?{" "}
                <button type="button" className="btn sm danger-solid" onClick={deleteData}>
                  Yes, delete
                </button>{" "}
                <button type="button" className="btn alt sm" onClick={() => setConfirmDel(false)}>
                  Keep
                </button>
              </span>
            )}
          </div>
          {dataMsg && (
            <p className="small" role="status" style={{ marginTop: 8 }}>
              {dataMsg}
            </p>
          )}
        </div>
      </aside>

      <form
        className="formcard"
        onSubmit={(e) => {
          e.preventDefault();
          if (step < steps.length - 1) {
            setStep(step + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else router.push("/pack");
        }}
      >
        <span className="eyebrow">
          Section {step + 1} of {steps.length}
        </span>
        <h1>{s.title}</h1>
        <p className="lead" style={{ fontSize: 18 }}>{s.intro}</p>
        <div className="tip">
          <Info size={20} />
          <span>{s.tip}</span>
        </div>
        {step === 0 && (
          <div className="samplepick">
            <span className="small">Want to see how it works first? Load a worked example:</span>
            <div className="inline" style={{ gap: 8 }}>
              {(Object.keys(sampleLabels) as SampleKey[]).map((k) => (
                <button key={k} type="button" className="btn alt sm" onClick={() => setV(samples[k])}>
                  {sampleLabels[k]}
                </button>
              ))}
            </div>
          </div>
        )}
        {s.fields.map((f) => (
          <div className="field" key={f.key}>
            <label htmlFor={f.key}>
              {f.label}
              {f.hint && <span className="hint">{f.hint}</span>}
            </label>
            {f.type === "select" ? (
              <select id={f.key} value={v.venueType} onChange={(e) => set("venueType", e.target.value)}>
                {Object.entries(venueTypeLabel).map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            ) : f.long ? (
              <textarea id={f.key} value={String(v[f.key] ?? "")} onChange={(e) => set(f.key, e.target.value)} />
            ) : (
              <input
                id={f.key}
                type={f.type === "date" ? "date" : "text"}
                value={String(v[f.key] ?? "")}
                onChange={(e) => set(f.key, e.target.value)}
              />
            )}
          </div>
        ))}

        {isContactsStep && (
          <div className="field">
            <label>
              Emergency contacts for the venue
              <span className="hint">These appear on the briefing that hirers see.</span>
            </label>
            {v.contacts.map((c, i) => (
              <div className="contact-row" key={i}>
                {(["role", "name", "phone"] as const).map((k) => (
                  <input
                    key={k}
                    type={k === "phone" ? "tel" : "text"}
                    aria-label={`Contact ${i + 1} ${k}`}
                    placeholder={k === "role" ? "Role" : k === "name" ? "Name" : "Phone"}
                    value={c[k]}
                    onChange={(e) =>
                      set(
                        "contacts",
                        v.contacts.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)),
                      )
                    }
                  />
                ))}
              </div>
            ))}
            <div className="inline">
              <button type="button" className="btn alt sm" onClick={() => set("contacts", [...v.contacts, { role: "", name: "", phone: "" }])}>
                + Add a contact
              </button>
              {v.contacts.length > 1 && (
                <button type="button" className="btn alt sm" onClick={() => set("contacts", v.contacts.slice(0, -1))}>
                  Remove last
                </button>
              )}
            </div>
          </div>
        )}

        {isHirerStep && (
          <div className="field">
            <label className="check">
              <input type="checkbox" checked={v.hireAgreementClause} onChange={(e) => set("hireAgreementClause", e.target.checked)} />
              <span>
                Include a suggested clause for our hire agreement
                <span className="hint">Makes reading the briefing part of every booking.</span>
              </span>
            </label>
          </div>
        )}

        <div className="builder-actions">
          <button type="button" className="btn alt" disabled={step === 0} onClick={() => setStep(step - 1)}>
            Back
          </button>
          <div className="inline">
            <button type="submit" className="btn">
              {step < steps.length - 1 ? "Next section" : "See my pack"} <Arrow size={16} className="arrow" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
