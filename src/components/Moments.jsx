import { MOMENTS } from "../data.js";
import Reveal from "./Reveal.jsx";
import Figure from "./Figure.jsx";
export default function Moments() {
  return (
    <section aria-labelledby="moments-h"><div className="wrap">
      <Reveal className="sec-head">
        <span className="eyebrow">Along the way</span>
        <h2 id="moments-h">Moments Worth Planning For.</h2>
        <p className="lede">Heritage sites, local flavours, and the small details that make a journey feel like yours.</p>
      </Reveal>
      <Reveal className="moments">
        {MOMENTS.map((m, i) => (
          <Figure key={m.src} photo={m} tag={m.tag} caption={m.caption} gallery={MOMENTS} index={i} />
        ))}
      </Reveal>
    </div></section>
  );
}
