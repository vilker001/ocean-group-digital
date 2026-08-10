import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Sparkles, Crown, Rocket } from 'lucide-react';

interface PricingProps {
  onSimulateClick: () => void;
}

/* Só o plano recomendado (highlight: true) usa a cor de destaque do sistema.
   Os restantes ficam neutros — isto é o que cria hierarquia visual real
   em vez de quatro planos a competir por atenção com cores diferentes. */
const pricingTiers = [
  {
    name: 'Combo Starter',
    tagline: 'Presença & Tração',
    price: { monthly: '25.000', annual: '20.000' },
    period: '/mês',
    icon: Zap,
    features: [
      'Gestão de Redes Sociais base',
      'Criação de Artes Visuais e Design',
      'Gestão de Tráfego Pago essencial',
      'Relatórios Mensais de Performance',
    ],
    cta: 'Escolher Starter',
    highlight: false,
  },
  {
    name: 'Combo Growth',
    tagline: 'Escala Acelerada',
    price: { monthly: '60.000', annual: '48.000' },
    period: '/mês',
    badge: 'Recomendado',
    icon: Rocket,
    features: [
      'Gestão de 4 Redes Sociais + Reels/TikToks',
      'Gestão de Tráfego Pago Avançado (ROAS)',
      'Desenvolvimento de Website Institucional',
      'Implementação de Chatbot (IA Básica)',
      'Relatórios Estratégicos Semanais',
      'Suporte prioritário via WhatsApp',
    ],
    cta: 'Escolher Growth',
    highlight: true,
  },
  {
    name: 'Combo Scale',
    tagline: 'Ecossistema Completo',
    price: { monthly: '150.000', annual: '120.000' },
    period: '/mês',
    icon: Sparkles,
    features: [
      'Omnichannel Content + Produção Audiovisual',
      'Tráfego Pago de Alta Performance completo',
      'Desenvolvimento de E-Commerce ou Web App',
      'Automação de Vendas (CRM + WhatsApp IA)',
      'Consultoria de Crescimento Exclusiva',
      'Squad Dedicado (Designers, Devs, Marketers)',
    ],
    cta: 'Escolher Scale',
    highlight: false,
  },
  {
    name: 'Custom Ecosystem',
    tagline: 'Soluções Integradas Sob Medida',
    price: { monthly: 'Sob Consulta', annual: 'Sob Consulta' },
    period: '',
    icon: Crown,
    features: [
      'Engenharia de Software Específica',
      'Integrações Complexas de API e Sistemas ERP',
      'Criação de Time Dedicado (Squad as a Service)',
      'SLA Estratégico e Prioritário 24/7',
      'Auditoria de Segurança Digital',
    ],
    cta: 'Falar com a Equipa',
    highlight: false,
  },
] as const;

