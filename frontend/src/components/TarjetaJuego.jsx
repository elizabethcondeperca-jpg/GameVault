import { Link } from 'react-router-dom'
import Portada from './Portada'

// Tarjeta de un juego
export default function TarjetaJuego({ juego }) {
  return (
    <Link to={'/juego/' + juego.id} className="tarjeta">
      <div className="tarjeta-img">
        <Portada juego={juego} />
        <span className={'sello ' + juego.disponibilidad}>{juego.disponibilidad_texto}</span>
      </div>

      <div className="tarjeta-cuerpo">
        <h3>{juego.titulo}</h3>
        <p className="meta">{juego.desarrolladora} · {juego.anio_lanzamiento}</p>

        <div className="chips">
          {juego.plataformas_info.map((p) => (
            <span key={p.id} className={'chip t-' + p.tipo}>{p.nombre}</span>
          ))}
        </div>

        <div className="tarjeta-pie">
          <span className="genero">{juego.genero_texto}</span>
          <span className="precio">{juego.precio == 0 ? 'GRATIS' : '~$' + juego.precio}</span>
        </div>
      </div>
    </Link>
  )
}
