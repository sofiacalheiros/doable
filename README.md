# Doable — _Imagine it, do it_

Protótipo funcional de uma app com IA para quem quer fazer projetos **DIY em casa**
mas não sabe por onde começar. A app guia **um projeto de exemplo de ponta a ponta**
— revestir a parede do duche com cerâmica — desde a ideia até à obra concluída.

A Doable:

1. **Valida a ideia e mostra o design** (dificuldade, tempo, área, padrão e um veredicto
   claro — neste caso _com apoio de especialista_, por causa da impermeabilização).
2. **Planeia a compra** — orçamento com _slider_ e três gamas (Economy / Recommended /
   Premium), lista de materiais com a loja mais barata por item, ferramentas para
   **alugar, comprar ou "já tenho"**, e **entrega ao domicílio** (morada pré-preenchida)
   ou recolha em loja.
3. **Acompanha a execução** — as instruções aparecem primeiro só como **pré-visualização**;
   só quando o utilizador confirma **"recebi o material"** é que o passo a passo fica
   interativo (vídeos + marcar cada passo como concluído).

Durante todo o percurso há um **assistente de IA** fixo no canto inferior direito.

> ⚠️ **É um protótipo para demonstração**, não um produto final. Usa dados _mockados_
> (em `lib/data.ts`) e respostas do assistente simuladas (sem _backend_). A interface
> está **em inglês**, os preços em **euros**, e é **mobile-first** (renderizada dentro de
> uma moldura de telemóvel, com painel de marca ao lado em ecrãs grandes).

---

## Começar

**Requisitos:** Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Abre **http://localhost:3737**.

```bash
npm run build   # build de produção (faz também a verificação de tipos)
npm run start   # servir o build de produção (porta 3737)
npm run lint    # ESLint / Next lint
```

---

## O percurso (fases e passos)

A app é um fluxo de ecrã único (`app/page.tsx`, estado em React `useState`), organizado em
quatro fases — **Inspire · Design · Plan · Build** — ao longo de 10 passos:

| # | Ecrã | Fase | O que acontece |
|---|---|---|---|
| 0 | **Capture** | Inspire | Descrever a ideia ou carregar uma foto; a IA "analisa". |
| 1 | **Overview** | Inspire | Resumo do projeto e veredicto de viabilidade. |
| 2 | **Design** | Design | Design proposto, edição de estilo e troca de materiais. |
| 3 | **Budget** | Plan | _Slider_ de orçamento + gamas Economy / Recommended / Premium. |
| 4 | **Materials** | Plan | Lista de materiais com a loja mais barata por item. |
| 5 | **Delivery** | Plan | Entrega ao domicílio (morada pré-preenchida) ou recolha em loja. |
| 6 | **Build (preview)** | Plan | Pré-visualização: separador **Steps** (só leitura) + **Resources** (ferramentas: alugar / comprar / "já tenho"). |
| 7 | **Consulting** | Build | Apoio de especialista (consultor técnico / de design). |
| 8 | **Done** | Build | Encomenda confirmada + resumo da entrega. |
| 9 | **Execution** | Build | Projeto pendente → confirmar **"recebi o material"** → passo a passo interativo. |

**Regra-chave do protótipo:** antes de confirmar a receção do material, o passo a passo é
**só pré-visualização** (sem vídeos "a sério" nem botão de "concluído"). Só depois de
_"I received the material"_ é que cada passo passa a ter vídeo e a poder ser marcado como
feito, até ao estado **Build complete**.

---

## Estrutura do projeto

```
doable/
├─ app/
│  ├─ layout.tsx          # layout raiz + fontes
│  ├─ page.tsx            # ⭐ toda a app: estado, 10 passos, chatbot, modais de vídeo/apoio
│  └─ globals.css         # Tailwind + utilitários da marca
├─ components/
│  ├─ Screens.tsx         # os ecrãs (Capture, Overview, Design, Budget, Materials,
│  │                      #   Delivery, Build, Consulting, Done, Execution)
│  └─ ui.tsx              # design system (Logo, StatusBar, Button, Chip, PhaseBar,
│                         #   StoreBadge, SmartImg, Thinking)
├─ lib/
│  ├─ data.ts             # ⭐ todos os dados mock (ver "Modelo de dados")
│  └─ utils.ts            # helper cn() (clsx + tailwind-merge)
├─ public/
│  ├─ images/             # logótipos, foto do projeto, materiais/, ferramentas/
│  └─ videos/
│     └─ step2.mp4        # único vídeo real do passo a passo (sem áudio)
├─ next.config.mjs · tailwind.config.ts · postcss.config.mjs · tsconfig.json
```

