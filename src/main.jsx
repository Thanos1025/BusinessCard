import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BussinessCard } from './BussinessCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BussinessCard />
  </StrictMode>,
)
