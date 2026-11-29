import { useState } from "react";
import { DESTINATIONS, EXPERIENCE_OPTIONS } from "../data.js";
import { waLink } from "../whatsapp.js";
import Reveal from "./Reveal.jsx";

const empty = { name: "", email: "", wa: "", d1: "", d2: "", n: "", type: "", dest: [], exp: [], budget: "", more: "" };
function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (f.wa && !/^[+\d][\d\s()-]{6,}$/.test(f.wa.trim())) e.wa = "Use digits only, for example +233 20 000 0000.";
  if (!f.d1) e.d1 = "Choose a start date.";
  if (!f.d2) e.d2 = "Choose an end date."; else if (f.d1 && f.d2 < f.d1) e.d2 = "End date must be on or after the start date.";
  if (!(Number(f.n) >= 1)) e.n = "Enter at least 1 traveler.";
  if (!f.type) e.type = "Select a traveler type.";
  return e;
}
const buildMessage = (f) => `Hello Le Boss Tours, I'd like to plan a trip to Ghana.

Name: ${f.name.trim()}
Email: ${f.email.trim()}
WhatsApp: ${f.wa.trim() || "Same as this chat"}
Dates: ${f.d1} to ${f.d2}
Travelers: ${f.n} (${f.type})
Destinations: ${f.dest.join(", ") || "Not specified"}
Experiences: ${f.exp.join(", ") || "Not specified"}
Budget: ${f.budget.trim() || "Not specified"}
Additional requests: ${f.more.trim() || "None"}`;

function Field({ id, label, error, children }) {
  return <div><label htmlFor={id}>{label}</label>{children}<span className="err" id={`${id}-err`}>{error}</span></div>;
}
export default function TripInquiryForm() {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState({});
  const [link, setLink] = useState("");
  const [failed, setFailed] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (k, v) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": `${k}-err` });

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e); setLink(""); setFailed(false);
    const first = Object.keys(e)[0];
    if (first) { setFailed(true); document.getElementById(first)?.focus(); return; }
    const url = waLink(buildMessage(f));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="sand"><div className="wrap">
      <Reveal className="sec-head"><h2>Tell us about your trip.</h2><p className="lede">Complete the form and we'll prepare a WhatsApp message with your details. Nothing is sent until you press send in WhatsApp, and nothing is booked until we agree arrangements together.</p></Reveal>
      <form onSubmit={submit} noValidate>
        <Field id="name" label="Full name" error={errors.name}><input id="name" autoComplete="name" value={f.name} onChange={set("name")} {...aria("name")} /></Field>
        <Field id="email" label="Email address" error={errors.email}><input id="email" type="email" autoComplete="email" value={f.email} onChange={set("email")} {...aria("email")} /></Field>
        <Field id="wa" label="WhatsApp number (optional)" error={errors.wa}><input id="wa" type="tel" autoComplete="tel" value={f.wa} onChange={set("wa")} {...aria("wa")} /></Field>
        <Field id="n" label="Number of travelers" error={errors.n}><input id="n" type="number" min="1" max="100" value={f.n} onChange={set("n")} {...aria("n")} /></Field>
        <Field id="d1" label="Preferred start date" error={errors.d1}><input id="d1" type="date" value={f.d1} onChange={set("d1")} {...aria("d1")} /></Field>
        <Field id="d2" label="Preferred end date" error={errors.d2}><input id="d2" type="date" min={f.d1 || undefined} value={f.d2} onChange={set("d2")} {...aria("d2")} /></Field>
        <div className="full"><Field id="type" label="Traveler type" error={errors.type}>
          <select id="type" value={f.type} onChange={set("type")} {...aria("type")}><option value="">Select…</option>{["Solo", "Couple", "Family", "Group"].map((t) => <option key={t}>{t}</option>)}</select>
        </Field></div>
        <fieldset className="full"><legend>Destinations of interest</legend>{DESTINATIONS.map((d) => <label key={d.id}><input type="checkbox" checked={f.dest.includes(d.name)} onChange={() => toggle("dest", d.name)} />{d.name}</label>)}</fieldset>
        <fieldset className="full"><legend>Experiences of interest</legend>{EXPERIENCE_OPTIONS.map((x) => <label key={x}><input type="checkbox" checked={f.exp.includes(x)} onChange={() => toggle("exp", x)} />{x}</label>)}</fieldset>
        <div className="full"><label htmlFor="budget">Approximate total budget</label><input id="budget" placeholder="e.g. USD 3,000" value={f.budget} onChange={set("budget")} /></div>
        <div className="full"><label htmlFor="more">Additional requests</label><textarea id="more" value={f.more} onChange={set("more")} /></div>
        <div className="full">
          <button className="btn" type="submit">Prepare WhatsApp Inquiry</button>
          <div className="status" role="status" aria-live="polite">
            {failed && <p>Please fix the highlighted fields and try again.</p>}
            {link && <p>Your inquiry is ready. If WhatsApp did not open, <a href={link} target="_blank" rel="noopener noreferrer"><strong>open it here</strong></a>. It is only sent when you press send in WhatsApp.</p>}
          </div>
        </div>
      </form>
    </div></section>
  );
}
