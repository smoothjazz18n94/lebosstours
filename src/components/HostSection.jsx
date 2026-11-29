import { useState } from "react";
import { HOST } from "../data.js";
import { MESSAGES } from "../whatsapp.js";
import Reveal from "./Reveal.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";

// Each photo hides itself if it fails to load, so there are never broken-image boxes.
function HostPhoto({ photo, className, caption }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure className={className}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function HostSection() {
  return (
    <section id="host" className="host" aria-labelledby="host-h"><div className="wrap host-grid">
      <Reveal className="host-photos">
        <HostPhoto photo={HOST.portrait} className="host-main" />
        <HostPhoto photo={HOST.closeup} className="polaroid p1" />
        <HostPhoto photo={HOST.arch} className="polaroid p2" caption="Independence Arch, Accra" />
      </Reveal>
      <Reveal className="host-text">
        <span className="eyebrow">Meet your host</span>
        <h2 id="host-h">Hello, I'm <em>{HOST.name}</em>.</h2>
        <p className="host-line">Travel · Discover · Experience Ghana</p>
        <p>Every journey with Le Boss Tours begins with a conversation. Tell us when you are coming, who is travelling, and what you hope to feel and see, and we will shape the plan together, one clear step at a time.</p>
        <p>Your stress-free experience starts with someone who knows the way.</p>
        <WhatsAppButton message={MESSAGES.host}>Plan Your Trip with {HOST.name}</WhatsAppButton>
      </Reveal>
    </div></section>
  );
}
