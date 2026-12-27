import { useEffect, useState } from "react";
import { FILMS } from "../config.js";
import { placeholder } from "../placeholder.js";

export default function Films() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  const f = open !== null ? FILMS[open] : null;
  return (
    <>
      <div className="films">
        {FILMS.map((m, i) => (
          <button key={i} className="film" onClick={() => setOpen(i)}>
            <span className="thumb">
              <img src={m.thumb || placeholder(i + 2, 16 / 9, m.title)} alt="" loading="lazy" />
              <span className="play" aria-hidden="true">▶</span>
            </span>
            <span className="cap"><b>{m.title}</b><span>{m.year}</span></span>
          </button>
        ))}
      </div>
      {f && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="player" onClick={(e) => e.stopPropagation()}>
            {f.youtube ? (
              <iframe src={`https://www.youtube.com/embed/${f.youtube}?autoplay=1&rel=0`} title={f.title}
                allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
            ) : f.file ? (
              <video src={f.file} controls autoPlay />
            ) : (
              <p>Adicione "youtube" ou "file" em src/config.js para este filme.</p>
            )}
          </div>
          <button className="x" aria-label="Fechar" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </>
  );
}
