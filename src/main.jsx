import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Inicio from './pages/Inicio'
import Sobre from './pages/Sobre'
import Tecnologias from './pages/Tecnologias'
import Proyectos from './pages/Proyectos'
import Contacto from './pages/Contacto'
import Footer from './pages/Footer'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Inicio />
    <Sobre />
    <Tecnologias />
    <Proyectos />
    <Contacto />
    <Footer />
  </StrictMode>
)
