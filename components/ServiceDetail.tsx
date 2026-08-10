import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Activity,
  Zap,
  Sparkles
} from 'lucide-react';
import { defaultService, servicesData } from '../data';
import Footer from './Footer';
import Logo from './Logo';
import OceanBot from './OceanBot';

/* ── Utils ────────────────────────────────────────────────── */

/** Returns true when user prefers reduced motion or device is touch-only */
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  window.matchMedia('(hover: none)').matches;

/**
 * useTilt — 3D card tilt following mouse position (max ±maxDeg°).
 * Cleans up on unmount; no-op when reduced-motion is preferred.
 */
function useTilt(maxDeg = 9) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: MouseEvent) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);   // -1 → +1
    const dy = (e.clientY - cy) / (rect.height / 2);  // -1 → +1
    const rx = -dy * maxDeg;
    const ry = dx * maxDeg;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    el.style.boxShadow = `0 ${8 + Math.abs(dy) * 12}px ${24 + Math.abs(dx) * 20}px rgba(var(--color-primary-rgb), ${0.04 + Math.abs(dx + dy) * 0.04})`;
  }, [maxDeg]);

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
    el.style.boxShadow = '';
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [handleMove, handleLeave]);

  return ref;
}

/**
 * useButtonTilt — subtle ±5° tilt for CTA buttons.
 * Lighter than card tilt; no-op on touch/reduced-motion.
 */
function useButtonTilt(maxDeg = 5) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMove = useCallback((e: MouseEvent) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    el.style.transform = `perspective(500px) rotateX(${-dy * maxDeg}deg) rotateY(${dx * maxDeg}deg) translateZ(2px)`;
  }, [maxDeg]);

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = '';
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [handleMove, handleLeave]);

  return ref;
}

const PROCESS_STEPS = [
  { icon: Search, title: 'Descoberta Profunda', text: 'Mapeamento cirúrgico de objetivos, audiência e gargalos técnicos.' },
  { icon: PenTool, title: 'Direção Visual', text: 'Criação de um design system premium, validado antes da primeira linha de código.' },
  { icon: Code2, title: 'Engenharia', text: 'Desenvolvimento imaculado com tecnologias modernas e checkpoints de qualidade.' },
] as const;

/**
 * TiltCard — thin wrapper that applies useTilt to any .og-bento-card.
 * Extracted as its own component so hooks are called at top level.
 */
const TiltCard: React.FC<{
  className: string;
  children: React.ReactNode;
}> = ({ className, children }) => {
  const ref = useTilt(9);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

/**
 * CtaTiltButton — the final CTA button with subtle ±5° tilt on hover.
 * Extracted so useButtonTilt is called at top level.
 */
const CtaTiltButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const ref = useButtonTilt(5);
  return (
    <button ref={ref} className="og-btn og-btn--primary og-btn--large og-btn-tilt" onClick={onClick}>
      Agendar Reunião Estratégica <ArrowRight size={18} />
    </button>
  );
};


