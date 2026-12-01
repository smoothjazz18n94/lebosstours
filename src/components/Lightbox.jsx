import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const Ctx = createContext({ open: () => {} });
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null); // { items, index }
  const opener = useRef(null);
  const open = useCallback((items, index = 0) => { opener.current = document.activeElement; setState({ items, index }); }, []);
  const close = useCallback(() => { setState(null); opener.current?.focus?.(); }, []);
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {state && <Viewer state={state} setState={setState} close={close} />}
    </Ctx.Provider>
  );
}

function Viewer({ state, setState, close }) {
  const { items, index } = state;
  const item = items[index];
  const many = items.length > 1;
  const box = useRef(null);
  const touch = useRef(null);
  const go = useCallback((d) => setState((s) => ({ ...s, index: (s.index + d + s.items.length) % s.items.length })), [setState]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.querySelector(".lb-close")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight" && many) go(1);
      else if (e.key === "ArrowLeft" && many) go(-1);
      else if (e.key === "Tab") { // keep focus inside the dialog
        const f = [...box.current.querySelectorAll("button")];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
  }, [close, go, many]);

  useEffect(() => { // preload neighbours so next/previous feels instant
    [1, -1].forEach((d) => { const n = items[(index + d + items.length) % items.length]; if (n) new Image().src = n.src; });
  }, [index, items]);

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" ref={box}
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains("lb-stage")) close(); }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null || !many) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <button type="button" className="lb-btn lb-close" onClick={close} aria-label="Close photo viewer">✕</button>
      {many && <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>}
      {many && <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next photo">›</button>}
      <div className="lb-stage">
        <img key={item.src} src={item.src} alt={item.alt} />
        <p className="lb-cap" aria-live="polite">{item.caption}{many && <span className="lb-count">{item.caption ? " · " : ""}{index + 1} / {items.length}</span>}</p>
      </div>
    </div>
  );
}
