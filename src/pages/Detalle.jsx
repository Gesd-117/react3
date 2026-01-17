import { Link, useParams } from "react-router-dom";
import Carrusel from "../components/carrusel"
import { useEffect, useState } from "react";
import CardPeliculas from "../components/CardPeliculas";


const Detalle = () => {

    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const parametro = useParams();

    const ruta = "https://image.tmdb.org/t/p/original/";
    let genero = ""
    let API = ""

    if (parametro.genero == "cine") {
        API = `https://api.themoviedb.org/3/movie/${parametro.id}?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`;
    } else {
        API = `https://api.themoviedb.org/3/tv/${parametro.id}?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`;
    }


    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDatos(data);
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

        <>

            <div className="banner" style={{ backgroundImage: "url(" + ruta + datos.backdrop_path + ")" }}>
                <div className="p-4 sombra">
                    <h1 className="pt-5 display-1 banner_titulo">{datos.title || datos.name}</h1>
                    <h5 className="pt-5 display-4 banner_titulo">{datos.tagline}</h5>

                    {datos.genres && datos.genres.length > 0 && (
                        <h5 className="display-5 banner_titulo">Genero: {datos.genres[0].name}</h5>

                    )}
                    {datos.production_countries && (
                        <h5 className="display-5">Producida en: {datos.production_countries[0].name} </h5>
                    )}
                                    {datos.vote_average && datos.vote_average > 0 && (
                    <h2 className="my-4">Average: <span className=" badge lg-ba bg-warning p-2">{datos.vote_average.toFixed(1)}%</span></h2> 
                )}
                
                <p className="banner_descripcion">{datos.overview}</p>
                

                
                </div>
            </div>

        </>
    )
}

export default Detalle