# Modernização da Landing Page — CapMidia Bootcamp

## O que foi feito

### Design Visual
- **Paleta roxa moderna**: base `#0a0015` (quase preto) com gradientes do roxo-500 (`#7c3aed`) ao pink-500 (`#d946ef`)
- **Glassmorphism**: navbar com backdrop-filter blur e bordas translúcidas
- **Cards com brilho sutil**: bordas com opacidade reduzida que acendem no hover
- **Background animado**: orbs flutuantes com blur que se movem lentamente em loop
- **Tipografia**: Sora para títulos (peso 800), Inter para corpo — ambas do Google Fonts
- **Vídeo hero em moldura**: aspecto cinematográfico com glow inferior

### UX e Interações
- **Reveal animations**: elementos aparecem com fade + translate ao scroll, com stagger controlado por `data-delay`
- **Navbar com transição**: fundo transparente → glass scrolled com blur
- **Menu mobile**: hamburger animado com slide-in lateral
- **Slider com autoplay**: 4s por slide, pausa no hover, dots de navegação
- **Contadores animados**: números nas stats contam de 0 até o target ao entrar na viewport
- **Formulário com floating labels**: labels que sobem com foco/preenchimento
- **Loading state no submit**: botão mostra spinner enquanto envia
- **Scroll suave**: navegação interna com offset de header

### Estrutura de Secções
1. **Header** — navbar fixa com logo SVG, nav links, CTA, hamburger mobile
2. **Hero** — side-by-side (texto + vídeo), badge "Presencial em Luanda", orbs animados, trust signal
3. **Stats** — barra de estatísticas com contadores animados (anos, alunos, eventos, foco prático)
4. **Programa** — 3 cards de conteúdo com ícones SVG e hover elevado
5. **Portfólio** — slider de imagens com autoplay, dots e setas
6. **Vantagens** — 4 cards de benefícios com ícones
7. **Educador** — foto + bio com stats do instrutor
8. **Investimento** — 3 pricing cards, o central destacado com badge "Mais Escolhido"
9. **Contacto** — formulário com floating labels, select estilizado, loading state
10. **Footer** — 4 colunas com logo, navegação, legal, redes sociais (ícones SVG)

### Textos em Português (Angolano)
- Todo o copy foi refinado para soar mais direto e profissional
- Secções renomeadas: "O Que Vais Aprender", "Vantagens", "Investimento"
- CTAs mais fortes: "Garantir a Minha Vaga" em vez de "Inscreva-se Já"
- Badges e tags para dar hierarquia visual

### Arquivos Criados/Modificados
- `index.html` — reescrito
- `styles.css` — reescrito com design system
- `script.js` — reescrito com App pattern
- `plan.md` — este documento

### Assets Mantidos
- `./assets/welcome-video.mp4` — vídeo do hero
- `./assets/persona.jpg` — foto do educador
- `./assets/jobs/job1.png` a `job10.png` — imagens do portfólio
- favicons, site.webmanifest, package.json

### Como Correr
```bash
pnpm start
# ou
npx http-server . -p 3001 -o -y
```
