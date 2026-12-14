import Navbar from '../components/Navbar'
import Inicio from './Inicio'       
import Sobre from './Sobre'         
import Tecnologias from './Tecnologias'
import Proyectos from './Proyectos' 
import Contacto from './Contacto'   
import Footer from './Footer'       

function Landing() {
  return (
    <>
      <Navbar />
      <div id="hero"><Inicio /></div>
      <div id="sobre"><Sobre /></div>
      <div id="tecnologias"><Tecnologias /></div>
      <div id="proyectos"><Proyectos /></div>
      <div id="contacto"><Contacto /></div>
      <Footer />
    </>
  )
}

export default Landing