import { FaServer, FaCubes, FaCloud, FaDatabase } from 'react-icons/fa'
import foto from '../assets/foto.jpg'
import TituloSecao from './TituloSecao'
import Contador from './Contador'
import { projetos } from '../dados/projetos'
import { INICIO_ESTAGIO } from '../dados/trajetoria'
import { mesesEntre } from '../utils/tempo'

const fatos = [
  { rotulo: 'Base', valor: 'Zona Leste, São Paulo' },
  { rotulo: 'Formação', valor: 'Sistemas de Informação · SPTech' },
  { rotulo: 'Atualmente', valor: 'Estagiário na Vivo' },
  { rotulo: 'Cursos', valor: '15 certificações (Alura, Hashtag e SCRUMstudy)' },
]

const focos = [
  { nome: 'APIs e servidores', icone: FaServer },
  { nome: 'Arquitetura', icone: FaCubes },
  { nome: 'Cloud e DevOps', icone: FaCloud },
  { nome: 'Bancos de dados', icone: FaDatabase },
]

function Sobre() {
  const numeros = [
    { valor: mesesEntre(INICIO_ESTAGIO), rotulo: 'meses de estágio na Vivo' },
    { valor: projetos.length, rotulo: 'projetos no portfólio' },
    {
      valor: projetos.filter((p) => p.contexto === 'Cliente real').length,
      rotulo: 'sistemas para clientes reais',
    },
  ]

  return (
    <section id="sobre">
      <TituloSecao numero="01" rotulo="sobre" titulo="Sobre mim" />

      <div className="bento stagger">
        <figure className="tile tile-foto" style={{ '--i': 0 }}>
          <img src={foto} alt="Retrato de Felipe" width="320" height="400" />
          <figcaption>
            <span className="ponto-vivo" aria-hidden="true" />
            São Paulo, SP
          </figcaption>
        </figure>

        <div className="tile tile-bio spot" style={{ '--i': 1 }}>
          <p>
            Sou o Felipe, estudante de Sistemas de Informação na SPTech e
            estagiário na Vivo, onde desenvolvo soluções back-end com Java e
            Spring Boot e também front-end com React e TypeScript. Gosto de
            entender o problema de verdade antes de escrever a primeira linha de
            código, e de levar a solução até o ar.
          </p>
          <p>
            Cresci na Zona Leste de São Paulo e comecei a trabalhar aos 16. Desde
            cedo aprendi que o que mais me faz evoluir é a prática: por isso
            vários dos projetos aqui nasceram de uma necessidade real, de
            clientes e de pessoas próximas, e não de um exercício.
          </p>
          <p>
            Hoje busco crescer como desenvolvedor back-end, construindo sistemas
            bem estruturados e seguros, ao lado de quem tem mais experiência.
          </p>
        </div>

        {numeros.map((n, i) => (
          <div key={n.rotulo} className="tile tile-numero spot" style={{ '--i': i + 2 }}>
            <strong>
              <Contador valor={n.valor} />
            </strong>
            <span>{n.rotulo}</span>
          </div>
        ))}

        <div className="tile tile-foco spot" style={{ '--i': 5 }}>
          <p className="tile-rotulo">Foco</p>
          <ul>
            {focos.map((f) => {
              const Icone = f.icone
              return (
                <li key={f.nome}>
                  <Icone aria-hidden="true" />
                  {f.nome}
                </li>
              )
            })}
          </ul>
        </div>

        <dl className="tile tile-fatos spot" style={{ '--i': 6 }}>
          {fatos.map((f) => (
            <div key={f.rotulo}>
              <dt>{f.rotulo}</dt>
              <dd>{f.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Sobre
