const fs = require('fs');
let code = fs.readFileSync('components/ServiceDetail.tsx', 'utf-8');

// Update imports to include BarChart3
if (!code.includes('BarChart3')) {
  code = code.replace(/import \{([\s\S]*?)\} from 'lucide-react';/, (match, p1) => {
    return `import {${p1}  BarChart3,\n} from 'lucide-react';`;
  });
}

// 1. Re-write Hero Section
const heroStart = code.indexOf('{/* ============ HERO ============ */}');
const heroEnd = code.indexOf('</section>', heroStart) + '</section>'.length;

const newHero = `{/* ============ HERO ============ */}
        <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-white">
          {/* Soft Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-b from-[#0A6CFF]/10 to-transparent blur-[100px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
            
            {/* Left: Copy */}
            <div className="flex flex-col items-start bp-reveal">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A6CFF]/10 border border-[#0A6CFF]/20 text-[#0A6CFF] text-[11px] font-bold uppercase tracking-widest mb-6">
                Ref. {refCode}-{String((id || '').length).padStart(2, '0')}
              </div>
              
              <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-[2.8rem] sm:text-5xl lg:text-[4rem] text-[#0B1532] mb-6">
                {service.title}
              </h1>
              
              <p className="text-xl sm:text-2xl text-[#0A6CFF] font-display font-semibold tracking-tight mb-4">
                {service.subtitle}
              </p>
              
              <p className="text-base sm:text-lg text-[#5B6F8C] leading-relaxed max-w-lg mb-10">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#0A6CFF] hover:bg-[#0052CC] text-white font-bold text-[14px] shadow-lg shadow-[#0A6CFF]/30 hover:shadow-[#0A6CFF]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                  onClick={openContact}
                >
                  <Zap size={18} />
                  Solicitar Diagnóstico
                </button>
                <button
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white border border-slate-200 text-[#0B1532] hover:border-[#0A6CFF] hover:bg-slate-50 text-[14px] font-bold transition-all cursor-pointer shadow-sm hover:shadow-md"
                  onClick={scrollToPlans}
                >
                  Ver Investimento
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF]">
                    <Clock3 size={16} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#2D3F5F]">Cronograma definido</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF]">
                    <ShieldCheck size={16} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#2D3F5F]">Suporte incluído</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#0A6CFF]">
                    <Ruler size={16} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#2D3F5F]">Escopo fechado</span>
                </div>
              </div>
            </div>

            {/* Right: Premium Mockup/Image */}
            <div className="relative bp-reveal" style={{ animationDelay: '100ms' }}>
              <div className="relative rounded-[2rem] p-3 bg-white/60 backdrop-blur-2xl border border-white shadow-[0_30px_100px_-24px_rgba(10,108,255,0.25)]">
                <div className="relative rounded-[1.5rem] overflow-hidden bg-slate-100 aspect-[4/3] flex items-center justify-center">
                  {heroImage ? (
                    <img className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out" src={heroImage} alt={service.title} />
                  ) : (
                    <service.icon size={48} className="text-slate-300 relative z-10" />
                  )}
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[1.5rem] pointer-events-none" />
                </div>
              </div>

              {/* Decorative glowing orbs */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#0A6CFF] to-indigo-500 rounded-full blur-3xl opacity-30 -z-10 animate-pulse" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-tr from-[#00C2B3] to-blue-500 rounded-full blur-3xl opacity-20 -z-10" />
            </div>
          </div>
        </section>`;

code = code.substring(0, heroStart) + newHero + code.substring(heroEnd);


// 2. Re-write Solução Section
const solucaoStart = code.indexOf('{/* ============ SOLUÇÃO (benefits) ============ */}');
const solucaoInnerStart = code.indexOf('<section', solucaoStart);
const solucaoInnerEnd = code.indexOf('</section>', solucaoInnerStart) + '</section>'.length;

const newSolucaoInner = `<section className="py-24 px-6 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
              
              {/* Left Column: Benefits */}
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A6CFF] mb-5">
                  <CheckCircle2 size={16} />
                  A Solução Ocean
                </div>
                <h2
                  className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-[2rem] sm:text-[2.5rem] mb-10 max-w-lg"
                  style={{ color: INK }}
                >
                  Arquitetura construída à volta do resultado.
                </h2>

                <div className="flex flex-col gap-4">
                  {service.benefits.map((benefit, i) => (
                    <div key={benefit.title} className="group flex gap-5 p-5 -mx-5 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 transition-all border border-transparent hover:border-slate-100 cursor-default">
                      <div className="shrink-0 size-12 rounded-xl bg-[#EBF3FF] text-[#0A6CFF] flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-[#0A6CFF] group-hover:text-white">
                        <Check size={20} strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="text-base font-bold mb-1.5 transition-colors group-hover:text-[#0A6CFF]" style={{ color: INK }}>
                          {benefit.title}
                        </h3>
                        <p className="text-[14px] leading-relaxed text-[#5B6F8C] max-w-lg">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Premium Glassmorphic Graphic */}
              <div className="relative h-full min-h-[450px] flex items-center justify-center lg:justify-end">
                {/* Background Glows */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#0A6CFF] rounded-full blur-[100px] opacity-10" />
                <div className="absolute top-1/4 right-1/4 w-[250px] h-[250px] bg-[#00C2B3] rounded-full blur-[100px] opacity-10" />

                <div className="relative w-full max-w-[420px] rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_20px_60px_-16px_rgba(10,108,255,0.15)] p-8 overflow-hidden">
                  
                  {/* Subtle top glare */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
                  
                  <div className="flex items-center justify-between mb-10">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[#0A6CFF] mb-1.5">Métrica Chave</div>
                      <div className="text-[22px] font-display font-bold text-[#0B1532] tracking-tight">Performance Real</div>
                    </div>
                    <div className="size-12 rounded-full bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-[#0A6CFF]">
                      <BarChart3 size={20} />
                    </div>
                  </div>

                  <div className="flex items-end gap-2.5 h-[180px]">
                    {[35, 42, 38, 55, 48, 65, 60, 85, 80, 100].map((h, i) => (
                      <div key={i} className="group flex-1 relative h-full flex items-end">
                        <div 
                          className={\`w-full rounded-md transition-all duration-700 ease-out \${i >= 7 ? 'bg-gradient-to-t from-[#0A6CFF] to-[#4090FF] shadow-lg shadow-[#0A6CFF]/30 group-hover:scale-y-105 origin-bottom' : 'bg-slate-200/60 group-hover:bg-slate-300'}\`} 
                          style={{ height: \`\${h}%\` }}
                        >
                          {i >= 7 && (
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0B1532] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg pointer-events-none whitespace-nowrap z-10">
                              {h}%
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200/70 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-2.5 rounded-full bg-slate-200" />
                      <span className="text-[12px] font-semibold text-[#5B6F8C]">Projeção Inicial</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-2.5 rounded-full bg-[#0A6CFF]" />
                      <span className="text-[12px] font-semibold text-[#0B1532]">Entrega Ocean</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>`;

code = code.substring(0, solucaoInnerStart) + newSolucaoInner + code.substring(solucaoInnerEnd);

fs.writeFileSync('components/ServiceDetail.tsx', code);
console.log('Update complete');
