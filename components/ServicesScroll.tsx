import React, { useState } from 'react';

const services = [
    {
        id: 'websites',
        title: 'Websites Soberanos',
        shortDesc: 'Arquitetura de conversão premium para marcas que buscam o topo.',
        icon: 'devices',
        color: 'from-blue-600 to-blue-400',
        details: 'Não criamos apenas sites; construímos plataformas de alta performance onde a estética encontra a estratégia. Projetos desenhados para capturar a atenção e gerar resultados reais.',
        features: ['Design Minimalista', 'Performance Extrema', 'SEO Avançado'],
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'ads',
        title: 'Gestão de Tráfego',
        shortDesc: 'Escalabilidade real com foco total em ROI exponencial.',
        icon: 'ads_click',
        color: 'from-cyan-500 to-blue-500',
        details: 'Domine as buscas e as redes sociais. Nossa gestão de tráfego é focada em dados e conversão, garantindo que cada centavo investido retorne em lucro para sua empresa.',
        features: ['Google Ads', 'Meta Ads', 'Data Intelligence'],
        img: 'https://images.unsplash.com/photo-1551288049-bbdac8626ad1?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'ia',
        title: 'Automação & IA',
        shortDesc: 'Sua empresa operando 24/7 com inteligência soberana.',
        icon: 'smart_toy',
        color: 'from-blue-700 to-blue-500',
        details: 'Implementamos Agentes de IA que atendem, agendam e vendem. Liberte-se das tarefas repetitivas e foque no que realmente importa: a gestão do seu império.',
        features: ['Chatbots 24/7', 'Workflows de IA', 'Integração CRM'],
        img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'content',
        title: 'Produção de Conteúdo',
        shortDesc: 'Narrativas magnéticas que dominam o algoritmo.',
        icon: 'movie',
        color: 'from-blue-700 to-cyan-500',
        details: 'Vídeos curtos e produções de elite que forçam o público a parar o scroll. Criamos o desejo de compra através de autoridade visual e storytelling de impacto.',
        features: ['Short-form Content', 'Storytelling', 'Elite Editing'],
        img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80'
    }
];

const ServicesScroll: React.FC = () => {
    const [selected, setSelected] = useState<typeof services[0] | null>(null);

    return (
        <section id="servicos" className="py-32 bg-dark relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-4xl">
                        <h2 className="text-primary font-black uppercase tracking-[0.6em] text-[10px] mb-8 animate-reveal">Ocean Solutions</h2>
                        <h3 className="text-6xl md:text-[8rem] font-black leading-[0.85] tracking-tighter text-white mb-10 animate-reveal" style={{ animationDelay: '0.1s' }}>
                            DOMINATE <br />
                            <span className="text-legendary italic">THE MARKET.</span>
                        </h3>
                    </div>
                    <div className="flex gap-4 mb-4">
                        <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">Arraste para explorar</span>
                        <span className="material-symbols-outlined text-primary animate-pulse">arrow_forward</span>
                    </div>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="flex gap-8 overflow-x-auto pb-12 hide-scrollbar snap-x snap-mandatory">
                    {services.map((service, i) => (
                        <div
                            key={service.id}
                            className="min-w-[350px] md:min-w-[450px] snap-start"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div
                                className="group master-card rounded-[3rem] p-10 h-full flex flex-col justify-between cursor-pointer border-white/5 bg-white/[0.02]"
                                onClick={() => setSelected(service)}
                            >
                                <div>
                                    <div className={`size-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-10 shadow-lg shadow-blue-500/20`}>
                                        <span className="material-symbols-outlined text-4xl">{service.icon}</span>
                                    </div>
                                    <h4 className="text-3xl font-black text-white mb-6 group-hover:text-primary transition-colors">{service.title}</h4>
                                    <p className="text-slate-400 font-light leading-relaxed mb-8">{service.shortDesc}</p>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-primary text-[10px] font-black uppercase tracking-widest">Ver Detalhes</span>
                                    <div className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:border-primary transition-all">
                                        <span className="material-symbols-outlined text-sm">add</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail Modal/Overlay */}
            {selected && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark/90 backdrop-blur-2xl animate-in fade-in duration-300">
                    <div className="max-w-5xl w-full master-card rounded-[4rem] overflow-hidden flex flex-col md:flex-row relative">
                        <button
                            onClick={() => setSelected(null)}
                            className="absolute top-8 right-8 size-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 z-50 transition-all font-black"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>

                        <div className="w-full md:w-1/2 h-[300px] md:h-auto overflow-hidden">
                            <img src={selected.img} className="w-full h-full object-cover" alt={selected.title} />
                        </div>

                        <div className="p-10 md:p-16 w-full md:w-1/2 flex flex-col justify-center">
                            <div className={`size-14 rounded-2xl bg-gradient-to-br ${selected.color} flex items-center justify-center text-white mb-10`}>
                                <span className="material-symbols-outlined text-3xl">{selected.icon}</span>
                            </div>
                            <h3 className="text-4xl font-black text-white mb-6">{selected.title}</h3>
                            <p className="text-slate-400 text-lg font-light leading-relaxed mb-10">{selected.details}</p>

                            <div className="space-y-4 mb-10">
                                {selected.features.map(f => (
                                    <div key={f} className="flex items-center gap-4 text-white font-medium italic">
                                        <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,102,255,1)]"></span>
                                        {f}
                                    </div>
                                ))}
                            </div>

                            <button className="w-full py-6 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl shadow-blue-500/20 active:scale-95 transition-all">
                                SOLICITAR PROPOSTA
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ServicesScroll;