const Pricing: React.FC<PricingProps> = ({ onSimulateClick }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="precos" className="py-24 px-6" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Investimento Estratégico</div>
          <h2
            className="text-3xl md:text-4xl font-bold mb-6 tracking-tight leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            Escolha o Seu
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-text)' }}>
              Nível de Impacto
            </span>
          </h2>
          <p className="text-sm md:text-base max-w-xl mx-auto mb-8" style={{ color: 'var(--color-text-secondary)' }}>
            Planos flexíveis adaptados ao momento da sua empresa. Sem custos escondidos.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span
              className="text-xs font-semibold"
              style={{ color: billingCycle === 'monthly' ? 'var(--color-text)' : 'var(--color-text-muted)' }}
            >
              Mensal
            </span>

            <button
              role="switch"
              aria-checked={billingCycle === 'annual'}
              aria-label="Alternar ciclo de faturação entre mensal e anual"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-14 h-7 rounded-full p-1 flex items-center cursor-pointer"
              style={{
                background: billingCycle === 'annual' ? 'var(--color-primary)' : 'rgba(var(--color-primary-rgb), 0.18)',
                transition: 'background-color var(--transition-base)',
              }}
            >
              <div
                className="size-5 rounded-full shadow-md"
                style={{
                  background: 'var(--color-text-inverse)',
                  transform: billingCycle === 'annual' ? 'translateX(1.75rem)' : 'translateX(0)',
                  transition: 'transform var(--transition-base)',
                }}
              />
            </button>

            <span
              className="text-xs font-semibold flex items-center gap-2"
              style={{ color: billingCycle === 'annual' ? 'var(--color-text)' : 'var(--color-text-muted)' }}
            >
              Anual
              <span className="tag-chip" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)', border: 'none' }}>
                −20%
              </span>
            </span>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch" style={{ perspective: '1200px' }}>
          {pricingTiers.map((plan, idx) => {
            const isCustom = plan.price[billingCycle] === 'Sob Consulta';
            const PlanIcon = plan.icon;

            return (
              <div
                key={idx}
                className={`surface-card relative flex flex-col pricing-card-3d${plan.highlight ? ' pricing-card-3d--featured' : ''}`}
                style={
                  plan.highlight
                    ? { borderColor: 'var(--color-primary)', borderWidth: '1.5px', boxShadow: 'var(--shadow-lg)' }
                    : undefined
                }
              >
                {/* Barra de destaque no topo — único elemento diferenciador do plano recomendado */}
                {plan.highlight && (
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-[inherit]"
                    style={{ background: 'var(--color-primary)' }}
                  />
                )}

                <div className="p-7 flex flex-col h-full">
                  {/* Ícone + badge, na mesma linha para não desperdiçar espaço vertical */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="size-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: plan.highlight ? 'var(--color-accent-subtle)' : 'var(--color-bg-alt)',
                        color: plan.highlight ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      }}
                    >
                      <PlanIcon size={18} />
                    </div>
                    {plan.highlight && plan.badge && <span className="tag-chip">{plan.badge}</span>}
                  </div>

                  {/* Nome + tagline */}
                  <h3 className="text-base font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                    {plan.name}
                  </h3>
                  <p className="text-sm mb-5" style={{ color: 'var(--color-text-muted)' }}>
                    {plan.tagline}
                  </p>

                  {/* Preço */}
                  <div className="mb-1 flex items-baseline gap-1">
                    {!isCustom && (
                      <span className="text-xs font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                        MZN
                      </span>
                    )}
                    <span className="text-3xl md:text-4xl font-extrabold tracking-tight" style={{ color: 'var(--color-text)' }}>
                      {plan.price[billingCycle]}
                    </span>
                    {!isCustom && plan.period && (
                      <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <p className="text-xs mb-5" style={{ color: 'var(--color-text-muted)' }}>
                    {isCustom ? 'Orçamento personalizado' : billingCycle === 'annual' ? 'Faturado anualmente' : 'Faturado mensalmente'}
                  </p>

                  <hr className="divider-gradient mb-5" />

                  {/* Lista de funcionalidades, agrupada sob um rótulo explícito */}
                  <p className="form-label mb-3">O que está incluído</p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <div
                          className="size-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            background: plan.highlight ? 'var(--color-accent-subtle)' : 'var(--color-bg-alt)',
                            color: plan.highlight ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                          }}
                        >
                          <Check size={10} strokeWidth={3} />
                        </div>
                        <span className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Apenas o plano recomendado usa o botão primário — hierarquia
                      de uma única ação principal por página, não quatro a competir */}
                  <button
                    onClick={onSimulateClick}
                    className={`button button--full ${plan.highlight ? 'button--primary' : 'button--secondary'}`}
                  >
                    {plan.cta}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
            <span className="inline-flex items-center gap-1.5">
              <Check size={12} strokeWidth={3} /> Sem fidelização obrigatória
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={12} strokeWidth={3} /> Transparência total de investimento
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={12} strokeWidth={3} /> Suporte Moçambique 24/7
            </span>
          </div>

          <button onClick={onSimulateClick} className="nav-link-animated text-xs font-semibold py-1">
            Deseja um pacote personalizado? Simule o seu ecossistema aqui →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;