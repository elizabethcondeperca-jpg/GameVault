// Conexión con la API
export const API = 'http://127.0.0.1:8000/api'

export function getToken() {
  return localStorage.getItem('token')
}

export function cerrarSesion() {
  localStorage.removeItem('token')
}

// Hace las peticiones a la API (si no es GET, manda el token)
export async function pedir(ruta, metodo = 'GET', formulario = null) {
  const opciones = { method: metodo, headers: {}, body: formulario }

  if (metodo !== 'GET') {
    opciones.headers['Authorization'] = 'Bearer ' + getToken()
  }

  const respuesta = await fetch(API + ruta, opciones)

  // Token vencido: cierra sesión y vuelve al login
  if (respuesta.status === 401 && ruta !== '/token/') {
    cerrarSesion()
    window.location.href = '/login?expirada=1'
  }
  if (respuesta.status === 204) return { ok: true, data: null }

  const data = await respuesta.json()
  return { ok: respuesta.ok, data: data }
}

// Login: guarda el token
export async function login(formulario) {
  const r = await pedir('/token/', 'POST', formulario)
  if (r.ok) localStorage.setItem('token', r.data.access)
  return r.ok
}

// Opciones (iguales a models.py)
export const TIPOS = {
  sobremesa: 'Consola de sobremesa',
  pc: 'PC',
  portatil: 'Portátil / Handheld',
  movil: 'Móvil',
  vr: 'Realidad Virtual',
}
export const MODELOS = { tienda: 'Tienda digital', suscripcion: 'Suscripción', nube: 'Cloud Gaming' }
export const GENEROS = {
  accion: 'Acción', aventura: 'Aventura', rpg: 'RPG', shooter: 'Shooter',
  deportes: 'Deportes', estrategia: 'Estrategia', plataformas: 'Plataformas', sandbox: 'Sandbox',
}
export const DISPONIBILIDAD = {
  multiplataforma: 'Multiplataforma',
  exclusivo_consola: 'Exclusivo de consola',
  exclusivo_total: 'Exclusivo total',
}
