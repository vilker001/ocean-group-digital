import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Sparkles, Code, PlaySquare, TrendingUp, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

const teamData = {
    management: [
        {
            id: 'vilker',
            name: 'Vilker António',
            role: 'Gestor de Projectos e Clientes',
            description: 'Garante que cada entrega seja executada com precisão militar e qualidade Ocean.',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60',
            icon: User,
        },
        {
            id: 'sebastiao',
            name: 'Sebastião Chemane J.r',
            role: 'Gestor Criativo',
            description: 'Lidera a visão artística e converte ideias abstratas em experiências digitais lendárias.',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60',
            icon: Sparkles,
        },
        {
            id: 'edilton',
            name: 'Edilton Samuel',
            role: 'Gestor de Operações',
            description: 'Otimiza processos internos para máxima eficiência, orquestrando os bastidores do sucesso.',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=60',
            icon: Code,
        },
        {
            id: 'edvania',
            name: 'Edvania Machava',
            role: 'Contabilista & Risk Manager',
            description: 'Garante a saúde financeira e mitiga riscos, assegurando o crescimento sustentável e seguro da agência.',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
            icon: ShieldCheck,
        },
    ],
    creative: [
        {
            role: 'Designer Gráfico Sr.',
            name: 'Designer Especialista',
            description: 'Mestria em interfaces premium de alta conversão.',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60'
        },
        {
            role: 'Designer de Marcas',
            name: 'Designer Criativo',
            description: 'Constrói paletas e logótipos que marcam gerações.',
            image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=60'
        },
        {
            role: 'Motion Designer',
            name: 'Especialista em Animação',
            description: 'Traz vida e dinamismo a cada elemento gráfico.',
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=60'
        },
        {
            role: 'Diretor de Fotografia',
            name: 'Filmmaker Especialista',
            description: 'Capta imagens com iluminação e composição de cinema.',
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=60'
        },
        {
            role: 'Editor de Vídeo',
            name: 'Editor Audiovisual',
            description: 'Cria cortes dinâmicos e ritmos envolventes para redes.',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60'
        }
    ],
    promoters: [
        {
            role: 'Promotor Elite I',
            name: 'Especialista de Vendas',
            description: 'Conecta soluções exclusivas a clientes de alto valor.'
        },
        {
            role: 'Promotor Elite II',
            name: 'Especialista de Vendas',
            description: 'Prospecta contas estratégicas e fecha grandes parcerias.'
        },
        {
            role: 'Promotor Elite III',
            name: 'Especialista de Vendas',
            description: 'Expande a carteira com negociações ágeis e persuasão.'
        },
        {
            role: 'Promotor Elite IV',
            name: 'Especialista de Vendas',
            description: 'Alavanca oportunidades dentro do mercado corporativo.'
        }
    ]
};

