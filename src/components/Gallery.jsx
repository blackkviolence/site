import { useEffect, useState } from "react";
import { PHOTOS } from "../config.js";
import { placeholder } from "../placeholder.js";

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const src = (p, i) => p.src || placeholder(i, p.ratio);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + PHOTOS.length) % PHOTOS.length);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <div className="masonry">
        {PHOTOS.map((p, i) => (
          <button key={i} className="shot" onClick={() => setOpen(i)} aria-label={`Abrir foto ${i + 1}`}>
            <img src={src(p, i)} alt="" loading="lazy" style={{ aspectRatio: p.ratio }} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img src={src(PHOTOS[open], open)} alt="" />
          <button className="x" aria-label="Fechar">×</button>
        </div>
      )}
    </>
  );
}
