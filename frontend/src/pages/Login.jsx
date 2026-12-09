import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { login } from '../api'

export default function Login() {
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [parametros] = useSearchParams()

  async function enviar(e) {
    e.preventDefault()
    // Toma usuario y contraseña del formulario
    const ok = await login(new FormData(e.target))
    if (ok) navigate('/admin')
    else setError('Usuario o contraseña incorrectos')
  }

  return (
    <section className="contenedor login">
      <form className="caja" onSubmit={enviar}>
        <p className="etiqueta">// solo administrador</p>
        <h1>Panel de<br />administración</h1>
        <label>Usuario</label>
        <input name="username" required />
        <label>Contraseña</label>
        <input name="password" type="password" required />
        {parametros.get('expirada') && !error && <p className="error">Tu sesión expiró, vuelve a ingresar.</p>}
        {error && <p className="error">{error}</p>}
        <button className="btn btn-amarillo ancho">Ingresar ▶</button>
      </form>
    </section>
  )
}
