import { SERVICES, PHOTOS } from "../data.js";
import Figure from "./Figure.jsx";
import Reveal from "./Reveal.jsx";
export default function Experiences() {
  return (
    <section id="experiences" className="sand"><div className="wrap">
      <Reveal className="sec-head"><h2>Travel Designed Around You.</h2><p className="lede">No two journeys are the same. We bring the details together to create an experience that feels entirely yours.</p></Reveal>
      <Reveal className="svc">{SERVICES.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</Reveal>
      <Reveal><Figure className="feature" photo={PHOTOS.airport} position="50% 38%" /></Reveal>
      <p className="note">Accommodation, transportation, and other arrangements are provided or coordinated according to your requirements and are only arranged once you confirm them. Not every service is included in every trip.</p>
    </div></section>
  );
}
