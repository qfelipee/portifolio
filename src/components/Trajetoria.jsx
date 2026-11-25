import { useEffect, useState } from 'react'
import TituloSecao from './TituloSecao'
import { etapas } from '../dados/trajetoria'
import { mesesEntre, formatarDuracao } from '../utils/tempo'

/* ---------- peças ---------- */
function Logo({ nome, imagem, icone }) {
  const [falhou, setFalhou] = useState(false)
  return (
    <div className="logo-tile" title={nome}>
      {icone ? (
        icone
      ) : falhou ? (
        <span className="logo-iniciais">{nome.slice(0, 2).toUpperCase()}</span>
      ) : (
        <img src={imagem} alt={`Logo ${nome}`} onError={() => setFalhou(true)} />
      )}
    </div>
  )
}

function Duracao({ inicio, fim, sufixo }) {
  const texto = formatarDuracao(mesesEntre(inicio, fim))
  return (
    <div className="timeline-meta">
      <span className="pill">{sufixo ? `${texto} ${sufixo}` : texto}</span>
      {!fim && <span className="pill pill-ativo">Em andamento</span>}
    </div>
  )
}

/* ---------- componente ---------- */
function Trajetoria() {
  // força recálculo se a aba ficar aberta por muito tempo
  const [, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000 * 60 * 60 * 12)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="trajetoria">
      <TituloSecao
        numero="02"
        rotulo="trajetória"
        titulo="Minha trajetória"
        descricao="Do primeiro emprego aos 16 anos ao estágio em tecnologia."
      />

      <ol className="trilha stagger">
        {etapas.map((e, i) => (
          <li
            key={e.idade}
            className={`trilha-etapa${i === etapas.length - 1 ? ' trilha-etapa--atual' : ''}`}
            style={{ '--i': i }}
          >
            <span className="trilha-no" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="trilha-card spot">
              <span className="timeline-idade">{e.idade}</span>

              <div className="timeline-linha">
                {e.logos?.map((l) => (
                  <Logo key={l.nome} nome={l.nome} imagem={l.imagem} icone={l.icone} />
                ))}
                <div className="timeline-info">
                  <h3>{e.titulo}</h3>
                  <p>{e.texto}</p>
                </div>
              </div>

              {e.faculdades && (
                <div className="faculdades">
                  {e.faculdades.map((f) => (
                    <div key={f.nome} className={`faculdade${f.escolhida ? ' escolhida' : ''}`}>
                      <Logo nome={f.nome} imagem={f.logo} />
                      <div>
                        <strong>{f.nome}</strong>
                        <small>{f.status}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Duracao inicio={e.inicio} fim={e.fim} sufixo={e.sufixo} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Trajetoria
