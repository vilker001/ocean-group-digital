import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, LayoutGrid, Bot, Globe, LayoutDashboard, Headphones, BarChart3, Video } from 'lucide-react';

const services = [
    {
        id: 'social-media',
        title: 'Gestão de Redes Sociais',
        desc: 'Estratégia completa para dominar o feed e engajar sua audiência com conteúdo que converte.',
        icon: LayoutGrid,
        color: '#3B82F6',
        img: 'https://images.unsplash.com/photo-1615494488092-b13b68fe0eb5?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'chatbots',
        title: 'Chatbots de Atendimento',
        desc: 'Automação inteligente com IA para vender e atender 24/7, sem perder oportunidades.',
        icon: Bot,
        color: '#06B6D4',
        img: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'websites',
        title: 'Criação de Websites',
        desc: 'Arquitectura digital focada em conversão, performance e experiência premium.',
        icon: Globe,
        color: '#6366F1',
        img: 'https://images.unsplash.com/photo-1723607816670-a0d0bef487b7?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'apps',
        title: 'Aplicações para Gestão',
        desc: 'Dashboards personalizados e ferramentas sob medida para controle total do negócio.',
        icon: LayoutDashboard,
        color: '#8B5CF6',
        img: 'https://images.unsplash.com/photo-1693943710068-bb1d67ec616e?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'systems',
        title: 'Sistemas de Atendimento',
        desc: 'CRM e pipelines de venda integrados para máxima eficiência e rastreabilidade.',
        icon: Headphones,
        color: '#10B981',
        img: 'https://images.unsplash.com/photo-1599669454515-1b2e0173f302?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'traffic',
        title: 'Tráfego Pago',
        desc: 'Campanhas de alta performance no Google e Meta Ads com ROI previsível.',
        icon: BarChart3,
        color: '#F43F5E',
        img: 'https://images.unsplash.com/photo-1578054041218-5ee0003926dd?w=800&h=1000&fit=crop&q=80'
    },
    {
        id: 'content',
        title: 'Produção de Conteúdo',
        desc: 'Vídeos, fotografia e design que contam histórias e constroem autoridade.',
        icon: Video,
        color: '#F59E0B',
        img: 'https://images.unsplash.com/photo-1654723011680-0e037c2a4f18?w=800&h=1000&fit=crop&q=80'
    }
];

const ServicesCarousel: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState(0);

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        const scrollAmount = 420;
        scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    };

    const handleScroll = () => {
        if (!scrollRef.current) return;
        const center = scrollRef.current.scrollLeft + scrollRef.current.offsetWidth / 2;
        const children = scrollRef.current.children;
        let bestIndex = 0;
        let minDist = Infinity;
        for (let i = 0; i < children.length; i++) {
            const child = children[i] as HTMLElement;
            const childCenter = child.offsetLeft + child.offsetWidth / 2;
            const dist = Math.abs(center - childCenter);
            if (dist < minDist) { minDist = dist; bestIndex = i; }
        }
        setActiveIndex(bestIndex);
    };

    return (
        <section className="py-24 relative overflow-hidden" style={{ background: '#F7F9FF' }}>
            {/* Header */}
            <div className="container mx-auto px-6 mb-14 flex justify-between items-end">
                <div>
                    <p className="text-[var(--color-primary)] font-bold uppercase tracking-[0.15em] text-[10px] md:text-[11px] mb-3">
                        Nossas Soluções
                    </p>
                    <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-900">
                        Navegue pelas{' '}
                        <span className="text-gradient">Possibilidades</span>
                    </h2>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <div className="text-sm font-bold tracking-wider text-slate-500">
                        <span className="text-[var(--color-primary)] font-black">{(activeIndex + 1).toString().padStart(2, '0')}</span>
                        <span className="mx-1">/</span>
                        {services.length.toString().padStart(2, '0')}
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll('left')}
                            aria-label="Anterior"
                            className="p-2.5 rounded-xl border transition-all hover:scale-105"
                            style={{ border: '1.5px solid rgba(10,108,255,0.15)', color: '#3E5073' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(10,108,255,0.06)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            aria-label="Próximo"
                            className="p-2.5 rounded-xl border transition-all hover:scale-105"
                            style={{ border: '1.5px solid rgba(10,108,255,0.15)', color: '#3E5073' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(10,108,255,0.06)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Carousel */}
            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto px-6 md:px-20 pb-8 pt-4 snap-x snap-mandatory custom-services-scrollbar"
                onScroll={handleScroll}
            >
                {services.map((service, i) => {
                    const Icon = service.icon;
                    const isActive = i === activeIndex;
                    return (
                        <div
                            key={service.id}
                            onClick={() => navigate(`/service/${service.id}`)}
                            className={`relative flex-shrink-0 w-[85vw] md:w-[380px] h-[55vh] md:h-[480px] rounded-3xl overflow-hidden snap-center transition-all duration-500 transform group cursor-pointer
                                ${isActive ? 'scale-100 opacity-100 z-10' : 'scale-[0.97] opacity-80 hover:opacity-100'}
                            `}
                            style={{
                                boxShadow: isActive ? `0 20px 60px ${service.color}20` : undefined
                            }}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 bg-slate-200">
                                <img
                                    src={service.img}
                                    alt={service.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 z-10"></div>
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-7 flex flex-col justify-end z-20">
                                {/* Icon */}
                                <div className="mb-auto mt-3">
                                    <div
                                        className="size-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:border-white/40 transition-all shadow-lg"
                                        style={{ boxShadow: `0 0 20px ${service.color}30` }}
                                    >
                                        <Icon size={24} className="text-white" />
                                    </div>
                                </div> {/* <-- Tag adicionada para corrigir o erro */}

                                {/* Text — always visible for readability */}
                                <h3 className="text-base font-bold text-white mb-2 drop-shadow-md">
                                    {service.title}
                                </h3>
                                <p className="text-slate-200 text-[11px] mb-5 leading-relaxed drop-shadow-sm line-clamp-3">
                                    {service.desc}
                                </p>

                                {/* CTA */}
                                <button className="w-full py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl text-white text-[10px] font-bold uppercase tracking-widest border border-white/10 hover:border-white/30 transition-all flex items-center justify-center gap-2">
                                    Ver Detalhes
                                    <ArrowRight size={14} />
                                </button>
                            </div>

                            {/* Active border */}
                            {isActive && (
                                <div
                                    className="absolute inset-0 rounded-3xl pointer-events-none z-30"
                                    style={{ border: `2px solid ${service.color}50` }}
                                ></div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Progress bar (mobile) */}
            <div className="flex justify-center mt-6 px-6">
                <div className="w-32 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(10,108,255,0.1)' }}>
                    <div
                        className="h-full transition-all duration-300 rounded-full"
                        style={{ width: `${((activeIndex + 1) / services.length) * 100}%`, background: 'linear-gradient(90deg, #0052CC, #1677FF)' }}
                    />
                </div>
            </div> {/* <-- Tag adicionada para corrigir o erro */}
        </section>
    );
};

export default ServicesCarousel;