---

## Modelo de dados

Tudo em [`lib/data.ts`](lib/data.ts) — um único projeto, dados realistas, preços
indicativos em euros:

- **`STORES`** — lojas reais com cor de marca (Leroy Merlin, Brico Depôt, Maxmat,
  Bricomarché, Tecnomat).
- **`PROJECT`** — _Ceramic shower wall_: dificuldade, duração, área (6.4 m²), padrão,
  e **veredicto** (_With expert support_).
- **`TIERS`** — Economy / Recommended / Premium; `tierTotal()` soma a gama escolhida.
- **`MATERIALS`** — 9 materiais, cada um com preço por gama, loja sugerida e foto.
- **`TOOLS`** — 13 ferramentas; as elétricas podem ser **alugadas** (€/dia) **ou compradas**,
  as manuais/consumíveis só compradas, e há sempre a opção **"já tenho"**.
- **`STEPS`** — 8 passos de obra. O passo **1 não tem vídeo**; o passo **2** usa o vídeo
  real (`/videos/step2.mp4`); os passos **3–8** mantêm o botão "Watch video" mas com
  _placeholder_ (sem conteúdo pesado).
- **`CONSULTANTS`** — consultor técnico (recomendado) e de design.
- **`Address`** / **`DEFAULT_ADDRESS`** — morada de entrega pré-preenchida.
- **`NEARBY_STORES`** — lojas próximas para recolha.

---

## O assistente de IA

Botão flutuante fixo no canto inferior direito, presente em toda a app. As respostas
são **simuladas** (mapa de palavras-chave em `app/page.tsx` — orçamento, ferramentas,
impermeabilização, entrega, passos). Não há chamadas a nenhuma API; a arquitetura serve
para demonstrar a experiência, não para ligar a um modelo real.

---

## Vídeo de demonstração

Na pasta acima (`EM MBA/`) há um vídeo da app, **`Doable-demo-iphone.mp4`**: o percurso
completo dos 12 passos, dentro de uma moldura de iPhone e com um cursor/seta que clica
nos botões. Foi gravado com **Playwright** (daí a dependência de desenvolvimento) e
composto com **ffmpeg**; os _scripts_ ficam na _scratchpad_ da sessão, não no repositório.

---

## Design

- Paleta da marca: **azul → índigo → violeta** (`#2E7CF6 → #5B5BF0 → #7C3AED`) sobre
  _ink_ navy (`#0E1A33`); utilitários `.bg-brand-gradient`, `.text-brand-gradient`.
- **Mobile-first**: a app vive dentro de uma moldura de telemóvel; em ecrãs grandes
  aparece um painel de marca ao lado.
- Cantos arredondados, muito espaço, microinterações (`animate-slide-up`) e um estado de
  _loading_ que faz a IA "parecer a pensar".
- Barra de fases no topo (Inspire · Design · Plan · Build) e barra de ações fixa em baixo.

---

## Notas (Windows / OneDrive)

Este projeto está numa pasta sincronizada pelo OneDrive. O OneDrive pode tornar lento o
`node_modules`/`.next` e, por vezes, corromper a pasta `.next` (erro `EINVAL readlink`).
Se o `npm run dev` falhar logo após um `npm run build`:

```bash
rm -rf .next   # ou apaga a pasta .next manualmente
npm run dev
```

Para melhor desempenho, considera excluir `node_modules` e `.next` da sincronização do
OneDrive, ou mover o projeto para fora da pasta sincronizada.

---

## Stack

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 3.4 ·
lucide-react. Sem base de dados e sem _backend_ — todo o estado é local (React `useState`)
e os dados vivem em `lib/data.ts`.
