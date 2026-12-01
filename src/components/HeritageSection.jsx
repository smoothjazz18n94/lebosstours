import { HERITAGE } from "../data.js";
import { MESSAGES } from "../whatsapp.js";
import Reveal from "./Reveal.jsx";
import Figure from "./Figure.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
export default function HeritageSection() {
  return (
    <section className="heritage" aria-labelledby="heritage-h"><div className="wrap heritage-grid">
      <Reveal className="heritage-text">
        <span className="eyebrow">Heritage, with care</span>
        <h2 id="heritage-h">Visits That Honour the Past.</h2>
        <p>Some of Ghana's most significant sites hold painful histories. We plan these visits thoughtfully, with time for reflection and respect for the people and stories connected to them.</p>
        <WhatsAppButton message={MESSAGES.destination("Cape Coast & Elmina")}>Plan a Heritage Journey</WhatsAppButton>
      </Reveal>
      <Reveal className="heritage-photos">
        {HERITAGE.map((h, i) => <Figure key={h.src} photo={h} gallery={HERITAGE} index={i} />)}
      </Reveal>
    </div></section>
  );
}
