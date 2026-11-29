import { useState } from "react";
// Photo with caption. Hides itself if the image fails to load, so there are never broken-image boxes.
export default function Figure({ photo, caption, tag, className = "", position }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const text = caption === undefined ? photo.caption : caption;
  return (
    <figure className={className}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" decoding="async"
        style={position ? { objectPosition: position } : undefined} onError={() => setFailed(true)} />
      {(text || tag) && <figcaption>{tag && <span className="tag">{tag}</span>}{text}</figcaption>}
    </figure>
  );
}
