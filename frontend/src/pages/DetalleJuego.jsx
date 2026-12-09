import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { pedir, MODELOS } from '../api'
import Portada from '../components/Portada'

export default function DetalleJuego() {
  const { id } = useParams()
  const [juego, setJuego] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    pedir('/videojuegos/' + id + '/').then((r) => {
      if (r.ok) setJuego(r.data)
      else setError(true)
    })
  }, [id])

  if (error) return <div className="contenedor vacio">Juego no encontrado (404).</div>
  if (!juego) return <div className="contenedor">Cargando…</div>

  return (
    <section className="contenedor detalle">
      <Link to="/" className="volver">← Volver a videojuegos</Link>

      <div className="detalle-grid">
        <Portada juego={juego} grande />

        <div>
          <span className={'sello estatico ' + juego.disponibilidad}>{juego.disponibilidad_texto}</span>
          <h1>{juego.titulo}</h1>
          <p className="meta grande">{juego.desarrolladora} · {juego.anio_lanzamiento} · {juego.genero_texto}</p>
          <p className="descripcion">{juego.descripcion}</p>

          <p className="mini">Precio referencial</p>
          <p className="precio-grande">{juego.precio == 0 ? 'Gratis' : 'USD $' + juego.precio}</p>

          <h3 className="sub">Se juega en</h3>
          <div className="chips">
            {juego.plataformas_info.map((p) => (
              <Link key={p.id} to={'/?plataforma=' + p.id} className={'chip grande t-' + p.tipo}>{p.nombre}</Link>
            ))}
          </div>

          <h3 className="sub">Dónde se puede conseguir</h3>
          {juego.tiendas_info.length === 0 && <p className="meta">Sin tiendas registradas.</p>}

          {/* Tiendas agrupadas por tipo */}
          {Object.keys(MODELOS).map((modelo) => {
            const lista = juego.tiendas_info.filter((t) => t.modelo_acceso === modelo)
            if (lista.length === 0) return null
            return (
              <div key={modelo} className="grupo-tiendas">
                <span className="mini">{MODELOS[modelo]}</span>
                {lista.map((t) => (
                  <a key={t.id} href={t.sitio_web} target="_blank" className="tienda">{t.nombre} ↗</a>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
