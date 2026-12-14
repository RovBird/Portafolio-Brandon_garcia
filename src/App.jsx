import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Sobre from './pages/Sobre'
import Proyectos from './pages/Proyectos'
import Tecnologias from './pages/Tecnologias'
import Contacto from './pages/Contacto'

function App() {
  return (
    <BrowserRouter basename="/Portafolio-Brandon_garcia">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/sobre-mi" element={<Sobre />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/tecnologias" element={<Tecnologias />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App