import { grupos } from '../dados/habilidades'

// Faixa decorativa logo abaixo do hero: foco (back-end) primeiro
const itens = grupos.filter((g) => g.foco).flatMap((g) => g.itens)

function Lista({ oculta }) {
  return (
    <ul className="faixa-lista" aria-hidden={oculta || undefined}>
      {itens.map((item) => {
        const Icone = item.icone
        return (
          <li key={item.nome}>
            <Icone aria-hidden="true" />
            {item.nome}
          </li>
        )
      })}
    </ul>
  )
}

function FaixaStack() {
  return (
    <div className="faixa" role="region" aria-label="Stack de back-end">
      <div className="faixa-trilho">
        <Lista />
        {/* cópia para o loop ficar contínuo */}
        <Lista oculta />
      </div>
    </div>
  )
}

export default FaixaStack
