import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { fetchCryptos } from '../services/cryptoService'
import { useFavoritesStore } from '../store/favoritesStore'
import type { Crypto } from '../types/crypto'
import type { Currency } from '../types/api'
import { formatCurrency } from '../utils/formatCurrency'

function CryptoDetailPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()

  const currencyParam = searchParams.get('currency')

  const currency: Currency =
    currencyParam === 'eur' || currencyParam === 'ars'
      ? currencyParam
      : 'usd'

  const [crypto, setCrypto] = useState<Crypto | null>(null)
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading',
  )

  const isFavorite = useFavoritesStore((state) =>
    crypto ? state.favoriteIds.includes(crypto.id) : false,
  )

  const toggleFavorite = useFavoritesStore(
    (state) => state.toggleFavorite,
  )

  useEffect(() => {
    const controller = new AbortController()

    async function loadCrypto() {
      setStatus('loading')
      setCrypto(null)

      try {
        const cryptos = await fetchCryptos(
          currency,
          controller.signal,
        )

        const selectedCrypto = cryptos.find(
          (item) => item.id === id,
        )

        if (!selectedCrypto) {
          setStatus('error')
          return
        }

        setCrypto(selectedCrypto)
        setStatus('success')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setStatus('error')
      }
    }

    loadCrypto()

    return () => controller.abort()
  }, [id, currency])

  if (status === 'loading') {
    return (
      <main className="container main-content">
        <p>Cargando cotización...</p>
      </main>
    )
  }

  if (status === 'error' || !crypto) {
    return (
      <main className="container main-content">
        <section className="query-panel">
          <h1>No se pudo cargar la criptomoneda</h1>
          <p>
            No encontramos la cotización solicitada o ocurrió un error
            al consultar el servicio.
          </p>

          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="container main-content">
      <section className="intro">
        <p className="eyebrow">DETALLE DE COTIZACIÓN</p>
        <h1>{crypto.name}</h1>
        <p className="intro-text">
          Información de la criptomoneda seleccionada.
        </p>
      </section>

      <section className="query-panel">
        <h2>{crypto.name}</h2>

        <p>
          <strong>Identificador:</strong> {crypto.id}
        </p>

        <p>
          <strong>Símbolo:</strong> {crypto.symbol.toUpperCase()}
        </p>

        <p>
          <strong>Precio:</strong>{' '}
          {formatCurrency(crypto.price, 'usd')}
        </p>

        <p>
          <strong>Favorita:</strong>{' '}
          {isFavorite ? 'Sí' : 'No'}
        </p>

        <button
          type="button"
          className="secondary-button"
          onClick={() => toggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
        </button>

        <Link to="/" className="secondary-button">
          Volver a cotizaciones
        </Link>
      </section>
    </main>
  )
}

export default CryptoDetailPage