import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { SentenceProvider } from './context/SentenceContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SentenceProvider>
      <App />
    </SentenceProvider>
  </StrictMode>,
)