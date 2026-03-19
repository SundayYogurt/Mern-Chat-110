import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './routes/App.jsx'
import { Toaster } from 'react-hot-toast'

// hydrate theme before React renders to avoid flash
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      <Toaster position="top-right" />
      <App />
    </>
  </StrictMode>,
)
