import { useState } from "react";
import { useLightbox } from "./Lightbox.jsx";
// Photo with caption. Click or press Enter to open the photo viewer. Hides itself if the image fails to load.
export default function Figure({ photo, caption, tag, className = "", position, gallery, index = 0 }) {
  const [failed, setFailed] = useState(false);
  const { open } = useLightbox();
  if (failed) return null;
  const text = caption === undefined ? photo.caption : caption;
  const list = gallery || [photo];
  const items = list.map((g) => ({ src: g.src, alt: g.alt, caption: [g.tag, g.caption].filter(Boolean).join(" · ") }));
  return (
    <figure className={className}>
      <button type="button" className="zoom" aria-label={`View larger: ${photo.alt}`} onClick={() => open(items, gallery ? index : 0)}>
        <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" decoding="async"
          style={position ? { objectPosition: position } : undefined} onError={() => setFailed(true)} />
      </button>
      {(text || tag) && <figcaption>{tag && <span className="tag">{tag}</span>}{text}</figcaption>}
    </figure>
  );
}
