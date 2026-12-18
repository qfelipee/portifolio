/* ---------- EDITE AQUI ----------
   foco: true => selo "Foco"; os demais aparecem como "Complementar".
   Os dois primeiros grupos ocupam metade da linha na grade (ver App.css). */
import {
  FaReact, FaJs, FaJava, FaPlug, FaCloud, FaAws, FaDocker,
  FaGitAlt, FaGithub, FaSyncAlt, FaToggleOn, FaCubes, FaPuzzlePiece,
  FaDatabase, FaServer, FaPython, FaNode, FaSitemap,
} from 'react-icons/fa'
import {
  SiSpringboot, SiHibernate, SiSpringsecurity, SiJsonwebtokens, SiTypescript, SiPostgresql, SiMysql, SiGithubactions, SiRedis,
} from 'react-icons/si'

export const grupos = [
  {
    titulo: 'Back-end e servidores',
    foco: true,
    itens: [
      { nome: 'Java', icone: FaJava },
      { nome: 'Spring Boot', icone: SiSpringboot },
      { nome: 'API REST', icone: FaPlug },
      { nome: 'Spring Data JPA', icone: SiHibernate },
      { nome: 'Spring Security', icone: SiSpringsecurity },
      { nome: 'JWT', icone: SiJsonwebtokens },
      { nome: 'WebLogic', icone: FaServer },
      { nome: 'Python', icone: FaPython },
      { nome: 'Node.js', icone: FaNode },
    ],
  },
  {
    titulo: 'Cloud e DevOps',
    foco: true,
    itens: [
      { nome: 'Azure DevOps', icone: FaCloud },
      { nome: 'AWS EC2', icone: FaAws },
      { nome: 'CI/CD (pipeline)', icone: FaSyncAlt },
      { nome: 'GitHub Actions', icone: SiGithubactions },
      { nome: 'Docker', icone: FaDocker },
      { nome: 'Feature Flag', icone: FaToggleOn },
      { nome: 'Git', icone: FaGitAlt },
      { nome: 'GitHub', icone: FaGithub },
    ],
  },
  {
    titulo: 'Arquitetura',
    foco: true,
    itens: [
      { nome: 'Microsserviços', icone: FaCubes },
      { nome: 'Micro front-ends', icone: FaPuzzlePiece },
      { nome: 'POO e SOLID', icone: FaSitemap },
    ],
  },
  {
    titulo: 'Bancos de dados',
    foco: true,
    itens: [
      { nome: 'Oracle', icone: FaDatabase },
      { nome: 'MySQL', icone: SiMysql },
      { nome: 'PostgreSQL', icone: SiPostgresql },
      { nome: 'Redis', icone: SiRedis },
    ],
  },
  {
    titulo: 'Front-end',
    itens: [
      { nome: 'React', icone: FaReact },
      { nome: 'JavaScript', icone: FaJs },
      { nome: 'TypeScript', icone: SiTypescript },
    ],
  },
]
