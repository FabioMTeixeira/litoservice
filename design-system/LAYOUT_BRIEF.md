# Layout Brief · Litoservice Ar Condicionado e Elétrica

> **Contrato da Esteira:** Este documento foi gerado na **Etapa 01 (`layout-variations`)** e é **soberano** sobre defaults genéricos.
> Na **Etapa 02 (`ui-ux-pro-max`)**, leia este arquivo antes de rodar `search.py` e garanta que `MASTER.md` preserve exatamente a paleta, tema, caligrafia (`Petricor`), tipografia, geometria, arquitetura do Hero, componentes `Fancy`, shaders `Paper`, cadência `Lenis`, blocos do miolo e layout de comentários definidos abaixo.

---

## 1. Diagnóstico, Posicionamento & Anti-Repetição

- **Empresa:** Litoservice Ar condicionado e Elétrica
- **Cidade / Região:** São Sebastião - SP e Litoral Norte (Ilhabela, Caraguatatuba e Ubatuba · operação por área de atendimento)
- **Posicionamento escolhido:** **Arquitetura Costeira Mineral · Linho & Terracota com Precisão 24h** (`pal-terracotta-warm` + `geo-soft` + `type-serif-kinetic`)
- **Por que esta direção combina com o cliente:** Com **5,0 ★ (12 avaliações 5 estrelas)**, **mais de 10 anos de trajetória** relatados por clientes fiéis e atendimento **24 horas** no Litoral Norte de SP (São Sebastião, Ilhabela, Caraguatatuba e Ubatuba), a Litoservice (conduzida por Ataíde) se destaca pela consultoria na escolha do equipamento certo, credenciamento multimarcas (LG, Midea e demais fabricantes), serviços elétricos integrados e capricho reconhecido nas avaliações (*preço justo*, *rapidez*, *educação*). O tema claro em **linho quente (`#F5F2EB`) + carvão (`#1C1917`) + terracota solar (`#B4532A`)** dialoga diretamente com a arquitetura residencial e comercial do litoral norte paulista, fugindo dos clichês azul/gelo de climatização.
- **Anti-repetição (workspace — 3 projetos irmãos do mesmo nicho):**
  - **`pme-ar-condicionado`:** `hero-split` (6+6 cols), paleta azul/laranja clara (`#1E40AF` / `#EA580C` / `#EFF6FF`), `Inter` + `Playfair Display`, `DotPattern`, `ShimmerButton`, `Marquee` horizontal.
  - **`gr3-climatizacao`:** `hero-editorial-panoramic` + `header-topbar`, paleta `pal-paper-sage` (`#FAF8F3` + `#143D34` + `#B45309`), `Outfit` + `DM Sans` + `PetricorCaligrafia` no H1, `geo-sharp` (`0.375rem`), `lenis-editorial-silk`, `PaperTexture` + `FlutedGlass`, `vertical-cut-reveal` + `stacking-cards`, `comparativo-padrao` + `simulador-whatsapp`, `reviews-featured-grid`.
  - **`lo-ar-condicionado`:** `hero-dark-contrast` + `header-floating-pill`, paleta escura obsidiana/ciano (`#080D16` + `#22D3EE` + `#F59E0B`), `Syne` + `DM Sans` + `PetricorCaligrafia` só no selo, `geo-pill` (`0.75rem`), `lenis-snappy-precision`, `GodRays` + `ImageDithering`, `text-rotate` + `media-between-text`, `tabs-servicos` + `faq-cobertura`, `reviews-editorial-slider`.
  - **Diferenciação 100% exclusiva da `litoservice-climatizacao`:**
    - **Hero & Header:** `hero-bento` (Bento Grid assimétrico no topo) + `header-minimal` (sem topbar e sem pílula flutuante).
    - **Paleta:** `pal-terracotta-warm` — Linho quente `#F5F2EB`, Marfim `#FFFDF9`, Carvão `#1C1917` e Terracota Solar `#B4532A` (nunca usada em nenhum irmão).
    - **Tipografia & Caligrafia:** `Instrument Serif` (títulos com itálico orgânico) + `Plus Jakarta Sans` (corpo) + `Petricor` (letra de forma em eyebrows, marcadores e legendas) + `PetricorCaligrafia` exclusivamente na assinatura pessoal de compromisso do Ataíde.
    - **Geometria & Cadência:** `geo-soft` (`--radius: 1rem` / `rounded-2xl`, sombras leves, bordas suaves) + `lenis-cinematic-heavy` (`lerp: 0.055`, `wheelMultiplier: 0.85`).
    - **Shaders & Cinética:** `GrainGradient` no Hero + `Water` (`img-water-lens`) no destaque costeiro do Litoral Norte + `text-highlighter` (`fancy`) no manifesto/headline + `parallax-floating` (`fancy`) na vitrine de especialidades/ambientes + `timeline-processo` com `elastic-line` + `faq-cobertura` por cidades do Litoral Norte (sem `stacking-cards`, sem `media-between-text`, sem `tabs-servicos`, sem `ShimmerButton`).
    - **Comentários & Fechamento:** `reviews-masonry` (grade assimétrica em colunas com as 5 avaliações reais e etiquetas de serviço) + `cta-dark-band` (faixa final escura contrastante com agendamento direto `SimplesAgenda`, telefone `(12) 98810-1488` e link Google Maps).

