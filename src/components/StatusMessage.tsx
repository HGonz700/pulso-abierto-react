interface StatusMessageProps {
  status: 'initial' | 'loading' | 'success' | 'empty' | 'error'
  errorMessage?: string
  resultCount?: number
  onRetry?: () => void
}

function StatusMessage({
  status,
  errorMessage,
  resultCount = 0,
  onRetry,
}: StatusMessageProps) {
  if (status === 'initial') {
    return null
  }

  let text = ''

  if (status === 'loading') {
    text = 'Cargando cotizaciones...'
  } else if (status === 'error') {
    text = errorMessage || 'Ocurrió un error al cargar los datos.'
  } else if (status === 'empty') {
    text = 'No hay resultados disponibles.'
  } else if (status === 'success' && resultCount === 0) {
    text = 'No se encontraron criptomonedas con los filtros aplicados.'
  } else if (status === 'success') {
    text = `Mostrando ${resultCount} ${resultCount === 1 ? 'resultado' : 'resultados'}.`
  }

  return (
    <div
      className={`status-message status-${status}`}
      role={status === 'error' ? 'alert' : 'status'}
    >
      <p>{text}</p>
      {status === 'error' && onRetry && (
        <button
          type="button"
          className="secondary-button"
          onClick={onRetry}
        >
          Reintentar
        </button>
      )}
    </div>
  )
}

export default StatusMessage