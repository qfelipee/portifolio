# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Portfólio pessoal de Felipe Ferraz: SPA de página única em React 19 + Vite 8, JavaScript puro (sem TypeScript), sem roteador e sem framework de CSS. Deploy na Vercel (`https://felipeferrazdev-portifolio.vercel.app/`). Todo o conteúdo, os nomes de componentes, as variáveis e os comentários estão em **português**; mantenha esse padrão.

## Comandos

```bash
npm run dev      # servidor de desenvolvimento (Vite, com HMR)
npm run build    # build de produção em dist/
npm run preview  # serve o build localmente
npm run lint     # ESLint (flat config: js recommended + react-hooks + react-refresh)
```

Não há testes automatizados configurados.

## Arquitetura

- `src/App.jsx` monta a página em ordem fixa: `Navbar`, `Hero`, `FaixaStack` (faixa de tecnologias em rolagem infinita) e as seções (`Sobre`, `Trajetoria`, `Habilidades`, `Projetos`, `Contato`), cada uma envolvida em `<Reveal>`, e o `Footer`. O `App.jsx` também tem o listener de `pointermove` que alimenta o brilho `.spot` (veja abaixo).
- **Âncoras de navegação:** cada seção tem um `id` (`sobre`, `trajetoria`, `habilidades`, `projetos`, `contato`) que precisa bater com o array `links` em `Navbar.jsx`. A Navbar destaca a seção ativa observando esses ids. Ao adicionar ou renomear uma seção, atualize os dois lugares (e o skip-link em `App.jsx`, que aponta para `#sobre`).
- **Conteúdo em `src/dados/`:** não existe CMS. Os projetos ficam em `dados/projetos.js`, a linha do tempo em `dados/trajetoria.jsx` (datas `AAAA-MM-DD`, `fim: null` = em andamento, com a duração calculada até hoje; `INICIO_ESTAGIO` também alimenta o contador do Sobre) e as skills em `dados/habilidades.js` (também usadas pela `FaixaStack`). Editar o conteúdo normalmente significa editar esses arrays. Os números do Sobre (meses na Vivo, total de projetos, projetos com `contexto: 'Cliente real'`) são calculados a partir deles. `utils/tempo.js` tem `mesesEntre`/`formatarDuracao`. Arquivos em `dados/` não podem exportar componentes (regra `react-refresh/only-export-components`); componentes usados nos dados, como `IconeMercado`, ficam em `components/`.
- **Hard Skills:** grade "bento" de 6 colunas. Os dois primeiros grupos do array ocupam metade da linha e os demais um terço (regra `:nth-child` no CSS). `foco: true` destaca o grupo com o selo "Foco" (hoje todos os grupos de back-end); os demais recebem "Complementar".
- **Sobre:** grade "bento" de 4 colunas (foto, bio, 3 números com `Contador`, foco, fatos). A posição de cada bloco é definida por classe (`.tile-foto`, `.tile-bio`...) no CSS.
- **Trajetória:** trilha horizontal com nós numerados, que vira vertical abaixo de 760px. A última etapa recebe `--atual`.
- **Projetos:** cada item é renderizado por `ProjetoCard` (numerado e com o lado da imagem alternado), que usa `Carrossel` (moldura de navegador, scroll-snap e um lightbox com `<dialog>` nativo). Campos opcionais: `demo` (link "Ver funcionando"), `obs` e `ampliavel: false`, que desativa o lightbox (usado em sistemas internos para não expor telas). Em telas largas (min-width 961px) e altas (min-height 760px), os cards ficam `sticky` e se empilham ao rolar; por isso não envolva cada card em um wrapper.
- **Animações:** `Reveal` adiciona `.reveal-visivel` quando a seção entra na tela. Os filhos diretos de um `.stagger` entram em cascata conforme a variável `--i` (passe `style={{ '--i': i }}`), e o cabeçalho das seções também anima. A classe `.spot` cria um brilho que segue o mouse (`--mx`/`--my`, com `@property --spot-cor`); não aninhe `.spot` dentro de `.spot`. Elementos `.spot` usam `background-color`, e não o atalho `background`, para não apagar o gradiente do brilho. Com `prefers-reduced-motion`, as animações e os atrasos são zerados em `index.css`.
- **Imagens:** os prints ficam em `src/assets/` e são importados em formato `.webp` (há cópias `.jpg`/`.png` originais). Ao adicionar um print novo, gere a versão `.webp` e importe essa.
- **Cabeçalho das seções:** toda seção usa `<TituloSecao numero rotulo titulo descricao />` (rótulo em fonte mono "01 — sobre", título e descrição). Ao criar uma seção nova, siga a numeração.
- **Tipografia:** Bricolage Grotesque (`--font-display`, títulos), Inter (`--font`, texto) e JetBrains Mono (`--font-mono`, rótulos, chips e terminal), carregadas no `index.html`.
- **Tema claro/escuro:** as cores são variáveis CSS em `src/index.css` (`:root` = escuro, `:root[data-theme='light']` = claro). O acento é verde-limão: `--accent` é para texto e linhas (no claro é um verde escuro, por contraste), e `--accent-bg`/`--on-accent` são para fundos preenchidos como botões. O terminal do hero é sempre escuro nos dois temas e usa cores fixas. O tema fica em `localStorage('tema')` e é aplicado em `<html data-theme>` por um script inline no `index.html`, antes da primeira pintura (evita o flash), e depois sincronizado pelo estado em `Navbar.jsx`. Use sempre as variáveis (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--subtle`, `--accent`, `--accent-soft`, `--accent-borda`...) em vez de cores fixas.
- **Estilos:** `src/index.css` tem os tokens e o reset. `src/App.css` concentra todo o resto, com classes em português (estilo BEM leve, ex.: `projeto-card--texto`, `carrossel-slide--fixo`).
- **Arquivos públicos:** `public/curriculo-felipe-ferraz.pdf` é baixado pelo `BotaoCurriculo`. Para trocar o currículo, substitua o arquivo mantendo o nome. `public/og-image.png` e as meta tags de SEO/Open Graph ficam no `index.html`.
- **Acessibilidade:** o código já trata `prefers-reduced-motion`, `aria-*`, navegação por teclado (setas no carrossel, Esc no menu e no lightbox) e skip-link. Mantenha isso em componentes novos.
