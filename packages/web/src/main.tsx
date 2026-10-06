import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { setColors } from './applyTheme.ts'
import './index.css'
import App from './App.tsx'

setColors();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
