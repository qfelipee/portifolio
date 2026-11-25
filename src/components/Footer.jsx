import { FaArrowUp } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-conteudo">
        <a className="navbar-logo" href="#">
          <span className="logo-marca" aria-hidden="true">FF</span>
          Felipe Ferraz
        </a>
        <p>© {new Date().getFullYear()} Felipe de Carvalho Ferraz · Feito com React e Vite</p>
        <a className="rodape-topo" href="#">
          Voltar ao topo <FaArrowUp aria-hidden="true" />
        </a>
      </div>
      <p className="rodape-marca" aria-hidden="true">felipe ferraz</p>
    </footer>
  )
}

export default Footer
