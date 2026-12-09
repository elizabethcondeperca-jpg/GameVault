import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { pedir, TIPOS, MODELOS } from '../api'

// Plataformas y tiendas por secciones
export default function Ecosistema() {
  const [plataformas, setPlataformas] = useState([])
  const [tiendas, setTiendas] = useState([])

  useEffect(() => {
    pedir('/plataformas/').then((r) => setPlataformas(r.data))
    pedir('/tiendas/').then((r) => setTiendas(r.data))
  }, [])

  return (
    <section className="contenedor">
      <p className="etiqueta">// plataformas de videojuegos</p>
      <h1 className="titulo-pagina">Ecosistema</h1>

      <div className="bloque">
        <h2><span className="num">1</span> Por dispositivo</h2>
        <div className="columnas">
          {Object.keys(TIPOS).map((tipo) => (
            <div key={tipo} className={'columna t-' + tipo}>
              <h4>{TIPOS[tipo]}</h4>
              {plataformas.filter((p) => p.tipo === tipo).map((p) => (
                <Link key={p.id} to={'/?plataforma=' + p.id} className="item-plat">
                  <b>{p.nombre}</b>
                  <small>{p.fabricante}</small>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {Object.keys(MODELOS).map((modelo, i) => (
        <div key={modelo} className="bloque">
          <h2><span className="num">{i + 2}</span> {MODELOS[modelo]}</h2>
          <div className="lista-tiendas">
            {tiendas.filter((t) => t.modelo_acceso === modelo).map((t) => (
              <a key={t.id} href={t.sitio_web} target="_blank" className={'tienda-card m-' + modelo}>
                {t.nombre} <span>↗</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
