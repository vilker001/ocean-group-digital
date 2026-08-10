import React, { useState } from 'react';
import { ArrowRight, BarChart3, MousePointer2, Quote, Search, TrendingUp, Sparkles } from 'lucide-react';

interface MarketingBenefitsProps {
  onSimulateClick: () => void;
}

const signals = [
  { value: '87%', label: 'pesquisam online', text: 'A decisão começa antes do primeiro contacto.', icon: Search },
  { value: '140%', label: 'mais crescimento', text: 'Presença ativa gera mais oportunidades.', icon: TrendingUp },
  { value: '5×', label: 'mais conversão', text: 'Experiências profissionais reduzem fricção.', icon: MousePointer2 },
];

const growthViews = {
  strategy: {
    label: 'Estratégia',
    eyebrow: 'OPORTUNIDADES QUALIFICADAS',
    value: '+150%',
    description: 'quando marca, canais e jornada trabalham juntos.',
    first: 'Dados que clarificam prioridades.',
    second: 'Decisões alinhadas ao negócio.',
    bars: [28, 39, 45, 57, 73, 92],
  },
  content: {
    label: 'Conteúdo',
    eyebrow: 'INTERESSE GERADO',
    value: '+87%',
    description: 'com mensagens consistentes para o público certo.',
    first: 'Presença que reforça confiança.',
    second: 'Conteúdo útil e educativo.',
    bars: [25, 33, 48, 43, 68, 82],
  },
  conversion: {
    label: 'Conversão',
    eyebrow: 'AÇÕES CONCLUÍDAS',
    value: '5×',
    description: 'numa experiência simples, rápida e convincente.',
    first: 'Menos fricção até à ação.',
    second: 'Jornadas prontas a converter.',
    bars: [19, 28, 42, 56, 78, 96],
  },
} as const;

const viewKeys = Object.keys(growthViews) as Array<keyof typeof growthViews>;

const MarketingBenefits: React.FC<MarketingBenefitsProps> = ({ onSimulateClick }) => {
  const [activeView, setActiveView] = useState<keyof typeof growthViews>('strategy');
  const view = growthViews[activeView];
  const activeIndex = viewKeys.indexOf(activeView);

  return (
    <section className="growth-section">
      <div className="growth-section__container">

        {/* ---------- Copy column ---------- */}
        <div className="growth-section__content">
          <span className="growth-section__eyebrow">
            <Sparkles size={11} /> Por que investir no digital?
          </span>

          <h2 className="growth-section__title" style={{ fontSize: '2.2rem' }}>
            A sua presença digital é <em>um ativo, não um custo.</em>
          </h2>

          <p className="growth-section__lead" style={{ fontSize: '0.94rem' }}>
            Transforme visitantes em clientes recorrentes.
          </p>

          <p className="growth-section__body" style={{ fontSize: '0.94rem' }}>
            No cenário atual de <strong>Moçambique e do mundo</strong>, a sua presença online precisa fazer mais do que existir. Precisa informar, gerar confiança e guiar o cliente até ao fecho do negócio.
          </p>

          <blockquote className="growth-section__quote">
            <Quote size={28} aria-hidden="true" />
            <p style={{ fontSize: '0.94rem' }}>
              O objetivo não é publicar mais. É criar uma máquina de aquisição que funcione como uma extensão da sua equipa comercial.
            </p>
          </blockquote>

          <div className="growth-section__signals">
            {signals.map((signal, index) => {
              const Icon = signal.icon;
              return (
                <article key={signal.label} style={{ '--delay': `${index * 90}ms` } as React.CSSProperties}>
                  <span className="growth-section__signal-icon"><Icon size={20} /></span>
                  <strong style={{ fontSize: '1.2rem' }}>
                    {signal.value}
                  </strong>
                  <small style={{ fontSize: '0.9rem' }}>{signal.label}</small>
                </article>
              );
            })}
          </div>

          <button
            onClick={onSimulateClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Solicitar Diagnóstico Gratuito
            <ArrowRight size={16} />
          </button>
        </div>

        {/* ---------- Dashboard signature element ---------- */}
        <div className="gboard" aria-label="Dashboard interativo de crescimento">
          <div className="gboard__top">
            <span className="gboard__title">
              <i className="gboard__pulse" />
              Impacto Projetado
            </span>
          </div>

          <div
            className="gboard__switcher"
            role="tablist"
            aria-label="Dimensões de crescimento"
            style={{ '--count': viewKeys.length, '--index': activeIndex } as React.CSSProperties}
          >
            <span className="gboard__switcher-thumb" aria-hidden="true" />
            {viewKeys.map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeView === key}
                className={activeView === key ? 'is-active' : ''}
                onClick={() => setActiveView(key)}
              >
                {growthViews[key].label}
              </button>
            ))}
          </div>

          <div className="gboard__main">
            <div className="gboard__stat">
              <span className="gboard__stat-eyebrow">{view.eyebrow}</span>
              <strong className="gboard__stat-value">{view.value}</strong>
              <p className="gboard__stat-desc">{view.description}</p>
            </div>

            <div className="gboard__chart" aria-hidden="true">
              <div className="gboard__chart-bars">
                {view.bars.map((bar, index) => (
                  <span key={index} className="gboard__bar-track">
                    <span className="gboard__bar" style={{ height: `${bar}%` }} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="gboard__cards">
            <article>
              <span className="gboard__icon"><BarChart3 size={20} /></span>
              <div>
                <small>ALCANCE CERTO</small>
                <strong>{view.first}</strong>
              </div>
            </article>
            <article>
              <span className="gboard__icon gboard__icon--alt"><MousePointer2 size={20} /></span>
              <div>
                <small>JORNADA FLUIDA</small>
                <strong>{view.second}</strong>
              </div>
            </article>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MarketingBenefits;