---

## 2. Alavanca 1 · Hero, Header & Cadência `Lenis`

- **Formato do Hero:** `hero-bento`
- **Header:** `header-minimal` (logotipo editorial `Litoservice` à esquerda, 3 links âncora suaves e 1 botão de CTA direto `Agendar visita`)
- **Cadência de Scroll (`darkroomengineering/lenis`):** `lenis-cinematic-heavy`
  - **Parâmetros `ReactLenis`:** `lerp: 0.055, wheelMultiplier: 0.85, smoothWheel: true` (desativado automaticamente quando `prefers-reduced-motion: reduce`)
- **Composição acima da dobra:**
  - Fundo com shader `GrainGradient` em tons de linho/areia/terracota suave (`speed` moderado e scrim leve garantindo contraste ≥ 7:1).
  - **Coluna esquerda (5–6 cols):** Eyebrow em `Petricor` (`São Sebastião · Litoral Norte SP · 24h`), título editorial em `Instrument Serif` com destaque em itálico marcado pelo `text-highlighter`, subtítulo conciso sobre climatização multimarcas e elétrica com mais de 10 anos de experiência, dois CTAs (`Agendar pelo SimplesAgenda` em destaque Terracota `#B4532A` e `Ligar (12) 98810-1488`).
  - **Coluna direita (6–7 cols — Bento Assimétrico):**
    1. Card principal fotográfico (`aspect-[4/3]`) com instalação split inverter em residência litorânea limpa.
    2. Card compacto de nota real: `5,0 ★` · `12 avaliações 5 estrelas no Google`.
    3. Card compacto de disponibilidade e trajetória: `Atendimento 24h` · `+10 anos no Litoral Norte`.

---

## 3. Alavanca 2 · Caligrafia (`Petricor`), Tipografia, Tema & Geometria

- **Combo Tipográfico & Caligráfico:** `type-serif-kinetic` (`Instrument Serif` + `Figtree` + `Petricor`)
  - **Heading Font:** `Instrument Serif` (`400`, normal e italic)
  - **Body Font:** `Figtree` (`400`, `500`, `600`, `700`)
  - **Papel da Família `Petricor` (`marioluciofjr/petricor`):**
    - `Petricor` (`wght 300–600`) em eyebrows das seções, numeração `01–04` do processo e legendas editoriais sobre/abaixo das fotos.
    - `PetricorCaligrafia` (`wght 400–600`, `font-feature-settings: "calt" 1, "kern" 1`) **exclusivamente** na assinatura do técnico Ataíde no selo de garantia e compromisso (*"Atendimento pessoal · Ataíde"*).
- **Geometria:** `geo-soft`
  - **`--radius`:** `1rem` (`rounded-2xl`)
  - **Bordas e Sombras:** Cantos acolhedores `rounded-2xl`, sombras suaves (`shadow-sm`), bordas discretas `1px solid #D6CFC2/70`.
- **Tema & Paleta (`pal-terracotta-warm`):**
  - **Tema base:** Claro Linho & Terracota Solar
  - **Primary:** `#1C1917` (Carvão Quente — On Primary: `#FFFDF9`)
  - **Background:** `#F5F2EB` (Linho / Areia Clara)
  - **Surface / Card:** `#FFFDF9` (Marfim Puro; Muted/Secondary: `#EAE4D7`)
  - **Foreground / Text:** `#1C1917`
  - **Accent / CTA:** `#A34722` (Terracota Solar — On Accent: `#FFFDF9`, contraste WCAG AA+ ≥ 5.3:1)
  - **Border / Muted Foreground:** `#D6CFC2` / `#57534E`

---

## 4. Alavanca 3 · Motor Cinético (`Fancy`) & Miolo da Página

