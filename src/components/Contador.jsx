import { useEffect, useRef, useState } from 'react'

const prefereMenosMovimento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Número que conta de 0 até `valor` quando aparece na tela (uma vez só) */
function Contador({ valor, duracao = 1400 }) {
  const ref = useRef(null)
  const [atual, setAtual] = useState(() => (prefereMenosMovimento() ? valor : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || prefereMenosMovimento()) return

    let raf
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const inicio = performance.now()
        const passo = (agora) => {
          const p = Math.min(1, (agora - inicio) / duracao)
          setAtual(Math.round(valor * (1 - Math.pow(1 - p, 3)))) // desacelera no fim
          if (p < 1) raf = requestAnimationFrame(passo)
        }
        raf = requestAnimationFrame(passo)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [valor, duracao])

  return (
    <>
      <span className="sr-only">{valor}</span>
      <span ref={ref} aria-hidden="true">
        {atual}
      </span>
    </>
  )
}

export default Contador
