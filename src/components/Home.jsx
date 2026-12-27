import { useEffect, useRef } from "react";

// Posições medidas no vídeo original (1920×1080), em pixels do vídeo.
const W = 1920, H = 1080;
const MENU = [
  { label: "Photos",  to: "photos",  cx: 920.5, cy: 185 },
  { label: "Films",   to: "films",   cx: 921,   cy: 260.5 },
  { label: "Contact", to: "contact", cx: 920,   cy: 336 },
];

export default function Home() {
  const stage = useRef(null);

  // lanterna: segue o mouse (ou o dedo) com um leve atraso suave
  useEffect(() => {
    const el = stage.current;
    const pos = { x: el.clientWidth * 0.487, y: el.clientHeight * 0.3 };
    const target = { ...pos };
    let raf;
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      el.style.setProperty("--x", pos.x + "px");
      el.style.setProperty("--y", pos.y + "px");
      raf = requestAnimationFrame(tick);
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
    };
    addEventListener("pointermove", move);
    addEventListener("pointerdown", move);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", move);
    };
  }, []);

  return (
    <div className="home">
      <div className="stage" ref={stage}>
        <video className="room" src="/room.mp4" poster="/poster.jpg"
          autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="dark" aria-hidden="true" />
        <nav className="tv-menu" aria-label="Menu principal">
          {MENU.map((m) => (
            <a key={m.to} href={`#/${m.to}`} className="tv-link"
              style={{ left: `${(m.cx / W) * 100}%`, top: `${(m.cy / H) * 100}%` }}>
              {m.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}