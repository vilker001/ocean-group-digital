# ESTRUTURA COMPLETA DO PROJECTO OCEAN GROUP

## Índice
1. [Visão Geral do Projecto](#1-visão-geral-do-projecto)
2. [Estrutura de Ficheiros](#2-estrutura-de-ficheiros)
3. [Sistema de Rotas (React Router)](#3-sistema-de-rotas-react-router)
4. [Ordem de Leitura (Top-to-Bottom)](#4-ordem-de-leitura-top-to-bottom)
5. [Secção "Nossas Soluções" em Detalhe](#5-secção-nossas-soluções-em-detalhe)
6. [Fluxo de Dados](#6-fluxo-de-dados)
7. [Design System (CSS)](#7-design-system-css)

---

## 1. VISÃO GERAL DO PROJECTO

**Tecnologias:** React + TypeScript + Vite + Tailwind CSS (via CDN)
**Gestor de pacotes:** npm
**Ficheiro de entrada:** `index.html` → `index.tsx` → `App.tsx` → `Home.tsx`

O projecto é um website institucional para a **Ocean Group**, uma agência de marketing digital e tecnologia. O site tem uma única página (Home) com várias secções, mais duas páginas internas (Equipa e Detalhe de Serviço).

---

## 2. ESTRUTURA DE FICHEIROS

```
📁 OCEAN GROUP/
│
├── 📄 index.html            ← HTML principal (carrega Tailwind via CDN, monta React)
├── 📄 index.tsx              ← Ponto de entrada React (renderiza <App />)
├── 📄 App.tsx                ← Configuração das ROTAS (Router)
├── 📄 Home.tsx               ← Página principal (Home) com todas as secções
├── 📄 index.css              ← Design System completo (cores, animações, responsividade)
├── 📄 types.ts               ← Tipos TypeScript (ServiceData, PricingPlan, etc.)
├── 📄 metadata.json          ← Metadados da aplicação
├── 📄 package.json           ← Dependências do projecto
├── 📄 vite.config.ts         ← Configuração do Vite
├── 📄 tsconfig.json          ← Configuração do TypeScript
│
├── 📁 components/            ← Componentes React (cada secção é um componente)
│   ├── 📄 Navbar.tsx         ← Barra de navegação (topo fixo)
│   ├── 📄 Hero.tsx           ← Secção Hero (primeira tela)
│   ├── 📄 ServicesCarousel.tsx ← "Nossas Soluções" (carrossel de serviços)
│   ├── 📄 ServicesGrid.tsx   ← (NÃO USADO na Home actual - versão alternativa)
│   ├── 📄 ServicesScroll.tsx ← (NÃO USADO na Home actual - versão alternativa)
│   ├── 📄 ClientsTicker.tsx  ← Ticker de clientes (faixa rolante)
│   ├── 📄 MarketingBenefits.tsx ← Benefícios de Marketing Digital
│   ├── 📄 CreativeProcess.tsx ← Processo Criativo (6 etapas)
│   ├── 📄 Ecosystem.tsx      ← Ecossistema Ocean (diagrama orbital)
│   ├── 📄 AboutLocation.tsx  ← Localização (Mapa + Endereço)
│   ├── 📄 Pricing.tsx        ← Tabela de Preços
│   ├── 📄 Contact.tsx        ← Formulário de Contacto (quiz)
│   ├── 📄 ProjectSimulator.tsx ← Modal "Simulador de Projecto"
│   ├── 📄 OceanBot.tsx       ← Chatbot flutuante (Ocean Bot)
│   ├── 📄 Footer.tsx         ← Rodapé
│   ├── 📄 Logo.tsx           ← Componente do Logótipo
│   ├── 📄 ServiceDetail.tsx  ← Página de detalhe de um serviço
│   ├── 📄 TeamPage.tsx       ← Página "Sobre Nós" (equipa)
│   ├── 📄 AboutUs.tsx        ← (NÃO USADO na Home actual)
│   ├── 📄 PerformanceStats.tsx ← (NÃO USADO na Home actual)
│   ├── 📄 Partners.tsx       ← (NÃO USADO na Home actual)
│   ├── 📄 WebsitesSection.tsx ← (NÃO USADO na Home actual)
│   ├── 📄 StudioWork.tsx     ← (NÃO USADO na Home actual)
│   └── 📁 ui/
│       └── 📄 Button.tsx     ← Componente Button reutilizável
│
├── 📁 data/                  ← Dados estruturados dos serviços
│   ├── 📄 index.ts           ← Centraliza e exporta todos os serviços
│   └── 📁 services/
│       ├── 📄 social-media.ts ← Dados: Gestão Redes Sociais
│       ├── 📄 chatbots.ts    ← Dados: Chatbots IA
│       ├── 📄 websites.ts    ← Dados: Websites
│       ├── 📄 apps.ts        ← Dados: Apps Gestão
│       ├── 📄 systems.ts     ← Dados: Sistemas Atendimento
│       ├── 📄 traffic.ts     ← Dados: Tráfego Pago
│       └── 📄 content.ts     ← Dados: Produção Conteúdo
│
├── 📁 services/              ← Serviços auxiliares
│   └── 📄 geminiService.ts   ← Serviço de IA do Google Gemini (Ocean Bot)
│
└── 📁 public/assets/         ← Imagens estáticas
    ├── brand/                ← Logótipos
    │   ├── logo-horizontal.png
    │   ├── logo-stacked.png
    │   └── logo-icon.png
    └── (outras imagens mockup)
```

---

## 3. SISTEMA DE ROTAS (REACT ROUTER)

Ficheiro: **`App.tsx`** → Define 3 rotas:

| Caminho (path)    | Componente        | Descrição                              |
|-------------------|-------------------|----------------------------------------|
| `/`               | `<Home />`        | Página principal (todas as secções)    |
| `/sobre-nos`      | `<TeamPage />`    | Página da Equipa                       |
| `/service/:id`    | `<ServiceDetail />` | Página de detalhe de um serviço      |

**Como funciona:**

```tsx
// App.tsx
<Router>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/sobre-nos" element={<TeamPage />} />
    <Route path="/service/:id" element={<ServiceDetail />} />
  </Routes>
</Router>
```

- `/:id` é um **parâmetro dinâmico**. Exemplo: `/service/websites` carrega o ServiceDetail com `id = "websites"`.
- A navegação entre páginas usa o hook `useNavigate()` do React Router.

**IDs de serviços disponíveis** (vêm do `data/index.ts`):
- `social-media` → Gestão de Redes Sociais
- `chatbots` → Chatbots de IA
- `websites` → Websites de Alta Performance
- `apps` → Aplicações para Gestão
- `systems` → Sistemas de Atendimento
- `traffic` → Tráfego Pago
- `content` → Produção de Conteúdo

**Navegação interna (scroll):** Na Navbar, links que começam com `/#` fazem scroll suave para a secção correspondente na Home. Exemplo: `/#servicos` → `<section id="servicos">`.

---

## 4. ORDEM DE LEITURA (TOP-TO-BOTTOM)

A Home page (`Home.tsx`) carrega os componentes nesta ordem:

### 4.1 Navbar (`components/Navbar.tsx`)
- **Ficheiro:** `components/Navbar.tsx`
- **Função:** Barra fixa no topo com logótipo, links de navegação e botão "Solicitar Proposta".
- **Links:** Soluções (#servicos), Serviços (#marketing-benefits), Portfólio (#ecossistema), Casos de Sucesso (#processo), Sobre Nós (/sobre-nos), Recursos (#precos).
- **Estado:** `scrolled` (muda de transparente para sólida ao fazer scroll), `mobileMenuOpen` (menu mobile).

### 4.2 Hero (`components/Hero.tsx`)
- **Ficheiro:** `components/Hero.tsx`
- **Função:** Primeira tela com título, subtítulo, CTA, mockups de dispositivos (Laptop, Phone, Tablet) e estatísticas.
- **Subtítulos/Elementos:**
  - Badge: "Parceiro Tecnológico para o seu Negócio"
  - Título: "Transformamos ideias em soluções digitais que impulsionam resultados."
  - Estatísticas: 50+ Projetos, 15+ Tecnologias, 98% Satisfação, 4+ Anos
  - Parceiros: TechSolutions, InovaCorp, DigitalWave, FutureLab, NextLevel

### 4.3 Services Carousel — "Nossas Soluções" (`components/ServicesCarousel.tsx`)
- **Ficheiro:** `components/ServicesCarousel.tsx`
- **Título:** "Navegue pelas Possibilidades"
- **Subtítulo (eyebrow):** "Nossas Soluções"
- **Descrição:** Carrossel horizontal com 7 serviços. Cada card tem: ícone, título, descrição, botão "Ver Detalhes". Ao clicar, navega para `/service/:id`.
- Explicação detalhada na [Secção 5](#5-secção-nossas-soluções-em-detalhe).

### 4.4 Clients Ticker (`components/ClientsTicker.tsx`)
- **Ficheiro:** `components/ClientsTicker.tsx`
- **Função:** Faixa rolante infinita com logos e nomes de clientes (Spiral Lavandarias, 4.you Services, etc.)

### 4.5 Marketing Benefits (`components/MarketingBenefits.tsx`)
- **Ficheiro:** `components/MarketingBenefits.tsx`
- **Título:** "A sua presença digital deve ser um ativo, não um custo."
- **Subtítulo (eyebrow):** "Por que investir em marketing digital?"
- **Descrição:** Secção com 3 sinais (87% pesquisam online, 140% mais crescimento, 5× mais conversão) e um "growth board" interactivo com 3 vistas: Estratégia, Conteúdo, Conversão.

### 4.6 Creative Process (`components/CreativeProcess.tsx`)
- **Ficheiro:** `components/CreativeProcess.tsx`
- **Título:** "Nosso Processo Criativo"
- **Subtítulo (eyebrow):** "Metodologia Ocean"
- **Descrição:** 6 etapas com hover: Pesquisa, Planeamento, Produção, Aprovação, Publicação, Melhoria.

### 4.7 Ecosystem (`components/Ecosystem.tsx`)
- **Ficheiro:** `components/Ecosystem.tsx`
- **Título:** "O Ecossistema Ocean"
- **Subtítulo (eyebrow):** "Estratégia 360º"
- **Descrição:** Diagrama orbital com 6 componentes: Social Media, Website, Tráfego Pago, Chatbots, CRM, Conteúdo. Ao passar o rato, mostra descrição.

### 4.8 About/Location (`components/AboutLocation.tsx`)
- **Ficheiro:** `components/AboutLocation.tsx`
- **Título:** "Estrutura Física e Presença Global"
- **Subtítulo (eyebrow):** "Ocean Group"
- **Descrição:** Endereço (Av. Julius Nyerere, Maputo), contacto, mapa do Google Maps integrado.

### 4.9 Pricing (`components/Pricing.tsx`)
- **Ficheiro:** `components/Pricing.tsx`
- **Título:** "Escolha o Seu Nível de Impacto"
- **Subtítulo (eyebrow):** "Investimento Estratégico"
- **Descrição:** 4 planos: Combo Starter (25.000 MZN), Combo Growth (60.000 MZN), Combo Scale (150.000 MZN), Custom Ecosystem (Sob Consulta). Toggle mensal/anual (-20%).

### 4.10 Contact (`components/Contact.tsx`)
- **Ficheiro:** `components/Contact.tsx`
- **Título:** "Inicie a Sua Evolução Digital"
- **Subtítulo (eyebrow):** "Vamos Conversar"
- **Descrição:** Quiz de 4 passos (objetivo → solução → urgência → dados). Esquerda: contacto Instagram, Email, Telefone.

### 4.11 Footer (`components/Footer.tsx`)
- **Ficheiro:** `components/Footer.tsx`
- **Conteúdo:** Logótipo, frase de missão, email, links de navegação, localização (Maputo), direitos reservados, ícones sociais.
- **Nota:** O componente `<Footer />` também é usado na página `ServiceDetail.tsx`.

### 4.12 Ocean Bot (`components/OceanBot.tsx`)
- **Ficheiro:** `components/OceanBot.tsx`
- **Função:** Botão flutuante no canto inferior direito. Abre chat com IA (Google Gemini) que responde perguntas sobre a Ocean Group.

### 4.13 Project Simulator (`components/ProjectSimulator.tsx`)
- **Ficheiro:** `components/ProjectSimulator.tsx`
- **Função:** Modal que abre ao clicar "Solicitar Proposta". Tem 3 passos (desafio → orçamento → prazo) + formulário de contacto. Usa estado global `isSimulatorOpen` no `Home.tsx`.

---

## 5. SECÇÃO "NOSSAS SOLUÇÕES" EM DETALHE

### 5.1 Onde está?

**Ficheiro principal:** `components/ServicesCarousel.tsx`

### 5.2 Títulos

| O quê?                        | Texto exacto                    | Onde está no código?               |
|-------------------------------|---------------------------------|------------------------------------|
| **Eyebrow (label)**           | "Nossas Soluções"               | `ServicesCarousel.tsx` - linha ~30 |
| **Título principal**          | "Navegue pelas **Possibilidades**" | `ServicesCarousel.tsx` - linha ~34 |
| **Indicador de progresso**    | "01 / 07" (exemplo)            | `ServicesCarousel.tsx` - linha ~40 |

### 5.3 Os 7 Serviços do Carrossel

Cada card contém: ícone, título, descrição, botão "Ver Detalhes". Os dados estão definidos directamente no componente `ServicesCarousel.tsx` (array `services`):

| # | ID              | Título                       | Descrição resumida                          | Cor      | Ícone            |
|---|-----------------|------------------------------|---------------------------------------------|----------|------------------|
| 1 | `social-media`  | Gestão de Redes Sociais      | Estratégia para dominar o feed e engajar    | #3B82F6  | LayoutGrid       |
| 2 | `chatbots`      | Chatbots de Atendimento      | Automação com IA para vender 24/7           | #06B6D4  | Bot              |
| 3 | `websites`      | Criação de Websites          | Arquitectura focada em conversão            | #6366F1  | Globe            |
| 4 | `apps`          | Aplicações para Gestão       | Dashboards personalizados                   | #8B5CF6  | LayoutDashboard  |
| 5 | `systems`       | Sistemas de Atendimento      | CRM e pipelines de venda integrados         | #10B981  | Headphones       |
| 6 | `traffic`       | Tráfego Pago                 | Campanhas Google/Meta Ads com ROI previsível| #F43F5E  | BarChart3        |
| 7 | `content`       | Produção de Conteúdo         | Vídeos, fotografia e design                 | #F59E0B  | Video            |

### 5.4 Como funciona a navegação?

- **Carrossel:** Scroll horizontal com `snap-scroll`. Botões de seta (esquerda/direita) no desktop.
- **Clique no card:** Navega para `/service/social-media` (exemplo) → abre `ServiceDetail.tsx`.
- **Página de detalhe:** `ServiceDetail.tsx` usa `useParams()` para capturar o `:id` da URL, depois busca os dados completos no objecto `servicesData` (importado de `data/index.ts`).

### 5.5 Versões Alternativas (NÃO USADAS)

Existem 2 componentes extra que **não estão a ser usados** na Home actual:

| Componente              | Ficheiro                        | Por que não está a ser usado?          |
|-------------------------|---------------------------------|----------------------------------------|
| `ServicesGrid.tsx`      | `components/ServicesGrid.tsx`   | Estilo antigo (dark theme, CSS antigo) |
| `ServicesScroll.tsx`    | `components/ServicesScroll.tsx` | Estilo antigo (dark theme "Dominate The Market") |

A Home actual usa apenas `ServicesCarousel.tsx` para a secção "Nossas Soluções".

---

## 6. FLUXO DE DADOS

### 6.1 Dados dos Serviços

```
data/services/websites.ts  (define objeto ServiceData)
         ↓
data/index.ts  (centraliza: servicesData = { 'websites': websites, ... })
         ↓
ServiceDetail.tsx  (usa useParams() → servicesData[id])
```

Cada ficheiro em `data/services/` exporta um objecto do tipo `ServiceData` (definido em `types.ts`):
- `id`, `title`, `subtitle`, `description`
- `icon` (componente Lucide)
- `painPoints[]` → Pontos de dor do cliente
- `benefits[]` → Benefícios da solução
- `deliverables` → O que está incluído (com imagens)
- `pricing[]` → Planos de preço

### 6.2 Estado Global

O `Home.tsx` mantém **apenas um estado**:
```tsx
const [isSimulatorOpen, setSimulatorOpen] = useState(false);
```
Este estado controla se o modal `ProjectSimulator` está aberto ou fechado.

### 6.3 Ocean Bot (IA)

```
components/OceanBot.tsx
    → services/geminiService.ts (chamada à API Google Gemini)
    → Resposta formatada e exibida no chat
```

---

## 7. DESIGN SYSTEM (CSS)

Ficheiro: **`index.css`** (~2000 linhas)

### 7.1 Tokens de Design (`:root`)
- `--color-primary: #0A6CFF` (azul principal)
- `--color-secondary: #00C2B3` (teal)
- `--color-bg: #F7F9FF` (fundo claro)
- `--color-text: #0B1532` (texto escuro)
- `--font-sans: 'Inter'`, `--font-display: 'Space Grotesk'`
- `--radius-*` (border-radius), `--shadow-*` (sombras)

### 7.2 Animações Principais
- `revealUp` → Aparece de baixo para cima (scroll reveal)
- `scrollInfinite` → Ticker infinito (clientes)
- `spinOrbit` → Rotação orbital (ecossistema)
- `float` → Elementos flutuantes

### 7.3 Classes Utilitárias
- `section-label` → Label com barrinha azul (ex: "Nossas Soluções")
- `button--primary` → Botão azul gradiente
- `card-theme` → Cartão com hover
- `mask-fade-sides` → Efeito de fade nas bordas (ticker)
- `text-gradient` → Texto com gradiente azul

### 7.4 Responsividade
Breakpoints Tailwind: `sm` (640px), `md` (768px), `lg` (1024px) + media queries CSS nativas no `index.css` para 900px e 620px.

### 7.5 Secções Específicas com CSS
O `index.css` contém estilos dedicados para:
- `service-page` → Páginas de detalhe de serviço
- `marketing-benefits-v2` → Secção de benefícios
- `growth-board` → Painel de crescimento interactivo
- `ocean-footer` → Rodapé
- `hero-visual__*` → Elementos visuais do hero
- `pricing-card` → Cartões de preço

---

## GUIA RÁPIDO DE MANUTENÇÃO

| O que queres fazer?          | Ficheiro(s) a editar                       |
|------------------------------|--------------------------------------------|
| Mudar o texto do Hero        | `components/Hero.tsx`                      |
| Adicionar/remover serviço    | `components/ServicesCarousel.tsx` + criar/editar em `data/services/` |
| Mudar preços                 | `components/Pricing.tsx` ou `data/services/*.ts` |
| Mudar texto dos serviços     | `data/services/*.ts`                       |
| Adicionar etapa no processo  | `components/CreativeProcess.tsx`           |
| Mudar cores                  | `index.css` (`:root`)                     |
| Adicionar página             | Criar componente + rota em `App.tsx`       |
| Mudar equipa                 | `components/TeamPage.tsx`                  |
| Mudar contacto/quiz          | `components/Contact.tsx`                   |
| Mudar footer                 | `components/Footer.tsx`                    |
| Mudar chatbot                | `components/OceanBot.tsx` + `services/geminiService.ts` |
| Adicionar animação           | `index.css` (secção de animações)          |

---

> **Nota:** Embora existam componentes como `ServicesGrid.tsx`, `ServicesScroll.tsx`, `AboutUs.tsx`, `PerformanceStats.tsx`, `Partners.tsx`, `WebsitesSection.tsx` e `StudioWork.tsx`, eles NÃO estão a ser importados na Home actual (`Home.tsx`). Foram provavelmente versões anteriores ou alternativas do design.

