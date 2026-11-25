import { FaArrowRight } from 'react-icons/fa'
import Digitando from './Digitando'
import BotaoCurriculo from './BotaoCurriculo'

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-texto">
        <p className="hero-status">
          <span className="ponto-vivo" aria-hidden="true" />
          Estagiário de desenvolvimento na Vivo
        </p>

        <h1>
          Olá, eu sou o Felipe. Desenvolvo back-end para{' '}
          <span className="hero-destaque">problemas reais</span>.
        </h1>

        <p className="hero-sub">
          Estudante de Sistemas de Informação na SPTech. Foco em toda a stack de
          back-end: Java e Spring Boot, arquitetura, DevOps e bancos de dados.
          Com prática em front-end com React.
        </p>

        <div className="hero-acoes">
          <a className="btn" href="#projetos">
            Ver projetos <FaArrowRight aria-hidden="true" />
          </a>
          <BotaoCurriculo />
        </div>
      </div>

      <figure className="terminal">
        <div className="terminal-barra" aria-hidden="true">
          <span />
          <span />
          <span />
          <p>~/felipe</p>
        </div>
        <div className="terminal-corpo">
          <p aria-hidden="true">
            <span className="prompt">$</span> whoami
          </p>
          <p className="saida">felipe-ferraz · São Paulo, SP</p>

          <p aria-hidden="true">
            <span className="prompt">$</span> cat stack.txt
          </p>
          <p className="saida">
            <span className="token-a">Java</span> · <span className="token-a">Spring Boot</span> ·{' '}
            <span className="token-b">React</span> · <span className="token-c">SQL</span> ·{' '}
            <span className="token-c">AWS</span>
          </p>

          <p aria-hidden="true">
            <span className="prompt">$</span> echo $LEMA
          </p>
          <p className="saida saida-lema">
            <Digitando texto="O sucesso é a soma de pequenos esforços repetidos dia após dia." />
          </p>
        </div>
      </figure>
    </section>
  )
}

export default Hero
