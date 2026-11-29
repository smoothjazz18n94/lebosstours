import { DESTINATIONS } from "../data.js";
import { MESSAGES } from "../whatsapp.js";
import Reveal from "./Reveal.jsx";
import { Photo } from "./Scene.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
export default function Destinations() {
  return (
    <section id="destinations"><div className="wrap">
      <Reveal className="sec-head"><h2>Discover Ghana, Beautifully.</h2><p className="lede">Every destination has a story. Let us help you experience yours.</p></Reveal>
      <div className="grid">
        {DESTINATIONS.map((d) => (
          <Reveal as="article" className="card" key={d.id} id={d.id}>
            <div className="pic"><Photo src={d.image} alt={d.alt} position={d.position} scene={{ kind: d.scene, a: d.a, b: d.b }} /></div>
            <div className="body">
              <h3>{d.name}</h3><div className="sub">{d.tag}</div><p>{d.text}</p>
              <WhatsAppButton className="more" message={MESSAGES.destination(d.name)}>Explore {d.name} on WhatsApp</WhatsAppButton>
            </div>
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
