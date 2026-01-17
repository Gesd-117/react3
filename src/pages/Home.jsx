import { Link } from "react-router-dom";
import Carrusel from "../components/carrusel"
import { useEffect, useState } from "react";
import CardPeliculas from "../components/CardPeliculas";

const API = 'https://api.themoviedb.org/3/trending/movie/day?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';

const Home = () => {

  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getDatos = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setDatos(data.results);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  useEffect(() => {
    getDatos();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar</h4>
        <p>{error}</p>
      </div>
    );
  }


  return (
    <div>
      <Carrusel />
      <h3 className="text-center py-4">Inicio</h3>

      <div className="container">
        <div className="row">
          {datos.map((item) => (
            <CardPeliculas key={item.id} item={item} genero={"cine"}/>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home