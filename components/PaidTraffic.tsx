
import React from 'react';

const PaidTraffic: React.FC = () => {
  return (
    <section id="trafego" className="py-32 px-6 relative overflow-hidden bg-dark border-b border-white/5">
      <div className="absolute -top-24 -left-24 size-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="order-2 lg:order-1 relative group">
          <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-20 animate-glow"></div>
          <div className="relative glass-card rounded-[3rem] p-4 overflow-hidden">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-card relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&w=800&q=80"
                className="w-full h-full object-cover opacity-60 hover-reveal-image"
                alt="Paid Traffic Analytics"
              />
              <div className="absolute inset-0 p-10 flex flex-col justify-end bg-gradient-to-t from-dark/90 via-transparent to-transparent">
                <div className="glass-card p-8 rounded-3xl border border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Custo por Lead (CPL)</span>
                    <span className="text-secondary font-black text-lg">-24.8%</span>
                  </div>
                  <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary w-3/4 rounded-full shadow-[0_0_15px_rgba(0,102,255,0.5)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 animate-slide-up">
          <div className="inline-flex px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10 backdrop-blur-md">
            Ads Performance
          </div>
          <h2 className="text-5xl lg:text-8xl font-black mb-10 leading-[0.9] tracking-tighter text-legendary">
            TRÁFEGO QUE <br /><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">GERA LUCRO.</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed font-light">
            Esqueça as métricas de vaidade. Nós focamos em <span className="text-white">escala real</span> através de Meta Ads, Google Ads e TikTok Ads, utilizando modelos de atribuição proprietários.
          </p>

          <div className="grid grid-cols-2 gap-8">
            {[
              { title: 'Escala Vertical', desc: 'Aumento agressivo sem perda de ROI.', icon: 'trending_up' },
              { title: 'Retargeting 360', desc: 'Cercamos seu cliente em todos os canais.', icon: 'refresh' },
              { title: 'Análise de Dados', desc: 'Decisões baseadas em números reais.', icon: 'analytics' },
              { title: 'Copywriting Ads', desc: 'Textos que vendem no primeiro clique.', icon: 'edit_note' }
            ].map((item, i) => (
              <div key={i} className="group/item relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/10 to-transparent blur-lg opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary text-xl scale-90 group-hover/item:scale-110 transition-transform">{item.icon}</span>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white group-hover/item:text-primary transition-colors">{item.title}</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaidTraffic;
