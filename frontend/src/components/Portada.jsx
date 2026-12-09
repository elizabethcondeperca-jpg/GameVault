// Portada del juego
export default function Portada({ juego, grande }) {
  const clase = grande ? 'portada grande' : 'portada'

  if (juego.imagen) {
    return <img className={clase} src={juego.imagen} alt={juego.titulo} />
  }

  // Sin imagen: portada de colores
  return (
    <div className={clase + ' generada color-' + (juego.id % 6)}>
      <span className="iniciales">{juego.titulo[0]}</span>
      <span className="titulo-portada">{juego.titulo}</span>
    </div>
  )
}
