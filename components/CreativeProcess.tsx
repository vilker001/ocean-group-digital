import React, { useState } from 'react';
import { Search, Calendar, Sparkles, CheckCircle, Rocket, TrendingUp } from 'lucide-react';

const steps = [
    { id: 1, title: 'Pesquisa', icon: Search, desc: 'Análise de mercado, estudo de concorrentes e perfil de público-alvo.', color: '#0A6CFF' },
    { id: 2, title: 'Planeamento', icon: Calendar, desc: 'Calendário editorial, definição de KPIs e validação estratégica.', color: '#3D8EFF' },
    { id: 3, title: 'Produção', icon: Sparkles, desc: 'Criação de conteúdo de alta qualidade, design e copywriting.', color: '#1677FF' },
    { id: 4, title: 'Aprovação', icon: CheckCircle, desc: 'Revisão detalhada e alinhamento com os objetivos do cliente.', color: '#9B59FF' },
    { id: 5, title: 'Publicação', icon: Rocket, desc: 'Agendamento estratégico e distribuição multicanal.', color: '#00C2B3' },
    { id: 6, title: 'Melhoria', icon: TrendingUp, desc: 'Análise de métricas, otimização contínua e relatórios de ROI.', color: '#00A896' },
];

const CreativeProcess: React.FC = () => {
    const [activeStep, setActiveStep] = useState<number | null>(null);

    return (
        <section
            className="py-24 relative overflow-hidden"
            style={{ background: '#F7F9FF' }}
        >
            {/* Background glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(10,108,255,0.06) 0%, transparent 70%)' }}
            />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <div className="section-label justify-center mb-4">
                        Metodologia Ocean
                    </div>
                    <h3
                        className="text-2xl md:text-3xl font-bold tracking-tight mb-4"
                        style={{ color: '#0B1532' }}
                    >
                        Nosso Processo{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'linear-gradient(135deg, #0052CC, #1677FF)' }}
                        >
                            Criativo
                        </span>
                    </h3>
                    <p className="text-xs max-w-xl mx-auto" style={{ color: '#3E5073' }}>
                        Seis etapas rigorosas que transformam dados em resultados mensuráveis para a sua marca.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Animated connecting line */}
                    <div
                        className="hidden md:block absolute top-[38px] left-[8%] right-[8%] h-[2px] rounded-full overflow-hidden"
                        style={{ background: 'rgba(10,108,255,0.1)' }}
                    >
                        <div
                            className="absolute top-0 left-0 w-1/2 h-full animate-flow-x"
                            style={{ background: 'linear-gradient(90deg, transparent, #0052CC, #1677FF, transparent)' }}
                        />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4 relative z-10">
                        {steps.map((step, index) => {
                            const StepIcon = step.icon;
                            const isActive = activeStep === step.id;

                            return (
                                <div
                                    key={step.id}
                                    className="relative flex flex-col items-center text-center cursor-default animate-float-staggered"
                                    style={{ animationDelay: `${index * 0.18}s` }}
                                    onMouseEnter={() => setActiveStep(step.id)}
                                    onMouseLeave={() => setActiveStep(null)}
                                >
                                    {/* Glow aura */}
                                    {isActive && (
                                        <div
                                            className="absolute top-0 w-16 h-16 rounded-full blur-xl transition-opacity duration-300"
                                            style={{ background: step.color, opacity: 0.25 }}
                                        />
                                    )}

                                    {/* Icon circle */}
                                    <div
                                        className="relative size-16 md:size-[4.5rem] rounded-full flex items-center justify-center mb-4 transition-all duration-400 z-10"
                                        style={{
                                            background: isActive
                                                ? `linear-gradient(135deg, ${step.color}18, ${step.color}10)`
                                                : '#fff',
                                            border: `2px solid ${isActive ? step.color : 'rgba(10,108,255,0.1)'}`,
                                            boxShadow: isActive ? `0 8px 30px ${step.color}30` : '0 2px 8px rgba(10,108,255,0.06)',
                                            transform: isActive ? 'scale(1.1)' : 'scale(1)',
                                        }}
                                    >
                                        <StepIcon
                                            size={22}
                                            style={{
                                                color: isActive ? step.color : '#7A8FAE',
                                                transition: 'color 0.3s ease',
                                            }}
                                        />
                                    </div>

                                    {/* Step number badge */}
                                    <div
                                        className="absolute top-0 left-1/2 translate-x-3 -translate-y-1.5 size-5 rounded-full flex items-center justify-center text-[9px] font-black text-white z-20 transition-transform"
                                        style={{
                                            background: `linear-gradient(135deg, ${step.color}, ${steps[(index + 1) % steps.length].color})`,
                                            transform: isActive ? 'translate(0.75rem, -0.375rem) scale(1.2)' : 'translate(0.75rem, -0.375rem)',
                                            boxShadow: `0 4px 12px ${step.color}50`,
                                        }}
                                    >
                                        0{step.id}
                                    </div>

                                    {/* Title */}
                                    <h4
                                        className="text-xs font-bold mb-2 transition-colors duration-300"
                                        style={{ color: isActive ? '#0B1532' : '#7A8FAE' }}
                                    >
                                        {step.title}
                                    </h4>

                                    {/* Description tooltip */}
                                    <div
                                        className="rounded-xl p-4 border w-full transition-all duration-300 origin-top z-30"
                                        style={{
                                            background: '#fff',
                                            border: `1px solid ${isActive ? step.color + '30' : 'rgba(10,108,255,0.08)'}`,
                                            boxShadow: isActive ? `0 8px 32px ${step.color}15` : 'none',
                                            opacity: isActive ? 1 : 0,
                                            transform: isActive ? 'translateY(0) scaleY(1)' : 'translateY(-8px) scaleY(0.95)',
                                            pointerEvents: isActive ? 'auto' : 'none',
                                            position: isActive ? 'relative' : 'absolute',
                                        }}
                                    >
                                        <p className="text-[11px] leading-relaxed" style={{ color: '#3E5073' }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CreativeProcess;
