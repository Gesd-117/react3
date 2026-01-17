import { Link } from "react-router-dom"

const CardPeliculas = ({item , genero}) => {
  return (
    <div className="col-md-3 mb-5">
      <div className="card h-100">
        <div className="card-header p-0">
          <img src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`} alt="{item.title}" className="img-fluid" />
        </div>
        <div className="card-body text-center">
          <h5>{item.title || item.name}</h5>
          <p> Popularidad: <span className="badge rounded-pill text-bg-danger">{item.popularity}</span></p>
        </div>
        <div className="card-footer text-center">
          <Link to={`/detalle/${item.id}/${genero}`} type="button" class="btn btn-outline-info btn-sm me-2">Detalle</Link>
          <button type="button" class="btn btn-outline-warning btn-sm" data-bs-toggle="modal" data-bs-target={`#${item.id}`}>Modal</button>
        </div>
      </div>
      <div className="modal fade" id={item.id || item.name} tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">{item.title}</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-4">
                  <img src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`} alt="{item.title}" className="img-fluid" />
                </div>
                <div className="col-md-8">
                  <h5>{item.title}</h5>
                  <p>Popularidad: <span className="badge rounded-pill text-bg-danger">{item.popularity}</span></p>
                  <p>fecha de lanzamiento: <span className="badge rounded-pill text-bg-danger">{item.release_date}</span></p>
                  <p>Valoracion: <span className="badge rounded-pill text-bg-danger">{item.vote_average}/10</span></p>
                  <p>{item.overview}</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardPeliculas