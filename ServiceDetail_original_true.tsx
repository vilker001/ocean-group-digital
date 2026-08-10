import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Code2,
  Layers3,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { defaultService, servicesData } from '../data';
import Footer from './Footer';
import Logo from './Logo';
import OceanBot from './OceanBot';

/** Barra de "chrome" de navegador — o motivo visual que assina esta página. */
const FrameChrome: React.FC<{ url: string }> = ({ url }) => (
  <div className="sd-frame__chrome">
    <span />
    <span />
    <span />
    <span className="sd-frame__url">{url}</span>
  </div>
);

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = useMemo(
    () => servicesData[id || ''] || { ...defaultService, title: id?.replace(/-/g, ' ') || 'Serviço' },
    [id],
  );
  const [activeDeliverable, setActiveDeliverable] = useState(0);

  const deliverables = service.deliverables.items || [];
  const currentDeliverable = deliverables[activeDeliverable] || deliverables[0];
  // heroImage é um campo opcional ainda não declarado no tipo de todos os serviços
  const heroImage: string | undefined = (service as { heroImage?: string }).heroImage;

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveDeliverable(0);
  }, [id]);

  const openContact = () => {
    window.location.href = `mailto:contacto@oceangroup.co.mz?subject=${encodeURIComponent(`Projeto: ${service.title}`)}`;
  };

  const scrollToPlans = () => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="sd-page">
      <div className="sd-glow" aria-hidden="true" />

      <header className="sd-nav">
        <div className="sd-nav__inner">
          <button className="sd-nav__back" onClick={() => navigate('/')}>
            <ArrowLeft size={16} />
            <span>Início</span>
          </button>
          <button className="sd-nav__brand" onClick={() => navigate('/')} aria-label="Ocean Group, página inicial">
            <Logo className="h-9 w-auto" variant="horizontal" theme="light" />
          </button>
          <button className="sd-nav__cta" onClick={openContact}>
            Agendar conversa <ArrowUpRight size={15} />
          </button>
        </div>
      </header>

      <main>
        {/* ============ HERO ============ */}
        <section className="sd-hero">
          <div className="sd-container sd-hero__inner">
            <div className="sd-hero__copy">
              <nav className="sd-crumb" aria-label="Navegação estrutural">
                <button onClick={() => navigate('/')}>Início</button>
                <ChevronRight size={12} />
                <span>Soluções</span>
                <ChevronRight size={12} />
                <strong>{service.title}</strong>
              </nav>

              <span className="sd-eyebrow"><Sparkles size={14} /> Solução digital Ocean</span>

              <h1 className="sd-title">
                {service.title}
                <span className="sd-title__dot">.</span>
              </h1>
              <p className="sd-lead">{service.subtitle}</p>
              <p className="sd-desc">{service.description}</p>

              <div className="sd-actions">
                <button className="sd-btn sd-btn--primary" onClick={openContact}>
                  Começar o meu projeto <ArrowRight size={16} />
                </button>
                <button className="sd-btn sd-btn--ghost" onClick={scrollToPlans}>
                  Ver planos <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="sd-metrics">
                <div><ShieldCheck size={15} /> Estratégia orientada a objetivos</div>
                <span className="sd-metrics__divider" />
                <div><Clock3 size={15} /> Resposta em menos de 24h</div>
              </div>
            </div>

            <div className="sd-hero__frame-wrap" aria-label={`Pré-visualização de ${service.title}`}>
              <div className={`sd-frame ${heroImage ? 'sd-frame--photo' : 'sd-frame--console'}`}>
                <FrameChrome url={`ocean.mz/${id || 'solucao'}`} />

                {heroImage ? (
                  <>
                    <img className="sd-frame__img" src={heroImage} alt={service.title} loading="lazy" />
                    <div className="sd-frame__shade" />
                    <div className="sd-frame__badge"><service.icon size={20} strokeWidth={1.8} /></div>
                    <div className="sd-frame__caption">
                      <span>SOLUÇÃO PERSONALIZADA</span>
                      <h3>{service.title}</h3>
                      <p>{service.subtitle}</p>
                    </div>
                  </>
                ) : (
                  <div className="sd-frame__console">
                    <div className="sd-console-rail">
                      <span className="sd-console-rail__logo"><service.icon size={17} strokeWidth={1.8} /></span>
                      <span className="sd-console-rail__dot is-active" />
                      <span className="sd-console-rail__dot" />
                      <span className="sd-console-rail__dot" />
                    </div>
                    <div className="sd-console-panel">
                      <span>SOLUÇÃO PERSONALIZADA</span>
                      <h2>{service.title}</h2>
                      <ul className="sd-console-tags">
                        <li><Check size={11} /> Estratégia</li>
                        <li><Check size={11} /> Experiência</li>
                        <li><Check size={11} /> Performance</li>
                      </ul>
                      <div className="sd-console-chart" aria-hidden="true">
                        <span style={{ height: '32%' }} />
                        <span style={{ height: '46%' }} />
                        <span style={{ height: '40%' }} />
                        <span style={{ height: '66%' }} />
                        <span style={{ height: '80%' }} />
                        <span style={{ height: '95%' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="sd-callout">
                <span>EM FOCO</span>
                <strong>{service.title}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ============ SINAIS DE CONFIANÇA ============ */}
        <section className="sd-signals" aria-label="Compromissos Ocean Group">
          <div className="sd-container sd-signals__inner">
            <div className="sd-signals__item">
              <Target size={18} />
              <p><strong>Foco no resultado</strong>Uma solução ligada a uma meta de negócio real.</p>
            </div>
            <div className="sd-signals__item">
              <Layers3 size={18} />
              <p><strong>Sistema, não peça avulsa</strong>Cada componente pensado para funcionar em conjunto.</p>
            </div>
            <div className="sd-signals__item">
              <Rocket size={18} />
              <p><strong>Pronto para crescer</strong>Base técnica preparada para o próximo passo.</p>
            </div>
          </div>
        </section>

        {/* ============ DESAFIOS ============ */}
        {service.painPoints.length > 0 && (
          <section className="sd-section sd-challenges">
            <div className="sd-container sd-challenges__grid">
              <div className="sd-challenges__intro">
                <span className="sd-kicker sd-kicker--coral">Onde se perde valor</span>
                <h2>O custo de avançar sem uma estrutura certa</h2>
                <p>Antes de construir, identificamos o que trava a operação, a experiência do cliente e o crescimento.</p>
              </div>
              <div className="sd-challenges__list">
                {service.painPoints.map((point, index) => (
                  <article
                    className="sd-challenge-row"
                    key={point.title}
                    style={{ '--sd-delay': `${index * 70}ms` } as React.CSSProperties}
                  >
                    <span className="sd-challenge-row__index">0{index + 1}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ BENEFÍCIOS ============ */}
        {service.benefits.length > 0 && (
          <section className="sd-section sd-benefits">
            <div className="sd-container sd-benefits__grid">
              <div className="sd-benefits__panel" aria-hidden="true">
                <div className="sd-mini-frame">
                  <span className="sd-mini-frame__label">Impacto estimado</span>
                  <div className="sd-mini-frame__chart">
                    <span style={{ height: '30%' }} />
                    <span style={{ height: '48%' }} />
                    <span style={{ height: '58%' }} />
                    <span style={{ height: '74%' }} />
                    <span style={{ height: '92%' }} />
                  </div>
                </div>
              </div>
              <div className="sd-benefits__copy">
                <span className="sd-kicker">O que muda na prática</span>
                <h2>Uma base pensada para tornar o negócio mais forte</h2>
                <div className="sd-benefits__list">
                  {service.benefits.map((benefit, index) => (
                    <article
                      className="sd-benefit-row"
                      key={benefit.title}
                      style={{ '--sd-delay': `${index * 70}ms` } as React.CSSProperties}
                    >
                      <span className="sd-benefit-row__check"><Check size={15} /></span>
                      <div>
                        <h3>{benefit.title}</h3>
                        <p>{benefit.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============ PROCESSO ============ */}
        <section className="sd-section sd-process">
          <div className="sd-container">
            <div className="sd-section__heading sd-section__heading--center">
              <span className="sd-kicker">Como isto acontece</span>
              <h2>Da primeira conversa ao lançamento</h2>
            </div>
            <div className="sd-process__rail">
              <div className="sd-process__step" style={{ '--sd-delay': '0ms' } as React.CSSProperties}>
                <div className="sd-process__top">
                  <span className="sd-process__index">01</span>
                  <span className="sd-process__icon"><Search size={16} /></span>
                </div>
                <h3>Descoberta</h3>
                <p>Mapeamos objetivos, público e restrições reais do negócio.</p>
              </div>
              <div className="sd-process__step" style={{ '--sd-delay': '70ms' } as React.CSSProperties}>
                <div className="sd-process__top">
                  <span className="sd-process__index">02</span>
                  <span className="sd-process__icon"><PenTool size={16} /></span>
                </div>
                <h3>Direção visual</h3>
                <p>Um sistema de design alinhado à marca, validado antes de construir.</p>
              </div>
              <div className="sd-process__step" style={{ '--sd-delay': '140ms' } as React.CSSProperties}>
                <div className="sd-process__top">
                  <span className="sd-process__index">03</span>
                  <span className="sd-process__icon"><Code2 size={16} /></span>
                </div>
                <h3>Construção</h3>
                <p>Desenvolvimento com checkpoints claros e visíveis a cada etapa.</p>
              </div>
              <div className="sd-process__step" style={{ '--sd-delay': '210ms' } as React.CSSProperties}>
                <div className="sd-process__top">
                  <span className="sd-process__index">04</span>
                  <span className="sd-process__icon"><Rocket size={16} /></span>
                </div>
                <h3>Lançamento</h3>
                <p>Publicação, testes finais e acompanhamento imediato.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ENTREGAS ============ */}
        {deliverables.length > 0 && (
          <section className="sd-section sd-deliverables">
            <div className="sd-container sd-deliverables__grid">
              <div className="sd-deliverables__copy">
                <span className="sd-kicker sd-kicker--light">O que está incluído</span>
                <h2>{service.deliverables.title}</h2>
                <p>Cada componente é pensado como parte do mesmo sistema — para que a experiência seja consistente do primeiro contacto ao resultado.</p>
                <div className="sd-tab-rail" role="tablist" aria-label="Entregas da solução">
                  {deliverables.map((item, index) => (
                    <button
                      key={item.title}
                      className={activeDeliverable === index ? 'is-active' : ''}
                      onMouseEnter={() => setActiveDeliverable(index)}
                      onFocus={() => setActiveDeliverable(index)}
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
                  <FrameChrome url={`ocean.mz/${id || 'solucao'}/entrega-${String(activeDeliverable + 1).padStart(2, '0')}`} />
                  {currentDeliverable?.image ? (
                    <img className="sd-frame__img" src={currentDeliverable.image} alt={currentDeliverable.title} />
                  ) : (
                    <div className="sd-frame__icon-fallback"><service.icon size={72} strokeWidth={1.4} /></div>
                  )}
                  <div className="sd-frame__shade" />
                  <div className="sd-frame__caption">
                    <span>ETAPA {String(activeDeliverable + 1).padStart(2, '0')}</span>
                    <h3>{currentDeliverable?.title}</h3>
                    <p>{currentDeliverable?.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============ PREÇOS ============ */}
        <section className="sd-section sd-pricing" id="planos">
          <div className="sd-container">
            <div className="sd-section__heading sd-section__heading--center">
              <span className="sd-kicker">Investimento</span>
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
                  style={{ '--sd-delay': `${index * 80}ms` } as React.CSSProperties}
                >
                  {plan.highlight && <span className="sd-plan__tag">Recomendado</span>}
                  {!plan.highlight && plan.tag && <span className="sd-plan__tag sd-plan__tag--muted">{plan.tag}</span>}
                  <h3>{plan.name}</h3>
                  <p className="sd-plan__period">{plan.period}</p>
                  <div className="sd-plan__price">
                    {plan.price === 'Sob Consulta' ? (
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
                      <li key={feature}><Check size={15} />{feature}</li>
                    ))}
                  </ul>
                  <button
                    className={`sd-btn sd-btn--full ${plan.highlight ? 'sd-btn--primary' : 'sd-btn--outline'}`}
                    onClick={openContact}
                  >
                    {plan.cta} <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA FINAL ============ */}
        <section className="sd-closing">
          <div className="sd-container sd-closing__inner">
            <div>
              <span className="sd-kicker sd-kicker--light">Próximo passo</span>
              <h2>Vamos transformar esta oportunidade numa solução bem construída</h2>
            </div>
            <div>
              <p>Conte-nos o que pretende melhorar. A nossa equipa prepara um caminho claro para começar.</p>
              <div className="sd-closing__trust">
                <div><ShieldCheck size={16} /><span>Compromisso alinhado em contrato</span></div>
                <div><Clock3 size={16} /><span>Resposta em menos de 24h</span></div>
              </div>
              <button className="sd-btn sd-btn--light" onClick={openContact}>
                Falar sobre o projeto <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <OceanBot />
    </div>
  );
};

export default ServiceDetail;