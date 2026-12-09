import { useState } from 'react'
import { pedir, MODELOS } from '../api'
import Errores from './Errores'

// Formulario de tienda: crear (POST) o editar (PUT)
export default function FormTienda({ tienda, alTerminar, alCancelar }) {
  const [errores, setErrores] = useState(null)
  const datos = tienda || { nombre: '', modelo_acceso: 'tienda', sitio_web: '' }

  async function guardar(e) {
    e.preventDefault()
    const formulario = new FormData(e.target)

    let r
    if (tienda) r = await pedir('/tiendas/' + tienda.id + '/', 'PUT', formulario)
    else r = await pedir('/tiendas/', 'POST', formulario)

    if (r.ok) alTerminar()
    else setErrores(r.data)
  }

  return (
    <form className="formulario" onSubmit={guardar}>
      <h3>{tienda ? 'Editar: ' + tienda.nombre : 'Nueva tienda / servicio'}</h3>
      <div className="campos">
        <label>Nombre<input name="nombre" defaultValue={datos.nombre} required /></label>
        <label>Modelo de acceso
          <select name="modelo_acceso" defaultValue={datos.modelo_acceso}>
            {Object.keys(MODELOS).map((m) => <option key={m} value={m}>{MODELOS[m]}</option>)}
          </select>
        </label>
        <label className="completo">Sitio web<input name="sitio_web" defaultValue={datos.sitio_web} placeholder="https://…" /></label>
      </div>
      <Errores errores={errores} />
      <div className="acciones">
        <button className="btn btn-amarillo">{tienda ? 'Guardar cambios' : 'Crear'}</button>
        <button type="button" className="btn" onClick={alCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