- **Tipografia Cinética (`danielpetho/fancy` — máx. 1):** `text-highlighter` destacando a promessa central de precisão e escolha certa do aparelho.
- **Bloco Estrutural Assinatura (`danielpetho/fancy` — máx. 1):** `parallax-floating` na vitrine viva de especialidades (Instalação Split Inverter, Elétrica & Tomadas Dedicadas, Manutenção & Recarga Técnica, Consultoria de Escolha do Aparelho).
- **Divisor Interativo (`danielpetho/fancy`):** `elastic-line` separando sutilmente o manifesto costeiro da linha do tempo `01 → 04`.
- **Complemento `magic-ui` na Etapa 04:** Nenhum (preserva a estética editorial limpa e evita colisão com `pme-ar-condicionado`).
- **Componentes de miolo selecionados:**
  - `parallax-floating` (Vitrine espacial de serviços reais e marcas credenciadas)
  - `timeline-processo` com `elastic-line` (`01 Orientação na Escolha → 02 Preparação Elétrica → 03 Instalação Multimarcas → 04 Manutenção 24h`)
  - `faq-cobertura` (Dúvidas frequentes + cobertura nas 4 cidades do mapa: São Sebastião, Ilhabela, Caraguatatuba e Ubatuba)
- **Ordem exata das seções:**
  1. `Header` (`header-minimal`)
  2. `Hero` (`hero-bento` com `GrainGradient` + `text-highlighter` + Bento 3 peças)
  3. `Especialidades & Vitrine` (`parallax-floating` com serviços reais de ar-condicionado e elétrica + marcas credenciadas)
  4. `Proteção Costeira & Método` (`img-water-lens` com shader `Water` + assinatura `PetricorCaligrafia` do Ataíde + `elastic-line` + `timeline-processo` `01 → 04`)
  5. `Avaliações Reais` (`reviews-masonry` com as 5 avaliações verificadas do Google Maps e etiquetas de serviço)
  6. `Cobertura Litoral Norte & Dúvidas` (`faq-cobertura` detalhando São Sebastião, Ilhabela, Caraguatatuba e Ubatuba + atendimento 24h)
  7. `CTA Final` (`cta-dark-band` com agendamento direto `SimplesAgenda`, telefone `(12) 98810-1488` e link Google Maps)
  8. `Footer`

---

## 5. Alavanca 4 · Fundos, Estilo das Imagens (`Paper Shaders`) & Comentários

- **Shader de Fundo (`@paper-design/shaders-react` — máx. 1):** `GrainGradient`
  - **Onde aplicar & cores:** Fundo do Hero com paleta `#F5F2EB`, `#EAE4D7`, `#E3CFC3` e toque sutil de `#B4532A` em baixa opacidade, garantindo contraste ≥ 7:1 no texto `#1C1917` e `speed={0}` quando `prefers-reduced-motion: reduce`.
- **Estilo das Imagens (`@paper-design/shaders-react` + Enquadramento):** `img-water-lens` (`Water`) + fotos nítidas `next/image`
  - **Aplicação:** Shader `Water` (`aspect-[16/10]`) na imagem editorial do Litoral Norte na seção de proteção contra maresia e climatização costeira; imagens do Hero Bento e da vitrine `parallax-floating` renderizadas com `next/image` nítido (`rounded-2xl`) para máxima clareza técnica.
  - **Assunto das fotos:** Sala residencial litorânea com split instalado com acabamento limpo; unidade condensadora em área externa com manômetro/isolamento térmico; quadro e tomadas elétricas organizadas para climatização.
  - **Proporções principais:** `aspect-[4/3]` no Bento do Hero, `aspect-[16/10]` no destaque `Water`, `aspect-[4/5]` e `aspect-square` nos cards flutuantes.
  - **Origem das imagens:** Assets locais otimizados gerados em `public/images/` refletindo fielmente os serviços reais descritos no perfil da Litoservice.
- **Layout dos Comentários:** `reviews-masonry` (colunas assimétricas com 5 avaliações reais do Google Maps: Thiago Drusiani, Victor Hugo Santos Souza, GUIDO PAVAN FILHO, Weslley Nunes e Danielle Oliveira, incluindo tags de serviço real e link para conferir no Google Maps).

---

## 6. Instrução para a Etapa 02 (`ui-ux-pro-max`)

```bash
python .agents/skills/ui-ux-pro-max/scripts/search.py "home services coastal editorial warm terracotta minimal" --design-system --persist -p "Litoservice Ar condicionado e Elétrica" --output-dir "litoservice-climatizacao"
```

- Após gerar o `MASTER.md`, valide e **sobrescreva** no `MASTER.md` as seções de **Color Palette**, **Typography** (mantendo `Instrument Serif` + `Plus Jakarta Sans` + `Petricor` + `PetricorCaligrafia`) e **Section Order** caso o script retorne cores/fontes genéricas divergentes deste `LAYOUT_BRIEF.md`.
