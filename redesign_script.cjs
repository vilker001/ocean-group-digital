const fs = require('fs');

const code = `import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  ShieldCheck,
  Zap,
  AlertTriangle,
  Search,
  PenTool,
  Code2,
  Rocket,
  CheckCircle2,
  Compass,
  Ruler,
  Crosshair,
  BarChart3,
  Sparkles,
  Layers,
  Fingerprint
} from 'lucide-react';
import { defaultService, servicesData } from '../data';
import Footer from './Footer';
import Logo from './Logo';
import OceanBot from './OceanBot';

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
  const heroImage: string | undefined = (service as { heroImage?: string }).heroImage;

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveDeliverable(0);
  }, [id]);

  const openContact = () => {
    window.location.href = \`mailto:contacto@oceangroup.co.mz?subject=\${encodeURIComponent(\`Projeto: \${service.title}\`)}\`;
  };

  const scrollToPlans = () => document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-[var(--color-bg)] font-sans selection:bg-[var(--color-primary-light)] selection:text-white">
      {/* ============ NAV ============ */}
      <header className="sticky top-0 z-50 bg-[rgba(247,249,255,0.75)] backdrop-blur-xl border-b border-[rgba(10,108,255,0.08)]">
        <div className="max-w-7xl mx-auto px-6 h-[4.5rem] flex items-center justify-between">
          <button
            className="group flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-all cursor-pointer outline-none"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span>Início</span>
          </button>

          <button
            className="cursor-pointer hover:opacity-80 transition-opacity outline-none"
            onClick={() => navigate('/')}
            aria-label="Ocean Group"
          >
            <Logo className="h-7 w-auto" variant="horizontal" theme="light" />
          </button>

          <button
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-widest text-[var(--color-primary)] border border-[rgba(10,108,255,0.2)] hover:bg-[rgba(10,108,255,0.08)] hover:border-[var(--color-primary)] transition-all cursor-pointer outline-none"
            onClick={openContact}
          >
            Agendar Reunião <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </header>

      <main>
        {/* ============ HERO ============ */}
        <section className="relative pt-24 pb-32 px-6 overflow-hidden bg-[var(--color-bg)]">
          {/* Animated Background Gradients & Noise */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
             <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-[var(--color-primary)] opacity-[0.08] blur-[120px] animate-pulse-slow" />
             <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-[var(--color-secondary)] opacity-[0.06] blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
             <div className="absolute inset-0 noise-overlay opacity-[0.2]" />
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
            
            {/* Left: Copy */}
            <div className="flex flex-col items-start reveal-stagger animate-reveal">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[rgba(10,108,255,0.15)] text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm">
                <Sparkles size={14} className="text-[var(--color-primary)] animate-pulse" />
                Inovação Premium
              </div>
              
              <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-[2.8rem] sm:text-5xl lg:text-[4.5rem] text-[var(--color-text)] mb-6">
                {service.title.split(' ').map((word, i, arr) => 
                   i === arr.length - 1 ? <span key={i} className="text-gradient bg-clip-text text-transparent">{word}</span> : word + ' '
                )}
              </h1>
              
              <p className="text-xl sm:text-2xl text-[var(--color-text-secondary)] font-medium tracking-tight mb-6 leading-snug">
                {service.subtitle}
              </p>
              
              <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-lg mb-10 font-normal">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <button
                  className="button button--primary w-full sm:w-auto shadow-lg shadow-[rgba(10,108,255,0.25)] hover:shadow-[rgba(10,108,255,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                  onClick={openContact}
                >
                  <Zap size={18} />
                  Solicitar Diagnóstico
                </button>
                <button
                  className="button button--secondary w-full sm:w-auto hover:bg-[var(--color-bg-alt)] transition-all duration-300"
                  onClick={scrollToPlans}
                >
                  Ver Investimento
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-14 pt-8 border-t border-[rgba(10,108,255,0.08)] flex flex-wrap items-center gap-x-10 gap-y-6">
                {[
                  { icon: Clock3, text: 'Cronograma definido' },
                  { icon: ShieldCheck, text: 'Suporte premium' },
                  { icon: Fingerprint, text: 'Design exclusivo' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="size-10 rounded-xl bg-white border border-[rgba(10,108,255,0.1)] shadow-sm flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300">
                      <item.icon size={18} />
                    </div>
                    <span className="text-[13px] font-semibold text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)] transition-colors">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Premium Mockup/Image */}
            <div className="relative reveal-stagger animate-reveal" style={{ animationDelay: '200ms' }}>
              <div className="relative rounded-[2.5rem] p-4 bg-white/40 backdrop-blur-3xl border border-white shadow-2xl shadow-[rgba(10,108,255,0.15)] group transition-all duration-500 hover:shadow-[rgba(10,108,255,0.25)]">
                <div className="relative rounded-[2rem] overflow-hidden bg-[var(--color-bg-alt)] aspect-[4/3] flex items-center justify-center">
                  {heroImage ? (
                    <img className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" src={heroImage} alt={service.title} />
                  ) : (
                    <service.icon size={64} className="text-[rgba(10,108,255,0.2)] relative z-10 group-hover:scale-110 transition-transform duration-700" />
                  )}
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] pointer-events-none" />
                  
                  {/* Glass floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center gap-4">
                    <div className="size-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white shrink-0 shadow-md">
                      <Layers size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-bold text-[var(--color-text)] leading-tight mb-0.5">Ecossistema Integrado</h4>
                      <p className="text-[11px] text-[var(--color-text-muted)] font-medium">Arquitetura validada de ponta a ponta</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative glows */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full blur-[80px] opacity-20 -z-10 animate-spin-slow" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-primary)] rounded-full blur-[80px] opacity-15 -z-10 animate-spin-slow-reverse" />
            </div>
          </div>
        </section>

        {/* ============ DIAGNÓSTICO (pain points) ============ */}
        {service.painPoints.length > 0 && (
          <section className="py-32 px-6 bg-[var(--color-bg-alt)] border-y border-[rgba(10,108,255,0.05)] relative overflow-hidden">
             {/* Abstract grid */}
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
             
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-24 items-center relative z-10">
              
              {/* Left Column */}
              <div className="flex flex-col">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(10,108,255,0.08)] border border-[rgba(10,108,255,0.1)] text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 self-start">
                  <AlertTriangle size={14} />
                  <span>O Problema</span>
                </div>

                <h2 className="font-display font-bold tracking-tight leading-[1.1] text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--color-text)] mb-6">
                  Por que a sua operação <span className="text-gradient">perde tração.</span>
                </h2>

                <p className="text-[15px] sm:text-[16px] leading-relaxed text-[var(--color-text-secondary)]">
                  Antes de desenhar qualquer solução, identificamos os gargalos reais que impedem o seu negócio de escalar com previsibilidade e segurança.
                </p>
              </div>

              {/* Right Column: Glass Cards */}
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
                {service.painPoints.map((point, index) => (
                  <div
                    key={point.title}
                    className="group relative p-8 rounded-3xl bg-white border border-[rgba(10,108,255,0.08)] shadow-[0_4px_20px_rgba(11,21,50,0.03)] hover:shadow-[0_12px_40px_rgba(10,108,255,0.08)] hover:-translate-y-1 hover:border-[rgba(10,108,255,0.2)] transition-all duration-500 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 group-hover:scale-150 transition-all duration-700 transform origin-top-right text-[var(--color-primary)]">
                       <AlertTriangle size={80} strokeWidth={1} />
                    </div>
                    <span className="inline-block mb-4 font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-[var(--color-primary)] to-[rgba(10,108,255,0.3)] text-4xl opacity-50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[17px] font-bold mb-3 text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[var(--color-text-muted)] relative z-10">{point.description}</p>
                  </div>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* ============ SOLUÇÃO (benefits) ============ */}
        {service.benefits.length > 0 && (
          <section className="py-32 px-6 bg-white relative overflow-hidden">
             {/* Radial gradient background */}
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(10,108,255,0.04)_0,transparent_70%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-20 items-center relative z-10">
              
              {/* Left Column: Benefits */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(0,194,179,0.1)] border border-[rgba(0,194,179,0.2)] text-[var(--color-secondary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6">
                  <CheckCircle2 size={14} />
                  A Solução Ocean
                </div>
                <h2 className="font-display font-bold tracking-tight leading-[1.05] text-3xl sm:text-[2.75rem] mb-10 text-[var(--color-text)]">
                  Arquitetura construída <br className="hidden lg:block"/> à volta do <span className="text-gradient">resultado</span>.
                </h2>

                <div className="flex flex-col gap-3">
                  {service.benefits.map((benefit, i) => (
                    <div key={benefit.title} className="group flex items-start gap-5 p-5 rounded-2xl hover:bg-[var(--color-bg-alt)] border border-transparent hover:border-[rgba(10,108,255,0.1)] transition-all duration-300 cursor-default">
                      <div className="shrink-0 size-12 rounded-full bg-white border border-[rgba(10,108,255,0.1)] shadow-sm text-[var(--color-primary)] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)]">
                        <Check size={20} strokeWidth={2.5} />
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[16px] font-bold mb-2 text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                          {benefit.title}
                        </h3>
                        <p className="text-[14px] leading-relaxed text-[var(--color-text-secondary)]">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Premium Glassmorphic Graphic */}
              <div className="relative h-full min-h-[550px] flex items-center justify-center lg:justify-end perspective-1000">
                {/* Background Glows */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-primary)] rounded-full blur-[140px] opacity-15 animate-pulse-slow" />

                <div className="relative w-full max-w-[560px] rounded-[2.5rem] bg-white/70 backdrop-blur-3xl border border-white/80 shadow-[0_24px_80px_-16px_rgba(10,108,255,0.15)] p-10 overflow-hidden transform transition-transform duration-700 hover:scale-[1.02] hover:-rotate-1">
                  
                  {/* Subtle top glare */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
                  <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-transparent via-white to-transparent opacity-60" />
                  
                  <div className="flex items-center justify-between mb-12">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-md bg-[rgba(10,108,255,0.1)] text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">Métrica Chave</div>
                      <div className="text-[28px] font-display font-extrabold text-[var(--color-text)] tracking-tight">Performance Real</div>
                    </div>
                    <div className="size-14 rounded-2xl bg-[var(--color-primary)] flex items-center justify-center shadow-lg shadow-[rgba(10,108,255,0.3)] text-white">
                      <BarChart3 size={24} />
                    </div>
                  </div>

                  <div className="relative">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                      <div className="w-full border-t border-[rgba(10,108,255,0.1)] border-dashed" />
                      <div className="w-full border-t border-[rgba(10,108,255,0.1)] border-dashed" />
                      <div className="w-full border-t border-[rgba(10,108,255,0.1)] border-dashed" />
                      <div className="w-full border-t border-[rgba(10,108,255,0.1)] border-dashed" />
                    </div>

                    <div className="flex items-end gap-3.5 h-[240px] relative z-10 pt-4">
                      {[35, 42, 38, 55, 48, 65, 60, 85, 80, 100].map((h, i) => (
                        <div key={i} className="group flex-1 relative h-full flex items-end">
                          <div 
                            className={\`w-full rounded-t-xl transition-all duration-700 ease-out \${i >= 7 ? 'bg-gradient-to-t from-[var(--color-primary)] to-[var(--color-primary-light)] shadow-[0_8px_24px_-6px_rgba(10,108,255,0.4)] group-hover:scale-y-[1.05] origin-bottom' : 'bg-[var(--color-bg-alt)] border border-[rgba(10,108,255,0.05)] border-b-0 group-hover:bg-[rgba(10,108,255,0.05)]'}\`} 
                            style={{ height: \`\${h}%\` }}
                          >
                            {i >= 7 && (
                              <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-y-2 bg-[var(--color-text)] text-white text-[12px] font-bold px-3 py-1.5 rounded-lg shadow-xl pointer-events-none whitespace-nowrap z-20">
                                {h}%
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[var(--color-text)]" />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-[rgba(10,108,255,0.08)] flex items-center justify-between">
                    <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[var(--color-bg)] border border-[rgba(10,108,255,0.05)]">
                      <div className="size-2.5 rounded-full bg-[var(--color-text-muted)] opacity-50" />
                      <span className="text-[12px] font-bold text-[var(--color-text-secondary)]">Projeção Inicial</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[rgba(10,108,255,0.08)] border border-[rgba(10,108,255,0.15)]">
                      <div className="size-2.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_rgba(10,108,255,0.8)]" />
                      <span className="text-[12px] font-bold text-[var(--color-primary)]">Entrega Ocean</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============ PROCESSO ============ */}
        <section className="py-32 px-6 bg-[var(--color-bg)] relative overflow-hidden">
           <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(10,108,255,0.2)] to-transparent" />
           
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-24 items-center">
            
            {/* Left Column */}
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(10,108,255,0.08)] border border-[rgba(10,108,255,0.1)] text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 self-start">
                <Compass size={14} />
                <span>O Método</span>
              </div>

              <h2 className="font-display font-bold tracking-tight leading-[1.1] text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--color-text)] mb-6">
                Quatro fases, <br/><span className="text-gradient">zero suposições.</span>
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[var(--color-text-secondary)]">
                A ordem importa: cada fase valida a seguinte. Construímos arquiteturas robustas baseadas em dados, garantindo que o investimento se traduz em performance real.
              </p>
            </div>

            {/* Right Column: Timeline */}
            <div className="relative pl-6 sm:pl-10">
              {/* Animated Glowing Line */}
              <div className="absolute left-[2.4rem] sm:left-[3.4rem] top-6 bottom-6 w-[2px] bg-[rgba(10,108,255,0.1)] rounded-full overflow-hidden">
                 <div className="w-full h-1/3 bg-gradient-to-b from-transparent via-[var(--color-primary)] to-transparent animate-fill-bar rounded-full" />
              </div>
              
              <div className="flex flex-col gap-8">
                {[
                  { icon: Search, phase: 'Fase 01', title: 'Descoberta e Estratégia', desc: 'Levantamento dos requisitos técnicos, do mercado e do comportamento do utilizador final.' },
                  { icon: PenTool, phase: 'Fase 02', title: 'Arquitetura e UX/UI', desc: 'Wireframes e jornada validados antes de qualquer decisão visual definitiva.' },
                  { icon: Code2, phase: 'Fase 03', title: 'Engenharia e Código', desc: 'Desenvolvimento modular e documentado, com revisões marcadas ao longo do caminho.' },
                  { icon: Rocket, phase: 'Fase 04', title: 'Lançamento e Tração', desc: 'Deploy controlado, verificação de performance e transferência de conhecimento à equipa.' },
                ].map((step, idx) => (
                  <div key={step.phase} className="group relative flex gap-6 sm:gap-8 items-start">
                    <div className="relative z-10 shrink-0 size-14 rounded-2xl bg-white border border-[rgba(10,108,255,0.15)] shadow-[0_4px_12px_rgba(10,108,255,0.08)] flex items-center justify-center group-hover:scale-110 group-hover:border-[var(--color-primary)] group-hover:shadow-[0_8px_20px_rgba(10,108,255,0.2)] transition-all duration-300">
                      <step.icon size={22} className="text-[var(--color-primary)]" strokeWidth={2} />
                    </div>
                    <div className="pt-1.5 p-6 rounded-3xl bg-white border border-transparent group-hover:border-[rgba(10,108,255,0.1)] group-hover:shadow-[0_12px_40px_rgba(11,21,50,0.04)] transition-all duration-300 flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">{step.phase}</div>
                      <h3 className="text-[18px] font-bold mb-2 text-[var(--color-text)]">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[var(--color-text-muted)]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ ENTREGÁVEIS ============ */}
        {deliverables.length > 0 && (
          <section className="py-32 px-6 bg-[var(--color-bg-alt)] border-y border-[rgba(10,108,255,0.05)] overflow-hidden relative">
             <div className="absolute top-0 right-0 w-[60%] h-[80%] bg-[radial-gradient(ellipse_at_top_right,rgba(10,108,255,0.05)_0,transparent_60%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
              {/* Section Header */}
              <div className="mb-20 max-w-2xl text-center mx-auto">
                <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[rgba(10,108,255,0.15)] text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm">
                  <Layers size={14} />
                  <span>Escopo de Entrega</span>
                </div>
                <h2 className="font-display font-bold tracking-tight leading-[1.05] text-3xl sm:text-5xl mb-6 text-[var(--color-text)]">
                  O que o seu negócio <span className="text-gradient">recebe.</span>
                </h2>
                <p className="text-[15px] sm:text-[17px] text-[var(--color-text-secondary)] leading-relaxed">
                  Não entregamos módulos soltos — entregamos um ecossistema coeso que se integra e amplifica a sua operação atual.
                </p>
              </div>

              {/* Main Grid: List Left / Visual Right */}
              <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-stretch">

                {/* Left — Hoverable List */}
                <div className="flex flex-col gap-4">
                  {deliverables.map((item, index) => {
                    const isActive = activeDeliverable === index;
                    return (
                      <button
                        key={item.title}
                        onClick={() => setActiveDeliverable(index)}
                        onMouseEnter={() => setActiveDeliverable(index)}
                        className={\`group relative p-6 sm:p-8 rounded-3xl text-left transition-all duration-500 cursor-pointer outline-none border \${isActive ? 'bg-white border-[rgba(10,108,255,0.2)] shadow-[0_16px_40px_rgba(10,108,255,0.08)] -translate-y-1' : 'bg-transparent border-transparent hover:bg-white/50'}\`}
                      >
                         {/* Active Glow Line */}
                         <div className={\`absolute left-0 top-1/2 -translate-y-1/2 w-1.5 rounded-r-full bg-[var(--color-primary)] transition-all duration-500 \${isActive ? 'h-1/2 opacity-100' : 'h-0 opacity-0'}\`} />

                        <div className="flex items-start gap-5 sm:gap-6">
                           <span
                              className={\`font-display font-black text-[2.5rem] leading-none shrink-0 transition-colors duration-500 \${
                                 isActive ? 'text-transparent bg-clip-text bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]' : 'text-[rgba(10,108,255,0.15)] group-hover:text-[rgba(10,108,255,0.3)]'
                              }\`}
                           >
                              {String(index + 1).padStart(2, '0')}
                           </span>

                           <div className="flex-1 min-w-0 pt-1">
                              <h3
                                 className={\`text-[18px] sm:text-[20px] font-bold tracking-tight mb-2 transition-colors duration-300 \${
                                    isActive ? 'text-[var(--color-text)]' : 'text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)]'
                                 }\`}
                              >
                                 {item.title}
                              </h3>

                              <div
                                 className={\`overflow-hidden transition-all duration-500 ease-in-out \${
                                    isActive ? 'max-h-32 opacity-100 mt-3' : 'max-h-0 opacity-0'
                                 }\`}
                              >
                                 <p className="text-[14px] sm:text-[15px] leading-relaxed text-[var(--color-text-muted)] pr-4">
                                    {item.description}
                                 </p>
                              </div>
                           </div>

                           <div
                              className={\`shrink-0 size-10 rounded-full border flex items-center justify-center transition-all duration-500 mt-1 \${
                                 isActive
                                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-md'
                                    : 'border-[rgba(10,108,255,0.15)] text-[var(--color-primary)] opacity-0 group-hover:opacity-100'
                              }\`}
                           >
                              <ArrowRight size={18} className={\`transition-transform duration-500 \${isActive ? 'rotate-0' : '-rotate-45'}\`} />
                           </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right — Visual Showcase with Crossfade */}
                <div className="relative lg:sticky lg:top-32 self-start aspect-[4/3] sm:aspect-auto sm:h-[600px] w-full rounded-[2.5rem] bg-white border border-[rgba(10,108,255,0.1)] shadow-[0_32px_80px_-16px_rgba(11,21,50,0.12)] overflow-hidden group">
                  {/* Crossfade image stack */}
                  {deliverables.map((item, index) => {
                    const isActive = activeDeliverable === index;
                    return (
                      <div
                        key={item.title}
                        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                        style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 10 : 1 }}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className={\`w-full h-full object-cover transition-transform duration-[20s] ease-out \${isActive ? 'scale-110' : 'scale-100'}\`}
                          />
                        ) : (
                          <div
                            className="w-full h-full flex flex-col items-center justify-center gap-6 relative overflow-hidden bg-gradient-to-br from-[var(--color-bg)] to-[var(--color-bg-alt)]"
                          >
                            <div
                              className="absolute inset-0 opacity-[0.05]"
                              style={{
                                backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)',
                                backgroundSize: '30px 30px',
                              }}
                            />
                            <div className="relative z-10 text-center space-y-6">
                              <div className="size-24 mx-auto rounded-3xl bg-white border border-[rgba(10,108,255,0.1)] shadow-[0_12px_30px_rgba(10,108,255,0.15)] text-[var(--color-primary)] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700">
                                <service.icon size={42} strokeWidth={1.5} />
                              </div>
                              <div>
                                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] mb-2">
                                  Módulo {String(index + 1).padStart(2, '0')}
                                </p>
                                <p className="text-2xl font-extrabold text-[var(--color-text)] tracking-tight px-8">{item.title}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Bottom overlay with item info */}
                        {item.image && (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--color-bg-dark)] via-[rgba(7,13,31,0.6)] to-transparent p-8 pt-24 text-white">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary-light)] mb-2">
                              Módulo {String(index + 1).padStart(2, '0')}
                            </p>
                            <h3 className="text-2xl font-bold tracking-tight">{item.title}</h3>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Progress lines */}
                  <div className="absolute top-6 inset-x-6 z-20 flex items-center gap-2">
                    {deliverables.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveDeliverable(index)}
                        className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden cursor-pointer backdrop-blur-md"
                      >
                         <div className={\`h-full bg-white transition-all duration-500 \${activeDeliverable === index ? 'w-full' : activeDeliverable > index ? 'w-full opacity-50' : 'w-0'}\`} />
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ============ PREÇOS ============ */}
        <section className="py-32 px-6 bg-white relative overflow-hidden" id="planos">
           {/* Abstract Glows */}
           <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--color-primary)] rounded-[100%] blur-[150px] opacity-[0.08] pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(10,108,255,0.08)] border border-[rgba(10,108,255,0.1)] text-[var(--color-primary)] text-[11px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm">
                 <Rocket size={14} />
                 Investimento
              </div>
              <h2 className="font-display font-bold tracking-tight leading-[1.05] text-3xl sm:text-5xl text-[var(--color-text)] mb-6">
                Transparência de ponta a ponta.
              </h2>
              <p className="text-[15px] sm:text-[17px] text-[var(--color-text-secondary)] leading-relaxed">
                Estruturas desenhadas para a maturidade atual da sua operação — sem custos ocultos, com foco em ROI.
              </p>
            </div>

            <div
              className={\`grid gap-8 justify-center items-stretch \${
                service.pricing.length === 1
                  ? 'max-w-md mx-auto grid-cols-1'
                  : service.pricing.length === 2
                  ? 'max-w-4xl mx-auto md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }\`}
            >
              {service.pricing.map((plan) => (
                <article
                  key={plan.name}
                  className={\`relative flex flex-col rounded-[2rem] p-10 bg-white transition-all duration-500 \${
                    plan.highlight
                      ? 'border-2 border-[var(--color-primary)] shadow-[0_24px_80px_-16px_rgba(10,108,255,0.25)] lg:-translate-y-4 relative z-10'
                      : 'border border-[rgba(10,108,255,0.1)] hover:border-[rgba(10,108,255,0.3)] hover:shadow-[0_16px_40px_rgba(11,21,50,0.06)]'
                  }\`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[var(--color-primary)] text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg shadow-[rgba(10,108,255,0.3)] flex items-center gap-2 whitespace-nowrap">
                      <Sparkles size={12} />
                      Mais Escolhido
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-bold text-[var(--color-text)] mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                       {plan.period}
                    </p>

                    <div className="py-8 my-8 border-y border-[rgba(10,108,255,0.08)]">
                      {plan.price === 'Sob Consulta' ? (
                        <div className="text-3xl font-display font-bold text-[var(--color-text)]">
                          Projeto à Medida
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-2">
                          <span className="text-[16px] text-[var(--color-text-secondary)] font-bold">MZN</span>
                          <span className="font-display text-[2.75rem] leading-none font-extrabold text-[var(--color-text)] tracking-tight">
                            {plan.price}
                          </span>
                        </div>
                      )}
                    </div>

                    <ul className="flex flex-col gap-5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-4 text-[14.5px] text-[var(--color-text-secondary)] font-medium">
                          <div className="shrink-0 size-6 rounded-full bg-[rgba(10,108,255,0.08)] flex items-center justify-center mt-0.5">
                             <Check size={14} className="text-[var(--color-primary)]" strokeWidth={3} />
                          </div>
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className={\`mt-12 w-full py-4 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 transition-all duration-300 outline-none \${
                      plan.highlight
                        ? 'button--primary shadow-lg shadow-[rgba(10,108,255,0.3)] hover:-translate-y-1'
                        : 'bg-white border-2 border-[rgba(10,108,255,0.15)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[rgba(10,108,255,0.04)]'
                    }\`}
                    onClick={openContact}
                  >
                    {plan.cta}
                    <ArrowRight size={16} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA FINAL ============ */}
        <section className="py-32 px-6 bg-[var(--color-bg)]">
          <div className="max-w-5xl mx-auto relative rounded-[3rem] p-12 sm:p-20 text-center overflow-hidden border border-white/50 shadow-[0_24px_80px_rgba(10,108,255,0.12)]">
            {/* Awesome Background for CTA */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary-dark)] to-[#001A4D]" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] opacity-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-secondary)] rounded-full blur-[120px] opacity-20 pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-8 backdrop-blur-md">
                 <Rocket size={14} />
                 Próximo Passo
              </div>
              <h2 className="font-display font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-6xl text-white mb-8">
                Pronto para <br/> escalar a operação?
              </h2>
              <p className="text-[16px] sm:text-[18px] leading-relaxed text-white/80 mb-12 max-w-xl mx-auto">
                Agende uma sessão estratégica gratuita. Avaliamos o seu cenário atual e desenhamos o roadmap exato para o próximo nível.
              </p>
              
              <button
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-white text-[var(--color-primary-dark)] font-bold text-[16px] shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.3)] transform hover:-translate-y-1 transition-all duration-300 outline-none"
                onClick={openContact}
              >
                <Zap size={20} className="text-[var(--color-gold)]" fill="currentColor" />
                Falar com um Especialista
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
`;

fs.writeFileSync('components/ServiceDetail.tsx', code);
console.log('Successfully completely redesigned ServiceDetail.tsx with a premium Vercel/Linear style!');
