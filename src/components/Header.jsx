import { SITE } from "../config.js";
export default function Header() {
  return (
    <header className="hdr">
      <a className="brand" href="#/" aria-label={`${SITE.name} — voltar para a televisão`}>{SITE.name}</a>
    </header>
  );
}
