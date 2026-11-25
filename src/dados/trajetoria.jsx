import IconeMercado from '../components/IconeMercado'
import vivoLogo from '../assets/vivo.png'
import sptechLogo from '../assets/sptech.jpg'
import faculdade2Logo from '../assets/fatec.png'

// usado também no Sobre (contador de meses na Vivo)
export const INICIO_ESTAGIO = '2026-03-13'

/* ---------- EDITE AQUI ----------
   Datas no formato AAAA-MM-DD.
   fim: null => ainda está nisso; conta até hoje automaticamente. */
export const etapas = [
  {
    idade: '16 anos',
    titulo: 'Repositor de mercado',
    texto: 'Meu primeiro emprego, onde comecei a construir minha independência.',
    inicio: '2024-01-22',
    fim: '2024-07-15',
    logos: [{ nome: 'Mercado', icone: <IconeMercado /> }],
  },
  {
    idade: '17 anos',
    titulo: 'Aprovado em 2 faculdades',
    texto: 'Comecei na SPTech e também fui aprovado na Fatec.',
    inicio: '2025-01-23', // início na SPTech
    fim: null,
    sufixo: 'na SPTech',
    faculdades: [
      { nome: 'SPTech', logo: sptechLogo, escolhida: true, status: 'Cursando' },
      { nome: 'Fatec', logo: faculdade2Logo, status: 'Aprovado' },
    ],
  },
  {
    idade: '18 anos',
    titulo: 'Estágio na Vivo',
    texto: 'A porta de entrada para a tecnologia dentro de uma grande empresa.',
    inicio: INICIO_ESTAGIO,
    fim: null,
    logos: [{ nome: 'Vivo', imagem: vivoLogo }],
  },
]
