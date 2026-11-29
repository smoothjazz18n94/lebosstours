import { VALUES, PHOTOS } from "../data.js";
import Reveal from "./Reveal.jsx";
import Figure from "./Figure.jsx";
export default function AboutSection() {
  return (
    <section id="about"><div className="wrap about-grid">
      <Reveal className="about-text">
        <h2>Thoughtfully Planned. Personally Experienced.</h2>
        <p>Le Boss Tours is a Ghana-based travel planning company focused on personalized experiences, collaborative itinerary development, and making travel arrangements easier for clients.</p>
        <ul className="values">{VALUES.map((v) => <li key={v}>{v}</li>)}</ul>
        <p className="sig">Your stress-free experience.</p>
      </Reveal>
      <Reveal><Figure className="tall" photo={PHOTOS.ussher} position="50% 55%" /></Reveal>
    </div></section>
  );
}
