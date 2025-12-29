import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// Baris import index.css sudah dihapus

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)