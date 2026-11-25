import TituloSecao from './TituloSecao'
import { grupos } from '../dados/habilidades'

function Habilidades() {
  return (
    <section id="habilidades">
      <TituloSecao
        numero="03"
        rotulo="hard skills"
        titulo="Hard Skills"
        descricao="Meu foco é a stack de back-end por inteiro: servidores e APIs, arquitetura, cloud e DevOps e bancos de dados. O front-end entra como complemento."
      />
      <div className="skills-grupos stagger">
        {grupos.map((g, i) => (
          <div
            key={g.titulo}
            className={`skills-card spot${g.foco ? ' skills-card--foco' : ''}`}
            style={{ '--i': i }}
          >
            <div className="skills-card-topo">
              <h3>{g.titulo}</h3>
              <span className={`pill${g.foco ? '' : ' pill-neutra'}`}>
                {g.foco ? 'Foco' : 'Complementar'}
              </span>
            </div>
            <ul className="skills">
              {g.itens.map((item) => {
                const Icone = item.icone
                return (
                  <li key={item.nome}>
                    <Icone aria-hidden="true" /> {item.nome}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Habilidades
