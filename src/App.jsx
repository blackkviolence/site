import { useEffect, useState } from "react";
import Home from "./components/Home.jsx";
import Header from "./components/Header.jsx";
import Gallery from "./components/Gallery.jsx";
import Films from "./components/Films.jsx";
import Contact from "./components/Contact.jsx";

const ROUTES = { photos: Gallery, films: Films, contact: Contact };
const read = () => (location.hash.replace(/^#\/?/, "").split("/")[0] || "home").toLowerCase();

export default function App() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  const Page = ROUTES[route];
  if (!Page) return <Home />;
  return (
    <div className="inner">
      <Header />
      <main key={route} className="page"><Page /></main>
    </div>
  );
}
