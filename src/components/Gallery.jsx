import { GALLERY } from "../data.js";
import Reveal from "./Reveal.jsx";
export default function Gallery() {
  return (
    <section aria-label="Photo gallery"><div className="wrap">
      <Reveal className="gallery">
        {GALLERY.map((g) => <figure key={g.src}><img src={g.src} alt={g.alt} loading="lazy" decoding="async" /></figure>)}
      </Reveal>
    </div></section>
  );
}
