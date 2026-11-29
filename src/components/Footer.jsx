import Logo from "./Logo.jsx";
import SocialIcon from "./SocialIcons.jsx";
import { NAV } from "../data.js";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, SOCIALS } from "../config.js";
export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="cols">
        <div>
          <a className="footer-logo" href="#home" aria-label="Le Boss Tours, back to top"><Logo variant="full" /></a>
          <p className="ftag">Your stress-free experience.</p>
          <p>Personalized tours and travel planning across Ghana, with additional travel assistance for West Africa and outbound arrangements on request.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>Telephone: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
            <li>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li>Location: Accra, Ghana</li>
            {SOCIALS.filter((s) => !s.url).map((s) => <li key={s.name}>{s.name}: {s.handle}</li>)}
          </ul>
          {SOCIALS.some((s) => s.url) && (
            <ul className="social" aria-label="Le Boss Tours on social media">
              {SOCIALS.filter((s) => s.url).map((s) => (
                <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name}: ${s.handle} (opens in a new tab)`}><SocialIcon name={s.name} /></a></li>
              ))}
            </ul>
          )}
        </div>
        <div><h4>Explore</h4><ul>{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Le Boss Tours. All rights reserved.</div>
    </div></footer>
  );
}
