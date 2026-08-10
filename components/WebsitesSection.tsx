import React from 'react';

const WebsitesSection: React.FC = () => {
  return (
    <section id="websites" className="py-32 px-6 bg-[#f8f9fa] relative overflow-hidden">
      {/* Studio Lighting Effect (Lamp Glow) */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_80%_20%,rgba(0,102,255,0.05),transparent_70%)] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-[#eef2f3] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div className="animate-slide-up">
            <div className="inline-flex px-5 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10">
              Arquitetura de Conversão
            </div>
            <h2 className="text-5xl lg:text-7xl font-black mb-10 tracking-tighter leading-[0.9] text-slate-900">
              O DESIGN QUE <br />
              <span className="text-primary italic">CONVERTE E IMPACTA.</span>
            </h2>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed font-light">
              Não criamos apenas sites; construímos <span className="text-slate-900 font-medium">plataformas de alta performance</span> onde a estética encontra a estratégia. Projetos desenhados para capturar a atenção e gerar resultados reais.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Excelência Visual', desc: 'Design minimalista e sofisticado que posiciona sua marca no topo do mercado.', icon: 'grid_view' },
                { title: 'Performance Extrema', desc: 'Velocidade de carregamento e otimização total para máxima conversão.', icon: 'speed' },
                { title: 'Experiência Multi-Dispositivo', desc: 'Sua marca impecável em desktop, tablet e mobile.', icon: 'devices' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group/item">
                  <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary transition-all group-hover/item:bg-primary group-hover/item:text-white">
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm tracking-wide">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-light mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Professional Desk Setup Mockup */}
            <div className="relative h-[600px] w-full flex items-end justify-center perspective-1000">

              {/* iMac / Monitor (Background Left) */}
              <div className="absolute left-0 bottom-[15%] w-[85%] z-0 transform group">
                <div className="relative rounded-t-3xl border-[20px] border-[#222] bg-[#222] shadow-[0_40px_80px_rgba(0,0,0,0.1)] overflow-hidden">
                  <div className="aspect-[16/10] bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      alt="Desktop UI"
                    />
                  </div>
                </div>
                {/* iMac Stand */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-8 bg-gradient-to-b from-[#ccc] to-[#999] rounded-b-xl shadow-lg"></div>
              </div>

              {/* MacBook (Foreground Center) */}
              <div className="absolute left-[10%] bottom-0 w-[70%] z-20 group">
                <div className="relative rounded-t-xl border-[8px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_30px_60px_rgba(0,0,0,0.2)] overflow-hidden">
                  <div className="aspect-[16/10] bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      alt="Laptop UI"
                    />
                  </div>
                </div>
                {/* MacBook Base */}
                <div className="h-4 bg-gradient-to-b from-[#333] to-[#111] rounded-b-xl shadow-xl w-[104%] -ml-[2%] relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/20 rounded-full"></div>
                </div>
              </div>

              {/* iPhone (Foreground Right) */}
              <div className="absolute right-[-5%] bottom-4 w-[24%] z-30 group">
                <div className="relative aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_20px_40px_rgba(0,0,0,0.3)] overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#1a1a1a] rounded-b-2xl z-40"></div>
                  <img
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt="Mobile UI"
                  />
                </div>
              </div>

              {/* Desk Props - Lamp (CSS Based) */}
              <div className="absolute -top-10 -right-20 w-64 h-64 pointer-events-none opacity-40">
                <div className="relative w-full h-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-[200px] text-slate-300 -rotate-45">tungsten</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebsitesSection;
