import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FaixaStack from './components/FaixaStack'
import Sobre from './components/Sobre'
import Trajetoria from './components/Trajetoria'
import Habilidades from './components/Habilidades'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import Footer from './components/Footer'
import Reveal from './components/Reveal'

function App() {
  // Brilho que segue o mouse nos cards com a classe .spot
  useEffect(() => {
    const aoMover = (e) => {
      const el = e.target.closest?.('.spot')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', aoMover, { passive: true })
    return () => window.removeEventListener('pointermove', aoMover)
  }, [])

  return (
    <>
      <a className="skip-link" href="#sobre">Pular para o conteúdo</a>
      <Navbar />
      <main>
        <Hero />
        <FaixaStack />
        <Reveal><Sobre /></Reveal>
        <Reveal><Trajetoria /></Reveal>
        <Reveal><Habilidades /></Reveal>
        <Reveal><Projetos /></Reveal>
        <Reveal><Contato /></Reveal>
      </main>
      <Footer />
    </>
  )
}

export default App
