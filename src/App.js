import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import FilmDetay from "./FilmDetay";

const AnaSayfa = () => {
  return (
    <div>
      <h1>Ana Sayfa</h1>
      <p>Film Rehberine Hoş Geldiniz 🎬</p>
    </div>
  );
};

const Filmler = () => {
  const filmler = [
    { slug: "yildizlararasi", ad: "Yıldızlararası" },
    { slug: "kurulus", ad: "Kuruluş" },
    { slug: "matrix", ad: "Matrix" },
    { slug: "prestij", ad: "Prestij" },
    { slug: "inception", ad: "Inception" },
    { slug: "gladiator", ad: "Gladiator" }
  ];

  return (
    <div>
      <h1>Filmler 🎥</h1>

      <ul>
        {filmler.map((film) => (
          <li key={film.slug}>
            {film.ad}
          </li>
        ))}
      </ul>
    </div>
  );
};

const NotFound = () => {
  return <h1>404 - Kaybolmuş Gibisiniz 😢</h1>;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/filmler" element={<Filmler />} />
        <Route path="/film/:filmSlug" element={<FilmDetay />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;