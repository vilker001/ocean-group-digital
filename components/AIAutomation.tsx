
import React from 'react';

const AIAutomation: React.FC = () => {
  return (
    <section id="ia" className="py-32 px-6 bg-dark/50 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/20 to-transparent"></div>
      <div className="absolute -bottom-24 -right-24 size-[600px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24 animate-slide-up">
          <div className="inline-flex px-5 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black uppercase tracking-[0.4em] mb-10 backdrop-blur-md">
            IA: Parceiro de Negócios
          </div>
          <h2 className="text-5xl lg:text-8xl font-black mb-10 tracking-tighter leading-[0.9] text-legendary">
            SUA EMPRESA ABERTA <br />
            <span className="bg-gradient-to-r from-secondary via-white to-secondary bg-clip-text text-transparent italic">24H POR DIA.</span>
          </h2>
          <p className="text-xl text-slate-400 text-lg max-w-3xl mx-auto font-light leading-relaxed">
            Implementamos <span className="text-white">Agentes de IA Soberana</span> que esclarecem dúvidas e dão a atenção que seu cliente merece, para que você tenha tempo para <span className="text-white italic">gerir seu negócio.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: 'forum',
              title: 'Atendimento Humanizado',
              desc: 'IA treinada com os dados do seu negócio para responder dúvidas complexas e entregar atenção total ao cliente em segundos, 24/7.',
              img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80'
            },
            {
              icon: 'calendar_month',
              title: 'Agendamento Autônomo',
              desc: 'Seu parceiro digital marca horários e organiza sua agenda automaticamente, sem erros e sem necessidade de interação humana.',
              img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80'
            },
            {
              icon: 'vitals',
              title: 'Liberdade de Gestão',
              desc: 'Elimine as demandas repetitivas. Deixe a IA cuidar da operação enquanto você foca na estratégia e no crescimento do império.',
              img: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=600&q=80'
            }
          ].map((item, i) => (
            <div key={i} className="group glass-card rounded-[3rem] overflow-hidden flex flex-col transform transition-all duration-700">
              <div className="h-56 overflow-hidden relative">
                <img src={item.img} className="w-full h-full object-cover grayscale opacity-50 hover-reveal-image group-hover:grayscale-0 group-hover:opacity-80" alt={item.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"></div>
              </div>
              <div className="p-10 flex-grow flex flex-col">
                <div className="size-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8 group-hover:bg-secondary group-hover:text-dark transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-secondary transition-colors">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIAutomation;
