import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RegisterWindow } from './RegisterPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RegisterWindow />
  </StrictMode>,
)
