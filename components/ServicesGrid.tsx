import React from 'react';

const services = [
  {
    icon: 'search_insights',
    title: 'Arquitetura SEO',
    desc: 'Estruturação de dados e semântica avançada para dominar a primeira página do Google.',
    features: ['Structured Data (JSON-LD)', 'Otimização Core Vitals', 'HTML5 Semântico'],
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: 'phone_iphone',
    title: 'Precisão Mobile',
    desc: 'Sites que parecem apps nativos. Performance ultra-rápida e experiência de toque otimizada.',
    features: ['Progressive Web Apps', 'Layouts Adaptativos', 'UI Touch-Ready'],
    popular: true,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: 'cloud_done',
    title: 'Cloud Gerenciada',
    desc: 'Hospedagem de elite com segurança WAF e rede CDN global integrada para latência zero.',
    features: ['Segurança SSL & WAF', 'Backup Diário Automático', 'Monitoramento 24/7'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
  }
];

const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-dark/50 border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 size-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter text-legendary">Soluções que Escalam</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">Tecnologia avançada para instituições que não aceitam o comum e buscam resultados tangíveis no mundo digital.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`group glass-card p-0 rounded-[2.5rem] overflow-hidden flex flex-col h-full transform transition-all duration-500`}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-60 hover-reveal-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>

                <div className="absolute top-6 left-6 size-14 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>

                {service.popular && (
                  <div className="absolute top-6 right-6">
                    <span className="px-4 py-1.5 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">Popular</span>
                  </div>
                )}
              </div>

              <div className="p-10 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-8 flex-grow">{service.desc}</p>

                <ul className="space-y-4 pt-6 border-t border-white/5">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="material-symbols-outlined text-primary/60 text-lg">check_circle</span>
                      <span className="font-light">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;