import { Link, useParams } from "react-router-dom";
import Carrusel from "../components/carrusel"
import { useEffect, useState } from "react";
import CardPeliculas from "../components/CardPeliculas";

const APIPelPopularesCine = 'https://api.themoviedb.org/3/discover/movie?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE&with_genres=';
const APIPelPopularesTv = 'https://api.themoviedb.org/3/discover/tv?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE&with_genres=';


const Generos = () => {

    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const params = useParams()

    let tipo = ""
    let API = ""
    let titulo = ""

    if (params.genero == "cine") {
        API = APIPelPopularesCine + params.id
        titulo = "Populares en el Cine"
        tipo = "cine"
  } else{
        API = APIPelPopularesTv + params.id
        titulo = "Populares en TV"
        tipo = "tv"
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
            <div>
                <div className="row">
                    {datos.map((item) => (
                        <CardPeliculas key={item.id} item={item} genero = {params.genero}/>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Generos