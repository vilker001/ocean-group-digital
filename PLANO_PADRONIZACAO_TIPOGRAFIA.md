# PLANO DE PADRONIZAÇÃO TIPOGRÁFICA

## Análise das inconsistências actuais vs Hero.tsx

### NÍVEIS TIPOGRÁFICOS (baseados no Hero.tsx)

| Nível | Descrição | Hero.tsx (padrão) | Inconsistências encontradas |
|-------|-----------|-------------------|-----------------------------|
| **Eyebrow** | Label pequeno acima do título | `text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em]` | ServicesCarousel usa `text-xs` e `tracking-[0.2em]` |
| **H1/Hero** | Título principal | `font-extrabold clamp(1.85rem, 3.4vw, 3.35rem) leading-[1.08] font-display` | ServiceDetail H1: `clamp(3rem, 6.4vw, 5.85rem)` (muito maior) |
| **H2/Section** | Título de secção | `text-3xl md:text-4xl font-bold` | Ecosystem: `text-4xl md:text-5xl lg:text-6xl` (muito maior). Pricing: `text-4xl md:text-5xl lg:text-6xl`. ServCarousel: `text-4xl md:text-5xl` |
| **H3/Card** | Título de card/subsecção | `text-lg md:text-xl font-bold` | Vários componentes usam tamanhos diferentes |
| **Body/Desc** | Texto descritivo | `text-sm sm:text-base font-normal leading-relaxed text-[#2D3F5F]` | AboutLocation: `text-base leading-relaxed`. Ecosystem: `text-base md:text-lg`. MarketingBenefits: `text-sm` |
| **Estatísticas** | Valores grandes | `text-base md:text-lg font-black` | Consistente na maioria |
| **Labels** | Texto pequeno | `text-[9px] md:text-[10px] font-bold` ou `text-xs` | Varia entre componentes |
| **Botões** | Texto de botão | `text-sm font-bold` | ServiceDetail usa `font-800` (diferente do `font-bold`) |

## PROPOSTA DE PADRONIZAÇÃO

### 1. Adicionar classes CSS utilitárias no `index.css`

```css
/* BIG TEXTS (Letras Grandes) */
.typo-hero-title  → H1 principal (Hero)
.typo-section-title → H2 de todas as secções
.typo-card-title  → H3/H4 de cards
.typo-stat-value  → Números grandes (50+, 98%, etc.)

/* SMALL TEXTS (Letras Pequenas) */
.typo-eyebrow     → Labels das secções
.typo-body        → Parágrafos descritivos
.typo-small       → Textos pequenos (labels, notas)
.typo-stat-label  → Labels das estatísticas
.typo-button      → Texto de botões
```

### 2. Ficheiros a alterar

#### index.css
- Adicionar ~10 classes de tipografia padronizadas

#### components/ServicesCarousel.tsx
- **Eyebrow:** `text-xs` → `text-[10px] md:text-[11px]`
- **H2:** `text-4xl md:text-5xl` → `text-3xl md:text-4xl`
- **Tracking:** `tracking-[0.2em]` → `tracking-[0.15em]`

#### components/MarketingBenefits.tsx
- **H2:** `clamp(2.75rem, 5vw, 4.85rem)` → `text-3xl md:text-4xl`
- **Body texts:** uniformizar para `text-sm md:text-base`

#### components/CreativeProcess.tsx
- **H3 title:** `text-4xl md:text-5xl` → manter como está (padrão H2)
- **Step titles:** `text-sm font-bold` → manter

#### components/Ecosystem.tsx
- **H3:** `text-4xl md:text-5xl lg:text-6xl` → `text-3xl md:text-4xl`
- **Body:** `text-base md:text-lg` → `text-sm md:text-base`

#### components/AboutLocation.tsx
- **H2:** `text-3xl md:text-4xl` → manter (já está no padrão)
- **Body:** `text-base` → `text-sm md:text-base`

#### components/Pricing.tsx
- **H2:** `text-4xl md:text-5xl lg:text-6xl` → `text-3xl md:text-4xl`
- **Plan names:** uniformizar para `text-base font-bold`

#### components/Contact.tsx
- **H2:** `text-4xl md:text-5xl` → `text-3xl md:text-4xl`

#### components/Footer.tsx
- **H2:** `text-1.55rem` → uniformizar

#### components/ServiceDetail.tsx
- **H1:** `clamp(3rem, 6.4vw, 5.85rem)` → `clamp(1.85rem, 3.4vw, 3.35rem)` (igual ao Hero)

#### components/TeamPage.tsx
- **H1:** `text-5xl md:text-7xl lg:text-8xl` → `text-4xl md:text-5xl` (padrão H2)

#### components/ClientsTicker.tsx
- **Client names:** manter
- **Label:** já está igual ao Hero

---

**Resumo:** Basicamente vou:
1. Padronizar TÍTULOS grandes (H1/H2) para `text-3xl md:text-4xl font-bold`
2. Padronizar EYEBROWS para `text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em]`
3. Padronizar BODY para `text-sm md:text-base font-normal`
4. Manter botões como `text-sm font-bold`
5. Manter labels pequenas como `text-[9px] md:text-[10px]` ou `text-xs`

