import React from 'react';
import { Check, ArrowRight, Shield, Rocket, Sparkles, Building2, MessageSquare, Target } from 'lucide-react';

interface PricingProps {
  onSimulateClick: () => void;
}

const engagementModels = [
  {
    name: 'Presença & Tração',
    tagline: 'Para marcas em fase de estruturação ou expansão inicial',
    icon: Rocket,
    badge: 'Iniciação',
    priceText: 'Sob Consulta',
    periodText: 'Escopo sob medida',
    description: 'Focado no diagnóstico do seu funil e implementação dos pilares essenciais de visibilidade e aquisição.',
    features: [
      'Diagnóstico inicial de presença digital',
      'Estruturação de Redes Sociais & Conteúdo',
      'Campanhas de Tráfego Pago Essenciais',
      'Relatórios quinzenais com métricas reais',
    ],
    cta: 'Solicitar Avaliação',
    highlight: false,
  },
  {
    name: 'Aceleração & Performance',
    tagline: 'Para empresas focadas em maximizar vendas e ROAS',
    icon: Sparkles,
    badge: 'Mais Solicitado',
    priceText: 'Sob Diagnóstico',
    periodText: 'Estratégia personalizada',
    description: 'Arquitetura completa de crescimento com desenvolvimento web, tráfego avançado e automações inteligentes.',
    features: [
      'Auditoria profunda de conversão e produto',
      'Desenvolvimento Web / Landing Pages de Alta Conversão',
      'Gestão de Tráfego Pago Multi-Canal (Meta, Google, TikTok)',
      'Automação de Leads e CRM Integrado',
      'Acompanhamento semanal com gestor dedicado',
    ],
    cta: 'Agendar Diagnóstico Estratégico',
    highlight: true,
  },
  {
    name: 'Ecossistema Corporativo',
    tagline: 'Para grandes empresas, grupos e instituições',
    icon: Building2,
    badge: 'Enterprise',
    priceText: 'Sob Medida',
    periodText: 'Engenharia & Squad Dedicado',
    description: 'Transformação digital de ponta a ponta com software sob medida, infraestrutura robusta e equipa dedicada.',
    features: [
      'Engenharia de Software & Web Apps Específicos',
      'Integração de Sistemas ERP, API e Automações complexas',
      'Squad Dedicado (Devs, UI/UX, Marketers e Data Analysts)',
      'Consultoria C-Level de Crescimento & Governança Digital',
      'SLA Estratégico e Suporte Prioritário 24/7',
    ],
    cta: 'Falar com Consultor Senior',
    highlight: false,
  },
] as const;

const Pricing: React.FC<PricingProps> = ({ onSimulateClick }) => {
  return (
    <section id="precos" className="py-24 px-6 relative overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Investimento & Parceria</div>
          <h2
            className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            Soluções Construídas Sob Consulta.
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-text)' }}>
              Focadas na Resolução do Seu Desafio.
            </span>
          </h2>
          <p className="text-sm md:text-base max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
            Não vendemos pacotes genéricos. Cada projeto inicia com um diagnóstico técnico para mapear as suas necessidades reais e desenhar a proposta com o maior retorno sobre investimento.
          </p>
        </div>

        {/* Diagnostic Banner */}
        <div 
          className="mb-14 p-6 md:p-8 rounded-3xl border border-blue-500/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm"
          style={{ background: 'linear-gradient(135deg, rgba(10,108,255,0.04), rgba(22,119,255,0.08))' }}
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[#0A6CFF] text-white shrink-0 mt-1">
              <Target size={24} />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                Porquê tudo sob consulta?
              </h3>
              <p className="text-xs md:text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                Comparar preços sem entender a complexidade do problema gera investimentos ineficientes. Analisamos os seus objetivos, infraestrutura atual e público-alvo para apresentar uma solução exata.
              </p>
            </div>
          </div>
          <button
            onClick={onSimulateClick}
            className="button button--primary shrink-0 text-xs md:text-sm font-semibold px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <MessageSquare size={16} />
            Iniciar Diagnóstico Gratuito
          </button>
        </div>

        {/* Engagement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {engagementModels.map((model, idx) => {
            const ModelIcon = model.icon;

            return (
              <div
                key={idx}
                className={`surface-card relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${
                  model.highlight ? 'border-[#0A6CFF] shadow-xl scale-[1.02]' : 'border-slate-200/80 hover:border-slate-300 shadow-sm'
                }`}
              >
                {model.highlight && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
                  >
                    {model.badge}
                  </div>
                )}

                <div className="flex items-center justify-between mb-6">
                  <div
                    className="size-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: model.highlight ? 'rgba(10,108,255,0.1)' : 'var(--color-bg-alt)',
                      color: model.highlight ? '#0A6CFF' : 'var(--color-text-secondary)',
                    }}
                  >
                    <ModelIcon size={24} />
                  </div>
                  {!model.highlight && (
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                      {model.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                  {model.name}
                </h3>
                <p className="text-xs mb-6 min-h-[36px]" style={{ color: 'var(--color-text-muted)' }}>
                  {model.tagline}
                </p>

                <div className="mb-6 pb-6 border-b border-slate-100">
                  <div className="text-2xl md:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--color-text)' }}>
                    {model.priceText}
                  </div>
                  <div className="text-xs mt-1 font-medium text-[#0A6CFF]">
                    {model.periodText}
                  </div>
                </div>

                <p className="text-xs leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  {model.description}
                </p>

                <p className="form-label mb-3 text-[11px]">O que inclui a abordagem:</p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {model.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <div
                        className="size-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          background: model.highlight ? 'rgba(10,108,255,0.15)' : 'var(--color-bg-alt)',
                          color: model.highlight ? '#0A6CFF' : 'var(--color-text-secondary)',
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

                <button
                  onClick={onSimulateClick}
                  className={`button button--full py-3.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all ${
                    model.highlight
                      ? 'button--primary shadow-md hover:shadow-lg'
                      : 'button--secondary border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {model.cta}
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom guarantee note */}
        <div className="mt-16 text-center flex flex-wrap items-center justify-center gap-8 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-2">
            <Shield size={14} className="text-[#0A6CFF]" /> Propostas detalhadas com escopo claro
          </span>
          <span className="inline-flex items-center gap-2">
            <Check size={14} className="text-[#0A6CFF]" /> Sem taxas ocultas nem soluções engessadas
          </span>
          <span className="inline-flex items-center gap-2">
            <Rocket size={14} className="text-[#0A6CFF]" /> Foco total em ROI e KPIs de negócio
          </span>
        </div>
      </div>
    </section>
  );
};

export default Pricing;