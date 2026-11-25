/* ---------- EDITE AQUI ----------
   foco: true => selo "Foco"; os demais aparecem como "Complementar".
   Os dois primeiros grupos ocupam metade da linha na grade (ver App.css). */
import {
  FaReact, FaJs, FaJava, FaPlug, FaCloud, FaAws, FaDocker,
  FaGitAlt, FaSyncAlt, FaToggleOn, FaCubes, FaPuzzlePiece,
  FaDatabase, FaServer, FaPython, FaNode,
} from 'react-icons/fa'
import { SiSpringboot, SiTypescript, SiPostgresql, SiMysql } from 'react-icons/si'

export const grupos = [
  {
    titulo: 'Back-end e servidores',
    foco: true,
    itens: [
      { nome: 'Java', icone: FaJava },
      { nome: 'Spring Boot', icone: SiSpringboot },
      { nome: 'API REST', icone: FaPlug },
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
      { nome: 'Docker', icone: FaDocker },
      { nome: 'Feature Flag', icone: FaToggleOn },
      { nome: 'Git', icone: FaGitAlt },
    ],
  },
  {
    titulo: 'Arquitetura',
    foco: true,
    itens: [
      { nome: 'Microsserviços', icone: FaCubes },
      { nome: 'Micro front-ends', icone: FaPuzzlePiece },
    ],
  },
  {
    titulo: 'Bancos de dados',
    foco: true,
    itens: [
      { nome: 'SQL', icone: SiMysql },
      { nome: 'Oracle SQL', icone: FaDatabase },
      { nome: 'PostgreSQL', icone: SiPostgresql },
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
