import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { pedir, getToken } from '../api'
import Portada from '../components/Portada'
import FormJuego from '../components/FormJuego'
import FormPlataforma from '../components/FormPlataforma'
import FormTienda from '../components/FormTienda'
import FormBanner from '../components/FormBanner'

export default function Admin() {
  const [pestana, setPestana] = useState('videojuegos')
  const [juegos, setJuegos] = useState([])
  const [plataformas, setPlataformas] = useState([])
  const [tiendas, setTiendas] = useState([])
  const [banners, setBanners] = useState([])
  const [mensaje, setMensaje] = useState('')

  // Formulario abierto (null = cerrado)
  const [editando, setEditando] = useState(null)
  const registro = editando === 'nuevo' ? null : editando

  function cargarTodo() {
    pedir('/videojuegos/').then((r) => setJuegos(r.data))
    pedir('/plataformas/').then((r) => setPlataformas(r.data))
    pedir('/tiendas/').then((r) => setTiendas(r.data))
    pedir('/banner/').then((r) => setBanners(r.data))
  }

  useEffect(() => {
    cargarTodo()
  }, [])

  // Sin login no se entra
  if (!getToken()) return <Navigate to="/login" />

  function cambiarPestana(nombre) {
    setPestana(nombre)
    setEditando(null)
    setMensaje('')
  }

  // Abre el formulario
  function abrir(dato) {
    setEditando(dato)
    window.scrollTo(0, 0)
  }

  function alTerminar() {
    setEditando(null)
    setMensaje('✔ Guardado correctamente')
    cargarTodo()
  }

  function cerrarFormulario() {
    setEditando(null)
  }

  async function eliminar(ruta, nombre) {
    if (!confirm('¿Eliminar "' + nombre + '"?')) return
    const r = await pedir(ruta, 'DELETE')
    if (r.ok) setMensaje('✔ "' + nombre + '" eliminado')
    else setMensaje('✖ ' + r.data.detail)
    cargarTodo()
  }

  return (
    <section className="contenedor">
      <p className="etiqueta">// panel administrativo</p>
      <h1 className="titulo-pagina">Panel admin</h1>

      <div className="pestanas">
        {['videojuegos', 'plataformas', 'tiendas', 'banner'].map((p) => (
          <button key={p} className={pestana === p ? 'activa' : ''} onClick={() => cambiarPestana(p)}>{p}</button>
        ))}

        {pestana === 'banner'
          ? <button className="btn btn-amarillo nuevo" onClick={() => abrir('nuevo')} disabled={banners.length >= 5}>+ Subir imagen ({banners.length}/5)</button>
          : <button className="btn btn-amarillo nuevo" onClick={() => abrir('nuevo')}>+ Nuevo</button>}
      </div>

      {mensaje && <p className="aviso">{mensaje}</p>}

      {/* Formularios */}
      {editando && pestana === 'videojuegos' && (
        <FormJuego key={registro ? registro.id : 'nuevo'} juego={registro} plataformas={plataformas} tiendas={tiendas}
          alTerminar={alTerminar} alCancelar={cerrarFormulario} />
      )}
      {editando && pestana === 'plataformas' && (
        <FormPlataforma key={registro ? registro.id : 'nuevo'} plataforma={registro} alTerminar={alTerminar} alCancelar={cerrarFormulario} />
      )}
      {editando && pestana === 'tiendas' && (
        <FormTienda key={registro ? registro.id : 'nuevo'} tienda={registro} alTerminar={alTerminar} alCancelar={cerrarFormulario} />
      )}
      {editando && pestana === 'banner' && (
        <FormBanner key={registro ? registro.id : 'nuevo'} banner={registro} juegos={juegos} alTerminar={alTerminar} alCancelar={cerrarFormulario} />
      )}

      {/* Tablas */}
      {pestana === 'videojuegos' && (
        <table className="tabla">
          <thead>
            <tr><th></th><th>Título</th><th>Disponibilidad</th><th>Plataformas</th><th>Precio</th><th></th></tr>
          </thead>
          <tbody>
            {juegos.map((j) => (
              <tr key={j.id}>
                <td className="mini-portada"><Portada juego={j} /></td>
                <td><b>{j.titulo}</b><br /><small>{j.desarrolladora}</small></td>
                <td><span className={'sello estatico ' + j.disponibilidad}>{j.disponibilidad_texto}</span></td>
                <td>{j.plataformas.length}</td>
                <td>${j.precio}</td>
                <td className="botones">
                  <button className="btn btn-chico" onClick={() => abrir(j)}>Editar</button>
                  <button className="btn btn-chico btn-rojo" onClick={() => eliminar('/videojuegos/' + j.id + '/', j.titulo)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pestana === 'plataformas' && (
        <table className="tabla">
          <thead><tr><th>Nombre</th><th>Tipo</th><th>Fabricante</th><th></th></tr></thead>
          <tbody>
            {plataformas.map((p) => (
              <tr key={p.id}>
                <td><b>{p.nombre}</b></td>
                <td><span className={'chip t-' + p.tipo}>{p.tipo_texto}</span></td>
                <td>{p.fabricante}</td>
                <td className="botones">
                  <button className="btn btn-chico" onClick={() => abrir(p)}>Editar</button>
                  <button className="btn btn-chico btn-rojo" onClick={() => eliminar('/plataformas/' + p.id + '/', p.nombre)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pestana === 'tiendas' && (
        <table className="tabla">
          <thead><tr><th>Nombre</th><th>Modelo</th><th>Sitio web</th><th></th></tr></thead>
          <tbody>
            {tiendas.map((t) => (
              <tr key={t.id}>
                <td><b>{t.nombre}</b></td>
                <td>{t.modelo_texto}</td>
                <td><small>{t.sitio_web}</small></td>
                <td className="botones">
                  <button className="btn btn-chico" onClick={() => abrir(t)}>Editar</button>
                  <button className="btn btn-chico btn-rojo" onClick={() => eliminar('/tiendas/' + t.id + '/', t.nombre)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pestana === 'banner' && (
        <table className="tabla">
          <thead><tr><th>Imagen</th><th>Título</th><th>Lleva a</th><th></th></tr></thead>
          <tbody>
            {banners.length === 0 && <tr><td colSpan="4">Aún no hay imágenes. Sube hasta 5 con "+ Subir imagen".</td></tr>}
            {banners.map((b) => (
              <tr key={b.id}>
                <td><img src={b.imagen} alt={b.titulo} className="mini-banner" /></td>
                <td><b>{b.titulo}</b></td>
                <td><small>{b.videojuego_titulo || '—'}</small></td>
                <td className="botones">
                  <button className="btn btn-chico" onClick={() => abrir(b)}>Editar</button>
                  <button className="btn btn-chico btn-rojo" onClick={() => eliminar('/banner/' + b.id + '/', b.titulo)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
