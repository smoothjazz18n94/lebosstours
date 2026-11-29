import { useState } from "react";
// Illustrated placeholder scenes. <Photo> shows a real image when `src` is set, and falls back to the scene.
export function Scene({ kind, a, b, label }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="400" height="300" fill={a} />
      <circle cx="300" cy="90" r="38" fill={b} opacity=".85" />
      {kind === "city" && <g fill="#10261f"><rect x="40" y="150" width="50" height="150" /><rect x="100" y="110" width="40" height="190" /><rect x="150" y="170" width="60" height="130" /><rect x="220" y="130" width="45" height="170" /><rect x="275" y="180" width="70" height="120" /></g>}
      {kind === "fort" && <><path d="M0 230Q200 210 400 230V300H0Z" fill="#1c5f78" /><g fill="#10261f"><rect x="70" y="150" width="260" height="90" />{[70, 130, 190, 250, 300].map((x) => <rect key={x} x={x} y="125" width="32" height="30" />)}</g></>}
      {kind === "forest" && <><g fill="#10261f"><circle cx="40" cy="220" r="80" /><circle cx="160" cy="240" r="90" /><circle cx="290" cy="220" r="85" /><circle cx="390" cy="240" r="80" /></g><path d="M0 150Q200 175 400 145" stroke={b} strokeWidth="3" fill="none" /></>}
      {kind === "water" && <><path d="M0 170H400V300H0Z" fill="#1d5b66" /><path d="M0 200Q100 190 200 200T400 200M0 235Q100 225 200 235T400 235" stroke={b} strokeWidth="2" fill="none" opacity=".7" /><path d="M60 170Q64 110 90 90M90 90Q120 85 135 105M90 90Q70 70 40 85" stroke="#10261f" strokeWidth="6" fill="none" /></>}
      {kind === "hills" && <><path d="M0 220Q90 120 200 190T400 150V300H0Z" fill="#274f2c" /><path d="M0 260Q120 200 240 250T400 230V300H0Z" fill="#10261f" /></>}
      {kind === "falls" && <><path d="M0 200Q100 130 200 190T400 160V300H0Z" fill="#1a4634" /><path d="M200 120V230" stroke="#eaf3ec" strokeWidth="14" opacity=".85" /><path d="M0 250Q100 230 200 250T400 245V300H0Z" fill="#10261f" /></>}
    </svg>
  );
}
export function Photo({ src, alt, scene, className, position, loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) return <img className={className} src={src} alt={alt} loading={loading} decoding="async" style={position ? { objectPosition: position } : undefined} onError={() => setFailed(true)} />;
  return <Scene {...scene} label={alt} />;
}
export function HeroArt() {
  return (
    <svg className="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a Ghana coastline at golden hour with palms and a historic fort">
      <defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a5a4a" /><stop offset=".55" stopColor="#c79a5a" /><stop offset="1" stopColor="#e9c98e" /></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#hs)" /><circle cx="1150" cy="470" r="90" fill="#f6e2b0" opacity=".9" />
      <path d="M0 560Q400 520 800 560T1600 545V900H0Z" fill="#173D32" opacity=".85" /><path d="M0 640Q400 600 800 640T1600 625V900H0Z" fill="#0f2a22" />
      <g fill="#0f2a22"><rect x="980" y="500" width="260" height="90" />{[980, 1040, 1100, 1160].map((x) => <rect key={x} x={x} y="470" width="40" height="40" />)}</g>
      <g stroke="#0b1f19" strokeWidth="10" fill="none"><path d="M240 780Q250 600 300 520" /><path d="M300 520Q380 500 430 560M300 520Q240 470 170 510M300 520Q330 440 400 430M300 520Q260 560 200 600" /></g>
    </svg>
  );
}
