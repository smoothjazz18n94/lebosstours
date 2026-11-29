import { EMAIL } from "../config.js";
import Reveal from "./Reveal.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
export default function ContactCTA() {
  return (
    <section className="closing"><Reveal className="wrap">
      <h2>Your Next Ghana Story Starts Here.</h2>
      <p>Tell us what you have in mind. We'll work with you to shape a journey around your dates, interests, group, and budget.</p>
      <div className="cta-row"><WhatsAppButton>Start Planning on WhatsApp</WhatsAppButton><a className="btn ghost" href={`mailto:${EMAIL}`}>Email Our Team</a></div>
    </Reveal></section>
  );
}
