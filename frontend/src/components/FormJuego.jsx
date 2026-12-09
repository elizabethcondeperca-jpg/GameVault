import { useState } from 'react'
import { pedir, GENEROS, DISPONIBILIDAD } from '../api'
import Errores from './Errores'

// Datos para un juego nuevo
const NUEVO = {
  titulo: '', descripcion: '', desarrolladora: '', genero: 'accion', anio_lanzamiento: 2025,
  precio: 0, disponibilidad: 'multiplataforma', plataformas: [], tiendas: [],
}

// Formulario de videojuego: crear (POST) o editar (PUT)
export default function FormJuego({ juego, plataformas, tiendas, alTerminar, alCancelar }) {
  const [errores, setErrores] = useState(null)
  const datos = juego || NUEVO

  async function guardar(e) {
    e.preventDefault()
    // Toma todos los campos del formulario
    const formulario = new FormData(e.target)

    // Si no hay imagen nueva, se mantiene la anterior
    if (formulario.get('imagen').size === 0) formulario.delete('imagen')

    let r
    if (juego) r = await pedir('/videojuegos/' + juego.id + '/', 'PUT', formulario)
    else r = await pedir('/videojuegos/', 'POST', formulario)

    if (r.ok) alTerminar()
    else setErrores(r.data)
  }

  return (
    <form className="formulario" onSubmit={guardar}>
      <h3>{juego ? 'Editar: ' + juego.titulo : 'Nuevo videojuego'}</h3>

      <div className="campos">
        <label>Título<input name="titulo" defaultValue={datos.titulo} required /></label>
        <label>Desarrolladora<input name="desarrolladora" defaultValue={datos.desarrolladora} required /></label>
        <label>Género
          <select name="genero" defaultValue={datos.genero}>
            {Object.keys(GENEROS).map((g) => <option key={g} value={g}>{GENEROS[g]}</option>)}
          </select>
        </label>
        <label>Disponibilidad
          <select name="disponibilidad" defaultValue={datos.disponibilidad}>
            {Object.keys(DISPONIBILIDAD).map((d) => <option key={d} value={d}>{DISPONIBILIDAD[d]}</option>)}
          </select>
        </label>
        <label>Año<input type="number" name="anio_lanzamiento" defaultValue={datos.anio_lanzamiento} required /></label>
        <label>Precio referencial (USD)<input type="number" step="0.01" name="precio" defaultValue={datos.precio} required /></label>
        <label className="completo">Descripción<textarea name="descripcion" rows="3" defaultValue={datos.descripcion} required /></label>
        <label className="completo">Portada
          <input type="file" name="imagen" accept="image/*" />
        </label>
      </div>

      {/* Select múltiple */}
      <div className="campos">
        <label>Plataformas
          <select name="plataformas" multiple size="8" defaultValue={datos.plataformas.map(String)}>
            {plataformas.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
        </label>
        <label>Tiendas y servicios
          <select name="tiendas" multiple size="8" defaultValue={datos.tiendas.map(String)}>
            {tiendas.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
          </select>
        </label>
      </div>
      <p className="mini ayuda">Mantén Ctrl y haz clic para elegir varias opciones.</p>

      <Errores errores={errores} />

      <div className="acciones">
        <button className="btn btn-amarillo">{juego ? 'Guardar cambios' : 'Crear'}</button>
        <button type="button" className="btn" onClick={alCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
