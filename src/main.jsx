import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { TiendaProvider } from './store'
import 'leaflet/dist/leaflet.css'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <TiendaProvider>
        <App />
      </TiendaProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

// Al abrir la página se despierta el backend y, a través de él, la API de facturación
// (servicios gratuitos que se duermen). No envía datos; si falla, no pasa nada.
fetch(`${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '')}/despertar`, { keepalive: true }).catch(() => {})
