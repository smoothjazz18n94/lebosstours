import { useEffect, useState } from "react";
import { NAV } from "../data.js";
import WhatsAppButton from "./WhatsAppButton.jsx";
import Logo from "./Logo.jsx";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="mark brand" href="#home" aria-label="Le Boss Tours home">
          <span className="logo-tile"><Logo variant="mark" className="logo-mark" /></span>
          <span className="brand-text">Le Boss <span>Tours</span></span>
        </a>
        <button className="burger" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        <nav id="main-nav" className={`links${open ? " open" : ""}`} aria-label="Main" onClick={(e) => e.target.tagName === "A" && setOpen(false)}>
          {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <WhatsAppButton className="btn">Plan Your Trip</WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
