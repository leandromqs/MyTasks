import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { TituloProvider } from './context/TituloContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TituloProvider>
      <App />
    </TituloProvider>
  </StrictMode>
)
