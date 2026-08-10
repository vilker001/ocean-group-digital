
import React from 'react';

const Strategy: React.FC = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden border-b border-white/5">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none animate-glow"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative animate-slide-up">
          <div className="relative glass-card rounded-[4rem] p-5 overflow-hidden group">
            <div className="aspect-[4/3] w-full rounded-[3rem] bg-dark overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&w=800&q=80"
                className="w-full h-full object-cover opacity-60 hover-reveal-image"
                alt="Data Analysis"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/20 to-transparent flex flex-col justify-end p-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="size-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.8)]"></span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">Análise Heatmap em Tempo Real</span>
                </div>
                <h4 className="text-3xl font-bold text-white mb-4">Engenharia de Atenção</h4>
                <p className="text-slate-400 text-lg font-light leading-relaxed">Monitoramos cada milissegundo de interação para eliminar atritos e maximizar a conversão.</p>
              </div>
            </div>

            {/* Visual Heatmap Overlays */}
            <div className="absolute top-1/4 left-1/3 size-32 bg-red-500/10 blur-3xl rounded-full"></div>
            <div className="absolute bottom-1/3 right-1/4 size-40 bg-orange-500/10 blur-3xl rounded-full"></div>
          </div>
        </div>

        <div>
          <h2 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-8 italic">Metodologia Soberana</h2>
          <h3 className="text-5xl lg:text-7xl font-black mb-12 leading-[0.9] tracking-tighter text-legendary">Estratégia Focada <br /><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent italic">EXCLUSIVAMENTE</span> em ROI.</h3>

          <div className="space-y-10">
            {[
              {
                icon: 'analytics',
                title: 'Integração de Testes A/B',
                desc: 'Não trabalhamos com achismos. Testamos múltiplas variantes para encontrar o layout perfeito para o seu público.'
              },
              {
                icon: 'psychology',
                title: 'Psicologia Comportamental',
                desc: 'Aplicamos gatilhos mentais e hierarquia visual estratégica para guiar o olhar do cliente até o fechamento.'
              },
              {
                icon: 'devices',
                title: 'Interface Mobile-First',
                desc: 'Sites concebidos para o polegar humano. Navegação fluida e intuitiva em qualquer dispositivo.'
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 group">
                <div className="size-20 shrink-0 rounded-[2rem] glass-card flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl">
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:text-white transition-colors">{item.icon}</span>
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strategy;
