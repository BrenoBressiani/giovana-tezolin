# Giovana Tezolin — Candidata à CIPA+A (Marília Nutri) | Opção 3

Landing page de campanha mobile-first com estética **Moderna, Dinâmica & Mobile-Story** para a candidatura de **Giovana Tezolin** à **CIPA+A** (Comissão Interna de Prevenção de Acidentes e de Assédio) na **Marília Nutri** (Ji-Paraná/RO — *O Norte Verdadeiro da Pecuária*).

## Conceito & Arquitetura

- **Hero Claro com Forma Orgânica + Navegação Rápida Sticky**: retrato da Giovana ancorado na base do hero com logos Marília Nutri e CIPA equilibradas no topo e barra de atalhos sticky (`Quem sou · Atuação · CIPA+A · Apoiar`) controlada por `IntersectionObserver`.
- **Story Switcher Interativo ("Giovana em 30 segundos")**: 4 stories navegáveis com um toque (`Quem sou`, `Por que CIPA?`, `Meu foco`, `Nossa cultura`), barra de progresso segmentada e controles para polegar (`>= 48px`).
- **Linha do Tempo Visual ("Como vou atuar no mandato")**: 4 etapas escaneáveis em 5 segundos (`Ouvir cada colega`, `Mapear riscos reais`, `Construir soluções viáveis`, `Acompanhar e dar retorno`).
- **Bloco Dual CIPA+A**: destaque lado a lado (empilhado no mobile) entre **Prevenção de Acidentes** e **Prevenção ao Assédio & Ambiente Saudável**.
- **Enquete/Checklist Interativo**: seleção de prioridades do dia a dia (`Escuta ativa`, `Sinalização e prevenção`, `Ergonomia`, `Clima de respeito`) com geração dinâmica de mensagem de apoio, compartilhamento no WhatsApp e cópia com toast.
- **Dock Inferior Mobile**: acesso rápido com uma mão para compartilhar no WhatsApp e copiar o link da campanha.

## Stack

- HTML5 semântico
- Vanilla CSS (`style.css`) com Google Fonts (`Bricolage Grotesque` + `DM Sans`)
- Vanilla JavaScript (`script.js`)
- Publicação estática via GitHub Pages (`.nojekyll`)
