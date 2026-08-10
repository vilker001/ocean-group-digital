
import React from 'react';

const ContentProduction: React.FC = () => {
  return (
    <section id="conteudo" className="py-32 px-6 bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 size-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10 backdrop-blur-md">
              Gestão Magnética de Mídia
            </div>
            <h2 className="text-5xl lg:text-8xl font-black mb-10 tracking-tighter leading-[0.9] text-legendary">
              CONTEÚDO QUE <br />DOMINA O <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent italic">ALGORITMO.</span>
            </h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed font-light">
              Postar por postar é queimar dinheiro. Resolvemos a dor do <span className="text-white font-medium italic">silêncio digital</span> com narrativas virais e produção de elite que forçam seu público a parar o scroll e começar a desejar sua marca.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Retenção Absoluta', desc: 'Vídeos curtos de elite (Reels/TikTok) desenhados para transformar segundos em desejo de compra real.', icon: 'play_circle' },
                { title: 'Gestão de Mídia Soberana', desc: 'Sua marca sempre no topo e irrelevante para a concorrência. Nós cuidamos de tudo para você focar em expandir.', icon: 'auto_graph' },
                { title: 'Posicionamento Premium', desc: 'Construção de uma identidade visual que exala excelência e torna o fechamento de vendas natural.', icon: 'workspace_premium' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start p-8 rounded-[2.5rem] glass-card group/item transition-all hover:border-primary/50">
                  <div className="size-14 shrink-0 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-all duration-500">
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-2xl mb-2 text-white group-hover/item:text-primary transition-colors tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group/main">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-8">
                <div className="aspect-[9/16] rounded-[3.5rem] glass-card overflow-hidden relative group border-white/10 shadow-2xl">
                  <img
                    src="/assets/content-impact-1.png"
                    className="w-full h-full object-cover opacity-70 hover-reveal-image"
                    alt="Elite Production"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent"></div>
                </div>
                <div className="aspect-square rounded-[3.5rem] bg-gradient-to-br from-primary/20 to-accent/5 border border-white/5 animate-pulse relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white/10 text-9xl">video_camera_back</span>
                  </div>
                </div>
              </div>
              <div className="space-y-8 pt-20">
                <div className="aspect-square rounded-[3.5rem] bg-gradient-to-tr from-accent/20 to-primary/5 border border-white/5 animate-pulse delay-700 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white/10 text-9xl">bolt</span>
                  </div>
                </div>
                <div className="aspect-[9/16] rounded-[3.5rem] glass-card overflow-hidden relative group border-white/10 shadow-2xl">
                  <img
                    src="/assets/content-impact-2.png"
                    className="w-full h-full object-cover opacity-70 hover-reveal-image"
                    alt="Viral Content"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentProduction;
