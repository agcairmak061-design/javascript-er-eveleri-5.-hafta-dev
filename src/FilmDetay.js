import { useNavigate } from "react-router-dom";

const FilmDetay = () => {
  const navigate = useNavigate();

  const geriDon = () => {
    navigate("/filmler");
  };

  return (
    <div>
      <h1>Film Detayı</h1>

      {/* diğer içeriklerin */}

      <button onClick={geriDon}>
        Listeye Dön
      </button>
    </div>
  );
};

export default FilmDetay;