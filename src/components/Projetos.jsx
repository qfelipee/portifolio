import ProjetoCard from './ProjetoCard'
import TituloSecao from './TituloSecao'
import { projetos } from '../dados/projetos'

function Projetos() {
  return (
    <section id="projetos">
      <TituloSecao
        numero="04"
        rotulo="projetos"
        titulo="Projetos"
        descricao="Do problema real ao deploy: sistemas para clientes, projetos acadêmicos e pessoais."
      />
      <div className="projetos-lista">
        {projetos.map((p, i) => (
          <ProjetoCard key={p.titulo} indice={i} {...p} />
        ))}
      </div>
    </section>
  )
}

export default Projetos
