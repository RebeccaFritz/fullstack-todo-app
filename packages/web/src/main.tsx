import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { colors } from '@todo-app/shared';

let root = document.documentElement;
root.style.setProperty('--background', colors.background);
root.style.setProperty('--surfaceHeader', colors.surfaceHeader);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
