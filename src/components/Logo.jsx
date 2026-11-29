// Official Le Boss Tours logo files (unaltered artwork, transparent background).
// mark = the symbol only (for the slim header); full = symbol + wordmark (for the footer).
const LOGO = {
  mark: { src: "/img/logo-mark.png", w: 513, h: 676 },
  full: { src: "/img/logo-full.png", w: 930, h: 828 },
};
export default function Logo({ variant = "full", className = "", height, width }) {
  const l = LOGO[variant];
  return <img className={className} src={l.src} width={l.w} height={l.h} alt="Le Boss Tours logo" style={{ height, width }} decoding="async" />;
}
