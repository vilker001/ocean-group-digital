import React from 'react';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Rocket,
  Play,
  Code2,
  Trophy,
  Shield,
  Triangle,
  Waves,
  FlaskConical,
  Target,
} from 'lucide-react';
import Button from './ui/Button';

interface HeroProps {
  onSimulateClick: () => void;
}

const statsItems = [
  { value: '50+', label: 'Projetos entregues\ncom sucesso', icon: Users },
  { value: '15+', label: 'Tecnologias\nutilizadas', icon: Code2 },
  { value: '98%', label: 'Satisfação dos\nclientes', icon: Trophy },
  { value: '4+', label: 'Anos de experiência\nno mercado', icon: TrendingUp },
];

const partnerLogos = [
  { name: 'Services4you', icon: Shield, color: '#0A6CFF' },
  { name: 'Namaste Universe', icon: Triangle, color: '#0A6CFF', rotate: 90 },
  { name: 'AKAM Capital Partners', icon: Waves, color: '#0A6CFF' },
  { name: 'Thunder Graphics', icon: FlaskConical, color: '#A855F7' },
  { name: '01-Capital Corp', icon: Target, color: '#00C2B3' },
];

const Hero: React.FC<HeroProps> = ({ onSimulateClick }) => {
  return (
    <section className="relative flex flex-col overflow-hidden bg-[#F7F9FF] min-h-screen lg:h-screen lg:min-h-[750px]">

      {/* ── Background glow visual elements ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute -top-[15%] -right-[10%] w-[700px] md:w-[1000px] h-[700px] md:h-[1000px] rounded-full blur-[180px]"
          style={{ background: 'radial-gradient(circle, rgba(10,108,255,0.12) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(22,119,255,0.08) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(0,194,179,0.06) 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(10,108,255,0.35) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Main content grid ── */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 items-center flex-grow w-full" style={{ paddingTop: '88px', paddingBottom: '16px' }}>

        {/* ── Left Column: Text & CTA ── */}
        <div className="flex flex-col items-start text-left animate-slide-up relative z-20">

          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-4 border"
            style={{
              background: 'rgba(10,108,255,0.06)',
              borderColor: 'rgba(10,108,255,0.18)',
            }}
          >
            <Sparkles size={13} className="text-[#0A6CFF] animate-pulse" />
            <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.15em] text-[#0A6CFF]">
              Engenharia & Design de Conversão Digital
            </span>
          </div>

          <h1 className="font-extrabold leading-[1.08] mb-4 tracking-tight text-[#0B1532] font-display" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.5rem)' }}>
            Criamos websites e
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0052CC] to-[#1677FF]">
              sistemas de alta conversão
            </span>
            <br />
            para escalar o seu negócio<span className="text-[#0A6CFF]">.</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#2D3F5F] font-normal mb-6 leading-relaxed max-w-lg">
            Desenvolvemos plataformas web, automação e estratégias de tráfego que transformam visitantes em clientes recorrentes e aceleram o seu crescimento comercial.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Button
              onClick={onSimulateClick}
              className="rounded-[14px] px-6 py-3.5 text-sm font-bold tracking-normal normal-case flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
              style={{
                minHeight: '48px',
                background: 'linear-gradient(135deg, #0052CC, #1677FF)',
                boxShadow: '0 12px 28px rgba(10,108,255,0.32)',
              }}
            >
              <Rocket size={16} className="text-white shrink-0" />
              Solicitar Diagnóstico Gratuito
              <ArrowRight size={16} className="text-white shrink-0 ml-0.5" />
            </Button>

            <button
              onClick={() => {
                const element = document.getElementById('ecossistema');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-[14px] px-5 py-3 text-sm font-semibold text-[#2D3F5F] hover:text-[#0A6CFF] border border-slate-200/80 bg-white/80 hover:bg-white transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A6CFF]"
              style={{ minHeight: '48px' }}
            >
              <span className="flex items-center justify-center border border-slate-200 rounded-full p-1 bg-slate-50 text-[#0A6CFF] shrink-0">
                <Play size={10} className="fill-[#0A6CFF] text-[#0A6CFF] ml-0.5" />
              </span>
              Ver Projetos
            </button>
          </div>

          <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-200/60 w-full">
            <div className="flex items-center gap-1 text-amber-400 text-sm">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <span className="text-xs font-bold text-[#0B1532]">5.0/5</span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-[#5B6F8C] font-medium">
              +50 projetos de alta performance entregues
            </span>
          </div>

        </div>

        {/* ── Right Column: Sua imagem/foto real ── */}
        <div className="relative w-full flex justify-center lg:justify-end items-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="relative w-full max-w-[700px] mx-auto lg:mr-0 z-10" style={{ aspectRatio: '1.15' }}>
            {/* Ambient glow container (mantido) */}
            <div
              className="absolute w-[120%] h-[120%] -top-[10%] -left-[10%] rounded-full blur-[90px] pointer-events-none z-0"
              style={{ background: 'radial-gradient(circle, rgba(10,108,255,0.08) 0%, transparent 70%)' }}
            />

            {/* ── Elemento decorativo 3D giratório ── */}
            <div
              aria-hidden="true"
              className="hero-3d-deco"
              style={{
                top: '50%',
                left: '50%',
                marginTop: '-170px',
                marginLeft: '-170px',
              }}
            />

            {/*
              AQUI ENTRA A TUA FOTO.
              O ficheiro está em: public/assets/hero-devices.png
              Ficheiros dentro de "public" NÃO se importam com import —
              usa-se sempre o caminho direto a partir da raiz, como abaixo.
            */}
            <img
              src="/assets/hero.png"
              alt="Pré-visualização de projetos desenvolvidos pela Ocean Group"
              className="relative z-10 w-full h-full object-contain"
              style={{ border: 'none', outline: 'none', boxShadow: 'none' }}
            />
          </div>
        </div>


      </div>

      {/* ── Bottom Section: Stats & Partners Row ── */}
      <div className="w-full relative z-10 border-t border-slate-200/50 bg-[#F7F9FF]" style={{ padding: '16px 0' }}>
        <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-7 w-full lg:w-auto">
            {statsItems.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center justify-center size-8 rounded-full bg-[#EBF3FF] text-[#0A6CFF] shrink-0">
                    <Icon size={15} className="stroke-[2.5]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm md:text-base font-black text-[#0B1532] leading-tight">
                      {stat.value}
                    </span>
                    <span className="text-[8px] md:text-[10px] font-bold text-slate-500 leading-tight whitespace-pre-line">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:block w-[1px] h-8 bg-slate-200/80 shrink-0" />

          <div className="hidden lg:block w-[1px] h-8 bg-slate-200/80 shrink-0" />

          <div className="hidden lg:block w-[1px] h-8 bg-slate-200/80 shrink-0" />

          <div className="mx-auto flex flex-col items-center gap-2 w-full lg:w-auto">
            <span className="text-center text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.12em] leading-none">
              Empresas que confiam na nossa tecnologia
            </span>
            <div className="flex flex-nowrap items-center justify-center gap-x-5 gap-y-1.5 text-slate-400 overflow-x-auto max-w-full">
              {partnerLogos.map((partner, i) => {
                const Icon = partner.icon;
                return (
                  <div key={i} className="flex items-center gap-1 opacity-90 hover:opacity-100 transition-opacity shrink-0">
                    <Icon
                      size={13}
                      style={{ color: partner.color, transform: partner.rotate ? `rotate(${partner.rotate}deg)` : 'none' }}
                    />
                    <span className="text-[10px] md:text-[11px] font-bold tracking-tight text-[#0B1532] whitespace-nowrap">
                      {partner.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Hero;