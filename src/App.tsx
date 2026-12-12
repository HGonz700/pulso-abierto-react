import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CryptoDetailPage from './pages/CryptoDetailPage'
import NotFoundPage from './pages/NotFoundPage'

const CURRENT_YEAR = new Date().getFullYear()

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className="brand" aria-label="Pulso Abierto, inicio">
            <span className="brand-icon" aria-hidden="true">₿</span>
            <span>Pulso Abierto</span>
          </Link>
          <p className="header-label">Cotizaciones del mercado cripto</p>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/criptomonedas/:id" element={<CryptoDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="site-footer">
        <div className="container footer-content">
          <p>© {CURRENT_YEAR} Pulso Abierto.</p>
          <p>Datos proporcionados por CoinGecko.</p>
        </div>
      </footer>
    </BrowserRouter>
  )
}

export default App