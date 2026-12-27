const TONES = [["#7a2e24","#1c1210"],["#27384f","#0d1118"],["#5b4a2b","#17130c"],["#4a2a4f","#140c16"],["#2c4a3f","#0b1411"],["#6b3a2a","#150d0a"]];
export function placeholder(i, ratio = 1, label = "") {
  const w = 800, h = Math.round(w / ratio), [a, b] = TONES[i % TONES.length];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='50%' fill='rgba(255,255,255,.35)' font-family='Arial' font-weight='700' font-size='34' text-anchor='middle'>${label || i + 1}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
