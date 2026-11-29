import Reveal from "./Reveal.jsx";
import Figure from "./Figure.jsx";
import { PHOTOS } from "../data.js";
import WhatsAppButton from "./WhatsAppButton.jsx";
import { MESSAGES } from "../whatsapp.js";
export default function DiasporaSection() {
  return (
    <section className="sand"><div className="wrap dia">
      <Reveal>
        <h2>Coming Home to Ghana?</h2>
        <p>Whether this is your first visit or a long-awaited return, we help you reconnect with Ghana through meaningful heritage experiences, cultural discovery, family-friendly planning, and personalized itineraries.</p>
        <WhatsAppButton message={MESSAGES.itinerary}>Plan Your Return</WhatsAppButton>
      </Reveal>
      <Reveal>
        <Figure className="tall" photo={PHOTOS.curacao} position="50% 65%" />
        <p className="lede">First time in Ghana, visiting from abroad, or travelling with family? Le Boss Tours plans for every kind of visitor, and we are glad to welcome all of them.</p>
      </Reveal>
    </div></section>
  );
}
