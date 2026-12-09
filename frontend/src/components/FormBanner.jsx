import { useState } from 'react'
import { pedir } from '../api'
import Errores from './Errores'

// Formulario del banner: subir (POST) o editar (PATCH)
export default function FormBanner({ banner, juegos, alTerminar, alCancelar }) {
  const [errores, setErrores] = useState(null)
  const datos = banner || { titulo: '', videojuego: '' }

  async function guardar(e) {
    e.preventDefault()
    const formulario = new FormData(e.target)

    // Si no hay imagen nueva, se mantiene la anterior
    if (formulario.get('imagen').size === 0) formulario.delete('imagen')

    let r
    if (banner) r = await pedir('/banner/' + banner.id + '/', 'PATCH', formulario)
    else r = await pedir('/banner/', 'POST', formulario)

    if (r.ok) alTerminar()
    else setErrores(r.data)
  }

  return (
    <form className="formulario" onSubmit={guardar}>
      <h3>{banner ? 'Editar: ' + banner.titulo : 'Nueva imagen del banner'}</h3>
      <div className="campos">
        <label>Título<input name="titulo" defaultValue={datos.titulo} required /></label>
        <label>Juego al que lleva (opcional)
          <select name="videojuego" defaultValue={datos.videojuego || ''}>
            <option value="">— Ninguno —</option>
            {juegos.map((j) => <option key={j.id} value={j.id}>{j.titulo}</option>)}
          </select>
        </label>
        <label>Imagen (1200×960, máx. 5 MB)
          <input type="file" name="imagen" accept="image/*" required={!banner} />
        </label>
      </div>
      <Errores errores={errores} />
      <div className="acciones">
        <button className="btn btn-amarillo">{banner ? 'Guardar cambios' : 'Subir'}</button>
        <button type="button" className="btn" onClick={alCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
