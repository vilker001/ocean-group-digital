
import React from 'react';

const PerformanceStats: React.FC = () => {
  return (
    <section id="performance" className="py-32 px-6 bg-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 animate-slide-up">
          <div>
            <h2 className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6">Métricas Imbatíveis</h2>
            <h3 className="text-5xl lg:text-7xl font-black tracking-tighter text-legendary">PERFORMANCE <br />& VELOCIDADE.</h3>
          </div>
          <div className="glass-card px-10 py-6 rounded-3xl flex items-center gap-8 shadow-2xl border-white/10">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">Google Core Web Vitals Score:</span>
            <div className="flex items-center gap-3">
              <span className="text-4xl font-black text-secondary drop-shadow-[0_0_15px_rgba(31,249,242,0.4)]">99</span>
              <span className="text-slate-600 font-bold text-lg">/100</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Main Card */}
          <div className="md:col-span-2 glass-card rounded-[3.5rem] p-12 flex flex-col justify-between group hover:border-primary/50 transition-all duration-700">
            <div>
              <div className="flex justify-between items-start mb-16">
                <p className="text-slate-400 uppercase text-[10px] font-black tracking-[0.3em]">Infraestrutura de Elite</p>
                <div className="size-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl">dns</span>
                </div>
              </div>
              <h4 className="text-8xl font-black mb-6 tracking-tighter group-hover:text-primary transition-colors">99.9<span className="text-4xl text-white font-light">%</span></h4>
              <p className="text-slate-400 text-lg leading-relaxed max-w-sm font-light">Uptime garantido em rede redundante para latência global próxima de <span className="text-white font-medium italic">zero.</span></p>
            </div>
            <div className="mt-16">
              <div className="flex justify-between text-[10px] mb-4">
                <span className="text-slate-500 font-black uppercase tracking-[0.2em]">Health Status</span>
                <span className="text-secondary font-black tracking-widest">SOBERANO</span>
              </div>
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-[99%] rounded-full shadow-[0_0_20px_rgba(0,102,255,0.6)]"></div>
              </div>
            </div>
          </div>

          {/* Metric 2 */}
          <div className="glass-card rounded-[3.5rem] p-12 flex flex-col items-center justify-center text-center group hover:border-secondary/50 transition-all duration-700">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">LCP (Max)</p>
            <div className="text-7xl font-black text-white mb-6 group-hover:text-secondary transition-colors">0.8<span className="text-3xl text-secondary italic font-light">s</span></div>
            <div className="px-5 py-2 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest border border-secondary/20 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">arrow_downward</span> Top 1% Global
            </div>
          </div>

          {/* Metric 3 */}
          <div className="glass-card rounded-[3.5rem] p-12 flex flex-col items-center justify-center text-center group hover:border-primary/50 transition-all duration-700">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">FID (Avg)</p>
            <div className="text-7xl font-black text-white mb-6 group-hover:text-primary transition-colors">12<span className="text-3xl text-primary italic font-light">ms</span></div>
            <div className="px-5 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">bolt</span> Ultra-Responsivo
            </div>
          </div>

          {/* Global Map Card */}
          <div className="md:col-span-4 glass-card rounded-[4rem] p-16 overflow-hidden relative group border-white/10 mt-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,102,255,0.15),transparent)] opacity-50 transition-opacity"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-24 font-light">
              <div className="flex-1 animate-slide-up">
                <h4 className="text-4xl font-black mb-8 text-legendary tracking-tighter">Entrega Global Instantânea</h4>
                <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-xl">
                  Utilizamos infraestrutura descentralizada distribuída em <span className="text-white">4 continentes</span>, garantindo que seu site carregue em tempo recorde, onde quer que o seu cliente esteja.
                </p>
                <div className="flex flex-wrap gap-5">
                  {['AWS Global Edge', 'Intelligent Routing', 'CDN Soberana'].map(tech => (
                    <div key={tech} className="px-8 py-3 bg-white/5 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:border-primary/30 transition-all whitespace-nowrap">{tech}</div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full h-[350px] bg-dark/60 border border-white/10 rounded-[3rem] overflow-hidden flex items-center justify-center group-hover:scale-[1.02] group-hover:border-primary/30 transition-all duration-1000 relative">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
                  className="w-full h-full object-cover opacity-30 mix-blend-overlay hover-reveal-image"
                  alt="Global Network"
                />
                <div className="absolute size-3 rounded-full bg-secondary shadow-[0_0_20px_rgba(31,249,242,1)] animate-ping"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceStats;
