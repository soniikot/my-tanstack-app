import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import  AppTastack  from './AppTanstack.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <AppTastack/>
  </StrictMode>,
)
