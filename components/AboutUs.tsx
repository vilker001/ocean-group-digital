
import React, { useEffect, useRef, useCallback } from 'react';
import Logo from './Logo';

/* ── useScrollParallax ────────────────────────────────────────
   Moves the element on the Y axis proportionally to how far
   the viewport center is from the element center.
   speed: pixels of travel per pixel of viewport offset (0.04–0.10)
   No-op on touch/reduced-motion devices.
   ──────────────────────────────────────────────────────────── */
function useScrollParallax(speed: number) {
  const ref = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);

  const onScroll = useCallback(() => {
    // Disable on reduced-motion or touch devices
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none)').matches ||
      window.innerWidth < 768
    ) {
      if (ref.current) ref.current.style.transform = '';
      return;
    }
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const offset = (window.innerHeight / 2 - centerY) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, [speed]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [onScroll]);

  return ref;
}

const AboutUs: React.FC = () => {
  const ref0 = useScrollParallax(0.04);
  const ref1 = useScrollParallax(0.07);
  const ref2 = useScrollParallax(0.10);

  const items = [
    {
      num: '01',
      title: 'Integração Tecnológica',
      text: 'Fundimos tecnologia, automação e criatividade visceral para desenvolver soluções que maximizam o desempenho impossível.',
      ref: ref0,
    },
    {
      num: '02',
      title: 'Crescimento Sustentável',
      text: 'Gerar escala agressiva para marcas que buscam dominar mercados e criar valor real nas suas economias locais.',
      ref: ref1,
    },
    {
      num: '03',
      title: 'Parceria Soberana',
      text: 'Oferecer uma experiência de parceria transparente e orientada a dados, onde cada cliente é tratado como um projeto único de glória.',
      ref: ref2,
    },
  ];

  return (
    <section id="sobre" className="py-32 px-6 bg-dark relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none animate-glow"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">

          <div className="space-y-12 animate-slide-up">
            <div className="flex flex-col">
              <div className="mb-10 group">
                <Logo className="h-28 w-auto" variant="horizontal" theme="dark" white={true} />
                <span className="text-[10px] tracking-[0.5em] font-black text-slate-500 mt-4 block uppercase ml-1">Digital Intelligence Agency</span>
              </div>

              <div className="max-w-lg">
                <div className="inline-flex px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10 backdrop-blur-md">
                  Nossa Essência
                </div>
                <h2 className="text-5xl lg:text-7xl font-black mb-10 uppercase tracking-tighter text-legendary leading-[0.9]">
                  VISÃO <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">&</span> MISSÃO
                </h2>
                <p className="text-xl text-slate-400 leading-relaxed font-light mb-12">
                  Ser o ecossistema criativo mais <span className="text-white">disruptivo</span> de África, impulsionando negócios através da fusão soberana entre estratégia, design de elite e inteligência artificial operacional.
                </p>

                <div className="relative p-10 glass-card rounded-[2.5rem] overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-primary shadow-[0_0_15px_rgba(0,102,255,0.5)]"></div>
                  <span className="material-symbols-outlined absolute -top-4 -right-4 text-7xl text-white/[0.05] rotate-12 group-hover:text-primary transition-colors duration-700">format_quote</span>
                  <p className="italic text-slate-300 text-xl relative z-10 font-light leading-relaxed">
                    "Na Ocean, acreditamos que cada empresa local pode se tornar uma <span className="text-white font-medium">potência digital</span>, desde que tenha a estratégia certa e uma infraestrutura lendária."
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {items.map((item, idx) => (
              <div
                key={idx}
                ref={item.ref}
                className="about-parallax-item group relative glass-card p-10 rounded-[2.5rem] transition-all duration-700 hover:scale-[1.02] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative flex items-center gap-8">
                  <div className="text-6xl font-black text-primary/10 group-hover:text-primary transition-colors select-none leading-none tracking-tighter">
                    {item.num}
                  </div>
                  <div className="relative z-10 flex-grow">
                    <h4 className="text-xl font-black text-white mb-3 uppercase tracking-widest group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-slate-500 font-light leading-relaxed group-hover:text-slate-300 transition-colors">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="mt-32 pt-20 border-t border-white/5 grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-6 animate-slide-up">
            <h4 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tighter">
              Transformamos pequenos negócios em <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">MARCAS DE REFERÊNCIA GLOBAL.</span>
            </h4>
            <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_10px_rgba(0,102,255,0.5)]"></div>
          </div>
          <p className="text-xl text-slate-500 leading-relaxed font-light">
            Combinamos estratégia militar, tecnologia de fronteira e design de alta conversão para criar experiências digitais impactantes que garantem que sua presença digital seja tão soberana quanto sua visão.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