const TeamPage: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-darker text-light relative overflow-x-hidden selection:bg-accent/30 selection:text-white pb-32">
            {/* Background Ambience */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-accent/10 blur-[150px] rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1] pointer-events-none select-none z-0">
                    <Logo className="w-[80vw]" variant="stacked" theme={'light'} white={false} />
                </div>
            </div>

            <div className="relative z-10">
                {/* Header */}
                <header className="absolute top-0 left-0 p-6 md:p-12 w-full flex justify-between items-center z-50">
                    <button onClick={() => navigate('/')} className={`group flex items-center gap-2 transition-colors text-slate-500 hover:text-slate-900`}>
                        <div className={`p-2 rounded-full border group-hover:bg-white/10 group-hover:border-primary transition-all border-black/10`}>
                            <ArrowLeft size={20} />
                        </div>
                        <span className="text-sm font-bold tracking-widest uppercase">Página Inicial</span>
                    </button>
                    <div className="text-xl font-black tracking-widest uppercase">
                        <Logo className="h-8 w-auto" variant="horizontal" theme={'light'} white={false} />
                    </div>
                </header>

                {/* Hero Area */}
                <section className="pt-40 md:pt-48 px-6 container mx-auto text-center mb-24">
                    <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                        <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">A Mente Coletiva</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-500 mb-6 leading-tight drop-shadow-lg">
                        Os Arquitetos <br /> do <span className="text-primary">Oceano</span>.
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Nenhuma grande inovação nasce do isolamento. Conheça as mentes por trás da estratégia, design e desenvolvimento que elevam sua marca a um patamar global.
                    </p>
                </section>

                {/* Core Leadership */}
                <section className="container mx-auto px-6 mb-32">
                    <h2 className="text-2xl font-black text-white mb-10 text-center uppercase tracking-widest">
                        Visão <span className="text-primary">&</span> Direção
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamData.management.map((leader, i) => {
                            const initials = leader.name.split(' ').slice(0, 2).map((n: string) => n[0]).join('');
                            const colors = [
                                { glow: 'rgba(0,102,255,0.6)', border: 'rgba(0,102,255,0.3)', text: 'from-blue-400 to-cyan-300' },
                                { glow: 'rgba(0,240,255,0.6)', border: 'rgba(0,240,255,0.3)', text: 'from-cyan-400 to-blue-400' },
                                { glow: 'rgba(22,119,255,0.6)', border: 'rgba(22,119,255,0.3)', text: 'from-blue-400 to-blue-300' },
                                { glow: 'rgba(16,185,129,0.6)', border: 'rgba(16,185,129,0.3)', text: 'from-emerald-400 to-teal-400' },
                            ];
                            const c = colors[i % colors.length];
                            return (
                                <div key={i} className="group relative rounded-[2rem] bg-card border border-white/5 p-8 transition-all duration-500 hover:-translate-y-3 flex flex-col items-center text-center overflow-hidden"
                                    style={{ '--glow': c.glow } as React.CSSProperties}
                                >
                                    {/* Animated border on hover */}
                                    <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                        style={{ boxShadow: `0 0 40px ${c.glow}, inset 0 0 20px ${c.border}` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent rounded-[2rem]"></div>

                                    {/* Large Glowing Initials */}
                                    <div className="relative mb-6">
                                        <div className="text-[5rem] font-black leading-none tracking-tighter select-none text-transparent bg-clip-text"
                                            style={{ backgroundImage: `linear-gradient(135deg, ${c.text.replace('from-', '').replace('to-', ', ')})` }}
                                        >
                                            <span className={`bg-gradient-to-br ${c.text} bg-clip-text text-transparent`}>
                                                {initials}
                                            </span>
                                        </div>
                                        {/* Glow blur behind initials */}
                                        <div className="absolute inset-0 blur-2xl opacity-30 text-[5rem] font-black leading-none select-none flex items-center justify-center"
                                            style={{ color: c.glow }}
                                        >{initials}</div>
                                    </div>

                                    {/* Icon Badge */}
                                    <div className="p-2.5 rounded-xl border mb-4 backdrop-blur-md transition-transform group-hover:scale-110"
                                        style={{ borderColor: c.border, background: `${c.glow.replace('0.6', '0.1')}` }}
                                    >
                                        <leader.icon size={20} style={{ color: c.glow.replace('rgba(', 'rgb(').replace(', 0.6)', ')') }} />
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{leader.name}</h3>
                                    <p className="text-xs font-black uppercase tracking-[0.2em] mb-5 opacity-70"
                                        style={{ color: c.glow.replace('rgba(', 'rgb(').replace(', 0.6)', ')') }}
                                    >{leader.role}</p>
                                    <p className="text-slate-400 text-sm leading-relaxed border-t border-white/10 pt-4 w-full">
                                        {leader.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Creative Core */}
                <section className="container mx-auto px-6 mb-32 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-gradient-to-r from-accent/5 via-primary/5 to-transparent blur-3xl rounded-full -z-10"></div>

                    <h2 className="text-2xl font-black text-white mb-10 text-center uppercase tracking-widest flex items-center justify-center gap-3">
                        <PlaySquare className="text-accent" /> Estúdio Criativo <span className="text-slate-500 text-sm">(Design e Filme)</span>
                    </h2>

                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                        {teamData.creative.map((member, i) => {
                            const initial = member.role.split(' ')[0][0];
                            const accentColors = ['text-cyan-400', 'text-blue-400', 'text-sky-400', 'text-pink-400', 'text-blue-300'];
                            const bgColors = ['from-cyan-900/30', 'from-blue-900/30', 'from-sky-900/30', 'from-pink-900/30', 'from-blue-950/30'];
                            return (
                                <div key={i} className={`group relative rounded-3xl border border-white/5 hover:border-white/20 transition-all overflow-hidden flex flex-col h-64 bg-gradient-to-b ${bgColors[i % bgColors.length]} to-card/50`}>
                                    {/* Abstract decorative lines */}
                                    <div className="absolute top-0 right-0 w-32 h-32 opacity-10 overflow-hidden">
                                        {[...Array(5)].map((_, j) => (
                                            <div key={j} className="absolute h-px w-[200%] bg-white/50 origin-left"
                                                style={{ top: `${j * 12}px`, transform: `rotate(-${30 + j * 5}deg)`, left: '-50%' }}
                                            ></div>
                                        ))}
                                    </div>
                                    {/* Large Background Initial */}
                                    <div className={`absolute -bottom-4 -right-2 text-[8rem] font-black leading-none ${accentColors[i % accentColors.length]} opacity-5 select-none`}>{initial}</div>
                                    <div className="p-6 flex flex-col justify-end h-full relative z-10">
                                        <div className={`text-5xl font-black leading-none mb-3 ${accentColors[i % accentColors.length]} tracking-tighter`}>{String(i + 1).padStart(2, '0')}</div>
                                        <h4 className="text-white font-bold text-base leading-tight">{member.role}</h4>
                                        <p className={`text-xs mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 ${accentColors[i % accentColors.length]}`}>
                                            {member.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Promoters / Sales Core */}
                <section className="container mx-auto px-6 mb-20 relative">
                    <h2 className="text-2xl font-black text-white mb-10 text-center uppercase tracking-widest flex items-center justify-center gap-3">
                        <TrendingUp className="text-green-500" /> Linha de Frente <span className="text-slate-500 text-sm">(Promoção e Vendas)</span>
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamData.promoters.map((promoter, i) => (
                            <div key={i} className="group p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-green-500/30 transition-all duration-500 hover:bg-green-500/5 overflow-hidden relative">
                                {/* Decorative number background */}
                                <div className="absolute -bottom-4 -right-2 text-[7rem] font-black text-green-500/5 select-none leading-none">0{i+1}</div>
                                <div className="relative z-10">
                                    {/* Animated accent line */}
                                    <div className="w-8 h-1 bg-green-500 rounded-full mb-6 group-hover:w-16 transition-all duration-500"></div>
                                    <h4 className="text-lg font-black text-white mb-2 tracking-tight group-hover:text-green-400 transition-colors">{promoter.role}</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{promoter.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default TeamPage;
