import { useState } from "react";
import { HeroArt } from "./Scene.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
const HERO_IMAGE = "/img/elmina-sunset.jpg"; // falls back to the illustration if it fails to load
export default function Hero() {
  const [failed, setFailed] = useState(false);
  return (
    <section id="home" className="hero" aria-label="Welcome">
      {failed ? <HeroArt /> : <img className="bg" src={HERO_IMAGE} alt="Golden-hour view of a historic white fort on the Ghana coast, with fishing boats on the beach" fetchpriority="high" decoding="async" onError={() => setFailed(true)} />}
      <div className="wrap">
        <span className="eyebrow">DISCOVER GHANA WITH LE BOSS TOURS</span>
        <h1>Your Journey. Your Ghana. Your Way.</h1>
        <p>From unforgettable heritage journeys to hidden coastal escapes, we plan personalized Ghana experiences around you — so you can travel with confidence and enjoy every moment.</p>
        <div className="cta-row"><WhatsAppButton>Plan Your Trip</WhatsAppButton><a className="btn ghost" href="#destinations">Explore Destinations</a></div>
        <div className="sig">Your stress-free experience.</div>
      </div>
    </section>
  );
}