const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const service = useMemo(
    () => servicesData[id || ''] || { ...defaultService, title: id?.replace(/-/g, ' ') || 'Serviço' },
    [id],
  );

  const deliverables = service.deliverables?.items || [];
  const [activeDeliverable, setActiveDeliverable] = useState(0);
  const [isHoveringDeliverables, setIsHoveringDeliverables] = useState(false);
  const currentDeliverable = deliverables[activeDeliverable] || deliverables[0];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isHoveringDeliverables && deliverables.length > 0) {
      interval = setInterval(() => {
        setActiveDeliverable((prev) => (prev + 1) % deliverables.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isHoveringDeliverables, deliverables.length]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveDeliverable(0);
  }, [id]);

  const openContact = () => {
    window.location.href = `mailto:contacto@oceangroup.co.mz?subject=${encodeURIComponent(`Projeto: ${service.title}`)}`;
  };

  const scrollToPlans = () => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="og-page">
      {/* --- NAV PREMIUM --- */}
      <header className="og-nav">
        <div className="og-container og-nav__inner">
          <button className="og-nav__back" onClick={() => navigate('/')}>
            <ArrowLeft size={16} strokeWidth={2} />
            <span>Voltar</span>
          </button>
          <button className="og-nav__brand" onClick={() => navigate('/')} aria-label="Ocean Group">
            <Logo className="h-24 " variant="horizontal" theme="light" />
          </button>
          <button className="og-btn og-btn--outline" onClick={openContact}>
            Agendar <ArrowUpRight size={14} />
          </button>
        </div>
      </header>

      <main>
        {/* --- HERO COM AMBIENT GLOW --- */}
        <section className="og-hero">
          <div className="og-hero__glow"></div>
          <div className="og-container og-fade-in-up">
            <div className="og-hero__badge">
              <Sparkles size={14} className="og-icon-spin" />
              <span>{service.title}</span>
            </div>
            <h1 className="og-hero__title">
              {service.subtitle || 'Excelência digital que impulsiona resultados reais.'}
            </h1>
            <p className="og-hero__desc">
              {service.description}
            </p>
            <div className="og-hero__actions">
              <button className="og-btn og-btn--primary og-btn--large" onClick={openContact}>
                Iniciar o Projeto <ArrowRight size={16} />
              </button>
              <button className="og-btn og-btn--ghost og-btn--large" onClick={scrollToPlans}>
                Explorar Planos
              </button>
            </div>
          </div>
        </section>

        {/* --- SINAIS DE CONFIANÇA MICRO-INTERATIVOS --- */}
        <section className="og-signals og-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="og-container og-signals__inner">
            <p>O Padrão Ocean Group</p>
            <div className="og-signals__items">
              <div className="og-signal-pill"><Activity size={14}/> Conversão Otimizada</div>
              <div className="og-signal-pill"><Search size={14}/> Arquitetura Escalável</div>
              <div className="og-signal-pill"><Zap size={14}/> Performance Extrema</div>
            </div>
          </div>
        </section>

        {/* --- BENTO GRID COM EFEITOS DE VIDRO E HOVER --- */}
        {(service.painPoints.length > 0 || service.benefits.length > 0) && (
          <section className="og-bento-section">
            <div className="og-container">
              <div className="og-section-header og-fade-in-up">
                <h2>A fundação perfeita.</h2>
                <p>Eliminamos a fricção. Desenhamos para o crescimento sustentável da sua operação.</p>
              </div>

              <div className="og-bento-grid">
                {service.painPoints.slice(0, 2).map((point, i) => (
                  <TiltCard
                    key={point.title}
                    className={`og-bento-card og-bento-card--dark og-bento-card--span-${i === 0 ? '2' : '1'}`}
                  >
                    <div className="og-bento-card__bg-glow"></div>
                    <div className="og-bento-card__content">
                      <div className="og-bento-card__icon"><ShieldCheck size={20} /></div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </TiltCard>
                ))}

                {service.benefits.slice(0, 3).map((benefit) => (
                  <TiltCard
                    key={benefit.title}
                    className="og-bento-card og-bento-card--light"
                  >

                    <div className="og-bento-card__content">
                      <div className="og-bento-card__icon"><Check size={20} /></div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* --- PROCESSO COM TIMELINE ANIMADA --- */}
        <section className="og-process">
          <div className="og-container">
            <div className="og-section-header">
              <h2>A nossa engenharia de valor</h2>
            </div>
            <div className="og-process__grid">
              {PROCESS_STEPS.map((step, index) => (
                <div className="og-process__step" key={step.title}>
                  <div className="og-process__line"></div>
                  <div className="og-process__number">0{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECÇÕES INTOCÁVEIS: Entregas e Preços (Classes sd-)
            ============================================================ */}
        {deliverables.length > 0 && (
          <section className="sd-section sd-deliverables">
            <div className="sd-container sd-deliverables__grid">
              <div className="sd-deliverables__copy">
                <span className="sd-kicker sd-kicker--light">O que está incluído</span>
                <h2>{service.deliverables?.title || 'Pacote Completo de Gestão'}</h2>
                <p>Cada componente é pensado como parte do mesmo sistema — para que a experiência seja consistente do primeiro contacto ao resultado.</p>

                <div
                  className="sd-tab-rail"
                  role="tablist"
                  onMouseEnter={() => setIsHoveringDeliverables(true)}
                  onMouseLeave={() => setIsHoveringDeliverables(false)}
                >
                  {deliverables.map((item, index) => (
                    <button
                      key={item.title}
                      className={activeDeliverable === index ? 'is-active' : ''}
                      onMouseEnter={() => setActiveDeliverable(index)}
                      onClick={() => setActiveDeliverable(index)}
                      role="tab"
                      aria-selected={activeDeliverable === index}
                    >
                      <span>0{index + 1}</span>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.description}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sd-deliverables__stage" role="tabpanel">
                <div className="sd-frame sd-frame--dark">
                  <img 
                    className="sd-frame__media" 
                    src={currentDeliverable?.image || '/images/hero_devices.png'} 
                    alt={currentDeliverable?.title} 
                  />
                  <div className="sd-frame__shade" />
                  <div className="sd-frame__caption">
                    <span>{`ETAPA 0${activeDeliverable + 1}`}</span>
                    <h3>{currentDeliverable?.title}</h3>
                    <p>{currentDeliverable?.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="sd-section sd-pricing" id="planos">
          <div className="sd-container">
            <div className="sd-section__heading sd-section__heading--center">
              <span className="sd-kicker">— INVESTIMENTO</span>
              <h2>Escolha um ponto de partida que faça sentido agora</h2>
              <p>Se precisar de uma composição diferente, criamos uma proposta alinhada à maturidade e aos objetivos da sua empresa.</p>
            </div>
            <div
              className="sd-pricing__grid"
              style={{ '--sd-cols': Math.min(service.pricing.length, 3) } as React.CSSProperties}
            >
              {service.pricing.map((plan, index) => (
                <article
                  className={`sd-plan ${plan.highlight ? 'sd-plan--highlight' : ''}`}
                  key={plan.name}
                >
                  {plan.highlight && <span className="sd-plan__tag">Recomendado</span>}
                  <h3>{plan.name}</h3>
                  <p className="sd-plan__period">{plan.period}</p>
                  <div className="sd-plan__price">
                    {plan.price === 'Sob Consulta' || plan.price === 'Vamos conversar' ? (
                      <strong>Vamos conversar</strong>
                    ) : (
                      <>
                        <small>MZN</small>
                        <strong>{plan.price}</strong>
                      </>
                    )}
                  </div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`sd-btn sd-btn--full ${plan.highlight ? 'sd-btn--primary' : 'sd-btn--outline'}`}
                    onClick={openContact}
                  >
                    {plan.cta || 'Falar com Consultor'} <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA FINAL DE ALTO IMPACTO --- */}
        <section className="og-cta-final">
          <div className="og-cta-final__bg"></div>
          <div className="og-container og-cta-final__inner">
            <h2>Pronto para escalar com confiança?</h2>
            <p>Construímos plataformas que combinam estética inigualável com engenharia de ponta.</p>
            {/* og-btn-tilt-wrapper provides the perspective context for the button tilt */}
            <span className="og-btn-tilt-wrapper">
              <CtaTiltButton onClick={openContact} />
            </span>
          </div>
        </section>
      </main>

      <Footer />
      <OceanBot />
    </div>
  );
};

export default ServiceDetail;