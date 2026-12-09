import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { getToken, cerrarSesion } from './api'
import Inicio from './pages/Inicio'
import DetalleJuego from './pages/DetalleJuego'
import Ecosistema from './pages/Ecosistema'
import Login from './pages/Login'
import Admin from './pages/Admin'

export default function App() {
  const navigate = useNavigate()
  const logueado = !!getToken()

  function salir() {
    cerrarSesion()
    navigate('/')
  }

  return (
    <>
      <header className="nav">
        <NavLink to="/" className="logo">
          GAME<span>VAULT</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>Videojuegos</NavLink>
          <NavLink to="/ecosistema">Ecosistema</NavLink>
          {logueado && <NavLink to="/admin">Panel admin</NavLink>}
          {logueado && <button className="btn btn-chico" onClick={salir}>Salir</button>}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/juego/:id" element={<DetalleJuego />} />
          <Route path="/ecosistema" element={<Ecosistema />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="pie">
        <span>GAMEVAULT</span> - Elizabeth Conde
        {!logueado && <NavLink to="/login" className="link-admin">Acceso administrador</NavLink>}
      </footer>
    </>
  )
}
