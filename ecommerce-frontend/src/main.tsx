import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProviders } from './providers/app'
import { AuthInitializer } from './features/auth/index.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <AuthInitializer>
        <App />
      </AuthInitializer>
    </AppProviders>
  </StrictMode>,
)
