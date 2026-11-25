import { FaExternalLinkAlt } from 'react-icons/fa'
import Carrossel from './Carrossel'

function ProjetoCard({ indice = 0, titulo, contexto, descricao, tecnologias, imagens = [], ampliavel = true, demo, obs }) {
  const temMidia = imagens.length > 0
  const numero = String(indice + 1).padStart(2, '0')

  return (
    <article
      className={`projeto-card spot${temMidia ? '' : ' projeto-card--texto'}`}
      style={{ '--i': indice }}
    >
      {temMidia && <Carrossel imagens={imagens} titulo={titulo} ampliavel={ampliavel} />}

      <div className="projeto-info">
        <div className="projeto-cabecalho">
          <span className="projeto-numero" aria-hidden="true">{numero}</span>
          {contexto && <span className="pill">{contexto}</span>}
        </div>
        <h3>{titulo}</h3>

        <p className="projeto-descricao">{descricao}</p>

        <ul className="chips" aria-label="Tecnologias usadas">
          {tecnologias.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {obs && <p className="projeto-obs">{obs}</p>}

        {demo && (
          <a className="btn btn-outline" href={demo} target="_blank" rel="noreferrer">
            Ver funcionando <FaExternalLinkAlt aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjetoCard
