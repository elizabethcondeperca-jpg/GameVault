import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { pedir } from '../api'

// Carrusel del banner
export default function Banner() {
  const [imagenes, setImagenes] = useState([])
  const [actual, setActual] = useState(0)

  useEffect(() => {
    pedir('/banner/').then((r) => setImagenes(r.data))
  }, [])

  function siguiente() {
    setActual(actual === imagenes.length - 1 ? 0 : actual + 1)
  }

  function anterior() {
    setActual(actual === 0 ? imagenes.length - 1 : actual - 1)
  }

  // Cambia de imagen cada 5 segundos
  useEffect(() => {
    if (imagenes.length < 2) return
    const espera = setTimeout(siguiente, 5000)
    return () => clearTimeout(espera)
  })

  // Sin banners: imagen por defecto (está en frontend/public)
  if (imagenes.length === 0) {
    return (
      <section className="banner defecto">
        <img src="/banner-defecto.jpg" alt="Explora nuevos mundos" className="visible" />
      </section>
    )
  }

  const item = imagenes[actual]

  return (
    <section className="banner">
      {imagenes.map((b, i) => (
        <img key={b.id} src={b.imagen} alt={b.titulo} className={i === actual ? 'visible' : ''} />
      ))}

      <div className="banner-info">
        <span className="banner-tag">Destacado</span>
        <h2>{item.titulo}</h2>
        {item.videojuego && <Link to={'/juego/' + item.videojuego} className="btn btn-amarillo btn-chico">Ver ficha →</Link>}
      </div>

      <button className="banner-flecha izq" onClick={anterior}>‹</button>
      <button className="banner-flecha der" onClick={siguiente}>›</button>

      <div className="banner-puntos">
        {imagenes.map((b, i) => (
          <button key={b.id} className={i === actual ? 'activo' : ''} onClick={() => setActual(i)} />
        ))}
      </div>
    </section>
  )
}
