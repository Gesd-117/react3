import { Link, useParams } from "react-router-dom";
import Carrusel from "../components/carrusel"
import { useEffect, useState } from "react";
import CardPeliculas from "../components/CardPeliculas";

const APIPelTendenciasCine  ='https://api.themoviedb.org/3/trending/movie/day?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';
const APIEnTelevision       ='https://api.themoviedb.org/3/tv/on_the_air?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE'; 
const APIPelProximamente    ='https://api.themoviedb.org/3/movie/upcoming?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';   
const APIPelRecientes       ='https://api.themoviedb.org/3/movie/now_playing?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE'; 
const APIPelMCTMDBEl        ='https://api.themoviedb.org/3/movie/top_rated?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';
const APIPelMCTMDBElTv      ='https://api.themoviedb.org/3/tv/top_rated?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';


const Tendencias = () => {

  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const params = useParams()

  let API = ""
  let titulo = ""
  let genero = ""

  if (params.id == "tendenciascine"){ 
    API = APIPelTendenciasCine 
    titulo = "Tendencias cine"
    genero = "cine"
  }
  if (params.id == "tendenciastv"){ 
    API = APIEnTelevision
    titulo = "Tendencias TV"
    genero = "tv"
  }
  if (params.id == "proximamente"){ 
    API = APIPelProximamente
    titulo = "Proximamente"
    genero = "cine"
  }
  if (params.id == "recientes"){ 
    API = APIPelRecientes
    titulo = "Recientes"
    genero = "cine"
  }
  if (params.id == "mejorvaloradascine"){ 
    API = APIPelMCTMDBEl
    titulo = "Mejor valoradas cine"
    genero = "cine"
  }    
  if (params.id == "mejorvaloradastv"){ 
    API = APIPelMCTMDBElTv
    titulo = "Mejor valoradas TV"
    genero = "tv"
  }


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
  }, [params.id]);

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
        <h4>Error al cargar</h4>1
        <p>{error}</p>
      </div>
    );
  }


  return (
    <div className="container">
      <h3 className="text-center py-4">{titulo}</h3>
      <div className="py-4 d-flex justify-content-center gap-3">
        <Link to="/tendencias/tendenciascine" href="#" className="btn btn-outline-success">Tendencias Cine</Link>
        <Link to="/tendencias/tendenciastv" href="#" className="btn btn-outline-secondary">Tendencias TV</Link>
        <Link to="/tendencias/proximamente" href="#" className="btn btn-outline-info">Proximamente</Link>
        <Link to="/tendencias/recientes" href="#" className="btn btn-outline-danger">Recientes</Link>
        <Link to="/tendencias/mejorvaloradascine" href="#" className="btn btn-outline-light">Mejor valoradas Cine</Link>
        <Link to="/tendencias/mejorvaloradastv" href="#" className="btn btn-outline-warning">Mejor valoradas TV</Link>
      </div>
      <div>
        <div className="row">
          {datos.map((item) => (
            <CardPeliculas key={item.id} item={item} genero={genero}/>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tendencias