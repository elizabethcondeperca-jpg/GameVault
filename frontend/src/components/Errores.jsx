// Muestra los errores de validación
export default function Errores({ errores }) {
  if (!errores) return null

  return (
    <div className="errores">
      {Object.keys(errores).map((campo) => (
        <p key={campo}>⚠ {campo}: {String(errores[campo])}</p>
      ))}
    </div>
  )
}
