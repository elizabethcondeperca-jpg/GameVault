import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { pedir, TIPOS, GENEROS, DISPONIBILIDAD } from '../api'
import TarjetaJuego from '../components/TarjetaJuego'
import Banner from '../components/Banner'

export default function Inicio() {
  const [juegos, setJuegos] = useState([])
  const [plataformas, setPlataformas] = useState([])
  const [stats, setStats] = useState(null)

  // Filtros de la URL
  const [filtros, setFiltros] = useSearchParams()

  // Carga plataformas y estadísticas
  useEffect(() => {
    pedir('/plataformas/').then((r) => setPlataformas(r.data))
    pedir('/estadisticas/').then((r) => setStats(r.data))
  }, [])

  // Carga los juegos según los filtros
  useEffect(() => {
    pedir('/videojuegos/?' + filtros.toString()).then((r) => setJuegos(r.data))
  }, [filtros])

  // Envía el formulario al cambiar un filtro
  function enviar(e) {
    e.target.form.requestSubmit()
  }

  // Guarda los filtros en la URL sin recargar la página
  function filtrar(e) {
    e.preventDefault()
    const nuevos = new URLSearchParams()
    for (const [campo, valor] of new FormData(e.target)) {
      if (valor) nuevos.set(campo, valor)
    }
    setFiltros(nuevos)
  }

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <p className="etiqueta">// la guía de videojuegos multiplataforma</p>
          <h1>¿Dónde se juega <em>qué</em>?</h1>
          <p className="bajada">
            Consolas, PC, portátiles, móviles y VR. Infórmate en qué plataformas está cada juego, si es exclusivo y
            dónde se puede conseguir.
          </p>

          {stats && (
            <div className="stats">
              <div className="stat amarillo">
                <svg viewBox="0 0 24 24"><path d="M6 9h4M8 7v4M15 10h.01M18 8h.01M7.5 5h9A4.5 4.5 0 0 1 21 9.5v5a3.5 3.5 0 0 1-6.3 2.1L13.5 15h-3l-1.2 1.6A3.5 3.5 0 0 1 3 14.5v-5A4.5 4.5 0 0 1 7.5 5z" /></svg>
                <b>{stats.total_juegos}</b>
                <span>juegos</span>
              </div>
              <div className="stat azul">
                <svg viewBox="0 0 24 24"><path d="M3 5h13v9H3zM7 18h5M9.5 14v4M17 9h4v11h-4zM19 17h.01" /></svg>
                <b>{stats.total_plataformas}</b>
                <span>plataformas</span>
              </div>
              <div className="stat rojo">
                <svg viewBox="0 0 24 24"><path d="M4 7h16l-1.5 12h-13zM9 7a3 3 0 0 1 6 0M9.5 12h5" /></svg>
                <b>{stats.total_tiendas}</b>
                <span>tiendas</span>
              </div>
            </div>
          )}
        </div>

        <Banner />
      </section>

      <div className="cinta">
        <div className="cinta-mov">
          {plataformas.concat(plataformas).map((p, i) => (
            <span key={i}>{p.nombre} ✦</span>
          ))}
        </div>
      </div>

      {/* Filtros */}
      <form className="panel-filtros" key={filtros.toString() + plataformas.length} onSubmit={filtrar}>
        <div className="buscador">
          <button type="submit">⌕</button>
          <input name="buscar" placeholder="Busca por título o desarrolladora… (Enter)" defaultValue={filtros.get('buscar')} />
        </div>

        <div className="fila-chips">
          <label className="chip-filtro">
            <input type="radio" name="tipo" value="" defaultChecked={!filtros.get('tipo')} onChange={enviar} />
            Todos
          </label>
          {Object.keys(TIPOS).map((tipo) => (
            <label key={tipo} className={'chip-filtro t-' + tipo}>
              <input type="radio" name="tipo" value={tipo} defaultChecked={filtros.get('tipo') === tipo} onChange={enviar} />
              {TIPOS[tipo]}
            </label>
          ))}
        </div>

        <div className="fila-selects">
          <select name="genero" defaultValue={filtros.get('genero') || ''} onChange={enviar}>
            <option value="">Género: todos</option>
            {Object.keys(GENEROS).map((g) => <option key={g} value={g}>{GENEROS[g]}</option>)}
          </select>

          <select name="disponibilidad" defaultValue={filtros.get('disponibilidad') || ''} onChange={enviar}>
            <option value="">Disponibilidad: todas</option>
            {Object.keys(DISPONIBILIDAD).map((d) => <option key={d} value={d}>{DISPONIBILIDAD[d]}</option>)}
          </select>

          <select name="plataforma" defaultValue={filtros.get('plataforma') || ''} onChange={enviar}>
            <option value="">Plataforma: todas</option>
            {plataformas.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>

          <button type="button" className="btn btn-chico" onClick={() => setFiltros({})}>Limpiar ✕</button>
        </div>
      </form>

      <section className="contenedor">
        <div className="titulo-seccion">
          <h2>Videojuegos</h2>
          <span className="contador">{juegos.length} resultados</span>
        </div>

        {juegos.length === 0 && <div className="vacio">GAME OVER — no hay juegos con esos filtros.</div>}

        <div className="grilla">
          {juegos.map((j) => <TarjetaJuego key={j.id} juego={j} />)}
        </div>
      </section>
    </>
  )
}
