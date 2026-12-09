import { useState } from 'react'
import { pedir, TIPOS } from '../api'
import Errores from './Errores'

// Formulario de plataforma: crear (POST) o editar (PUT)
export default function FormPlataforma({ plataforma, alTerminar, alCancelar }) {
  const [errores, setErrores] = useState(null)
  const datos = plataforma || { nombre: '', tipo: 'sobremesa', fabricante: '' }

  async function guardar(e) {
    e.preventDefault()
    const formulario = new FormData(e.target)

    let r
    if (plataforma) r = await pedir('/plataformas/' + plataforma.id + '/', 'PUT', formulario)
    else r = await pedir('/plataformas/', 'POST', formulario)

    if (r.ok) alTerminar()
    else setErrores(r.data)
  }

  return (
    <form className="formulario" onSubmit={guardar}>
      <h3>{plataforma ? 'Editar: ' + plataforma.nombre : 'Nueva plataforma'}</h3>
      <div className="campos">
        <label>Nombre<input name="nombre" defaultValue={datos.nombre} required /></label>
        <label>Fabricante<input name="fabricante" defaultValue={datos.fabricante} required /></label>
        <label>Tipo
          <select name="tipo" defaultValue={datos.tipo}>
            {Object.keys(TIPOS).map((t) => <option key={t} value={t}>{TIPOS[t]}</option>)}
          </select>
        </label>
      </div>
      <Errores errores={errores} />
      <div className="acciones">
        <button className="btn btn-amarillo">{plataforma ? 'Guardar cambios' : 'Crear'}</button>
        <button type="button" className="btn" onClick={alCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
