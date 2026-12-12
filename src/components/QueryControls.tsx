import { useState, type FormEvent } from 'react'
import type { Currency } from '../types/api'
import { querySchema, type QueryFormData } from '../schemas/querySchema'

interface QueryControlsProps {
  searchTerm: string
  selectedCurrency: Currency
  onlyFavorites: boolean
  onSearchChange: (value: string) => void
  onCurrencyChange: (value: Currency) => void
  onFavoritesChange: (value: boolean) => void
  onSearch: (data: QueryFormData) => void
}

function QueryControls({
  searchTerm,
  selectedCurrency,
  onlyFavorites,
  onSearchChange,
  onCurrencyChange,
  onFavoritesChange,
  onSearch,
}: QueryControlsProps) {
  const [searchError, setSearchError] = useState('')
  const [currencyError, setCurrencyError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = querySchema.safeParse({ searchTerm, selectedCurrency })

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      setSearchError(fieldErrors.searchTerm?.[0] ?? '')
      setCurrencyError(fieldErrors.selectedCurrency?.[0] ?? '')
      return
    }

    setSearchError('')
    setCurrencyError('')
    onSearch(result.data)
  }

  return (
    <section className="query-panel" aria-labelledby="query-title">
      <div>
        <h2 id="query-title">Buscá una cotización</h2>
        <p>Filtrá por nombre o símbolo y elegí la moneda en la que querés consultar.</p>
      </div>

      <form id="price-form" onSubmit={handleSubmit} noValidate>
        <div className="controls-grid">
          <div className="form-group">
            <label htmlFor="searchTerm">Nombre o símbolo</label>
            <input
              id="searchTerm"
              type="text"
              value={searchTerm}
              onChange={(event) => {
                onSearchChange(event.target.value)
                if (searchError) setSearchError('')
              }}
              placeholder="Ej.: Bitcoin o BTC"
              aria-invalid={Boolean(searchError)}
              aria-describedby={searchError ? 'search-error' : undefined}
            />
            {searchError && <p className="field-error" id="search-error">{searchError}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="currency">Moneda</label>
            <select
              id="currency"
              value={selectedCurrency}
              onChange={(event) => {
                onCurrencyChange(event.target.value as Currency)
                setCurrencyError('')
              }}
              aria-invalid={Boolean(currencyError)}
              aria-describedby={currencyError ? 'currency-error' : undefined}
            >
              <option value="usd">Dólar estadounidense (USD)</option>
              <option value="eur">Euro (EUR)</option>
              <option value="ars">Peso argentino (ARS)</option>
            </select>
            {currencyError && <p className="field-error" id="currency-error">{currencyError}</p>}
          </div>
        </div>

        <div className="form-bottom">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(event) => onFavoritesChange(event.target.checked)}
            />
            Mostrar solo favoritas
          </label>
          <button type="submit">Buscar cotizaciones</button>
        </div>
      </form>
    </section>
  )
}

export default QueryControls