import { useEffect, useState } from 'react'
import { FaWhatsapp, FaLinkedin, FaArrowRight, FaRegCopy, FaCheck } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'

const EMAIL = 'fcferraz7@gmail.com'

const contatos = [
  { nome: 'E-mail', detalhe: 'Escreva para mim', url: `mailto:${EMAIL}`, icone: SiGmail },
  { nome: 'LinkedIn', detalhe: 'Perfil profissional', url: 'https://www.linkedin.com/in/felipe-ferraz-4a7a96377/', icone: FaLinkedin },
  { nome: 'WhatsApp', detalhe: 'Mensagem direta', url: 'https://wa.me/5511910838632', icone: FaWhatsapp },
]

function Contato() {
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    if (!copiado) return
    const t = setTimeout(() => setCopiado(false), 2000)
    return () => clearTimeout(t)
  }, [copiado])

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopiado(true)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contato">
      <div className="contato-painel">
        <header className="secao-cabecalho contato-cabecalho">
          <p className="secao-rotulo">
            <span aria-hidden="true">05</span>
            contato
          </p>
          <h2>
            Vamos construir algo <span className="hero-destaque">juntos?</span>
          </h2>
          <p className="secao-descricao">
            Tem uma ideia, uma vaga ou um projeto? Fale comigo por qualquer um
            destes canais.
          </p>
        </header>

        <div className="contato-email">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button
            type="button"
            className={`icone-btn contato-copiar${copiado ? ' copiado' : ''}`}
            onClick={copiarEmail}
            aria-label="Copiar e-mail"
            title="Copiar e-mail"
          >
            {copiado ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
          </button>
          <span className="contato-aviso" aria-live="polite">
            {copiado ? 'Copiado!' : ''}
          </span>
        </div>

        <ul className="contatos stagger">
          {contatos.map((c, i) => {
            const Icone = c.icone
            const externo = c.url.startsWith('http')
            return (
              <li key={c.nome} style={{ '--i': i }}>
                <a
                  className="spot"
                  href={c.url}
                  {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="contato-icone">
                    <Icone aria-hidden="true" />
                  </span>
                  <span className="contato-textos">
                    <strong>{c.nome}</strong>
                    <small>{c.detalhe}</small>
                  </span>
                  <FaArrowRight className="contato-seta" aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Contato
