import Reveal from "./Reveal.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
import { MESSAGES } from "../whatsapp.js";
import { Photo } from "./Scene.jsx";
export default function SignatureExperience() {
  return (
    <section className="split" aria-labelledby="sig-h">
      <div className="art">
        <Photo src="/img/heritage-view.jpg" alt="A woman in a headwrap looks out over the Ghana coastline toward a historic fort at sunset" scene={{ kind: "forest", a: "#1f5442", b: "#e9d29a" }} />
      </div>
      <Reveal className="txt">
        <span className="eyebrow">Ghana, in context</span>
        <h2 id="sig-h">More Than a Visit. A Deeper Connection.</h2>
        <p>Discover Ghana through its stories, people, landscapes, and traditions. Whether you are returning to reconnect with your roots or visiting for the first time, Le Boss Tours helps you experience the country with greater ease, context, and personal connection.</p>
        <WhatsAppButton message={MESSAGES.itinerary}>Create Your Experience</WhatsAppButton>
      </Reveal>
    </section>
  );
}
