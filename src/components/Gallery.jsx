import { GALLERY } from "../data.js";
import Reveal from "./Reveal.jsx";
import Figure from "./Figure.jsx";
export default function Gallery() {
  return (
    <section aria-label="Photo gallery"><div className="wrap">
      <Reveal className="gallery">
        {GALLERY.map((g, i) => <Figure key={g.src} photo={g} gallery={GALLERY} index={i} />)}
      </Reveal>
    </div></section>
  );
}
