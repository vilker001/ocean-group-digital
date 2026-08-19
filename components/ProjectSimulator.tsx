import React, { useEffect, useRef, useState } from 'react';
import {
    X, ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Target, Wallet, Clock, User,
    Check, Send, ShieldCheck, Loader2,
} from 'lucide-react';
import { sendQuizResults } from '../services/emailService';

interface ProjectSimulatorProps {
    onClose: () => void;
}

interface StepInfo {
    icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
    field: 'objective' | 'budget' | 'deadline';
    stepLabel: string;
    titlePre: string;
    titleHighlight: string;
    titlePost: string;
    options: string[];
}

const steps: StepInfo[] = [
    {
        icon: Target,
        field: 'objective',
        stepLabel: 'Objetivo',
        titlePre: 'Qual é o maior ',
        titleHighlight: 'desafio',
        titlePost: ' do seu negócio hoje?',
        options: [
            'Atrair clientes qualificados',
            'Posicionamento de marca premium',
            'Escalar vendas e faturamento',
            'Automatizar processos manuais',
        ],
    },
    {
        icon: Wallet,
        field: 'budget',
        stepLabel: 'Orçamento',
        titlePre: 'Qual o ',
        titleHighlight: 'investimento',
        titlePost: ' estimado para este projeto?',
        options: [
            'Iniciação / Teste de Conceito',
            'Escala & Crescimento Acelerado',
            'Ecossistema Completo / Enterprise',
            'Sob Avaliação / A Definir',
        ],
    },
    {
        icon: Clock,
        field: 'deadline',
        stepLabel: 'Prazo',
        titlePre: 'Quando pretende ',
        titleHighlight: 'iniciar',
        titlePost: ' o projeto?',
        options: [
            'Imediatamente (< 1 mês)',
            'Nos próximos 2 a 3 meses',
            'Ainda a planear / orçamentar',
            'Oportunidade futura',
        ],
    },
];

const contactHeader = {
    icon: User,
    stepLabel: 'Contacto',
    titlePre: 'Para onde enviamos a sua ',
    titleHighlight: 'análise personalizada',
    titlePost: '?',
};

const totalSteps = 4;
const stepLabels = [...steps.map(s => s.stepLabel), contactHeader.stepLabel];

const ProjectSimulator: React.FC<ProjectSimulatorProps> = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        objective: '',
        budget: '',
        deadline: '',
        name: '',
        email: '',
        whatsapp: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [sendError, setSendError] = useState<string | null>(null);

    const modalRef = useRef<HTMLDivElement>(null);

    // Bloqueio de scroll do fundo, foco inicial, fecho com Escape e
    // focus trap — um modal que bloqueia a página tem de bloquear a
    // navegação por teclado também, senão quem usa Tab escapa para trás.
    useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        modalRef.current?.focus();

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
                return;
            }
            if (e.key === 'Tab' && modalRef.current) {
                const focusable = modalRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (focusable.length === 0) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            previouslyFocused?.focus();
        };
    }, [onClose]);

    const handlePrev = () => setStep(prev => prev - 1);
    const handleNext = () => setStep(prev => prev + 1);

    // Validação de formato de email em tempo real
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = formData.email.trim() === '' || emailRegex.test(formData.email.trim());
    const isEmailTouched = formData.email.trim().length > 0;
    const isEmailOk = isEmailTouched && emailRegex.test(formData.email.trim());

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !emailRegex.test(formData.email.trim()) || isSending) return;

        setIsSending(true);
        setSendError(null);

        const result = await sendQuizResults({
            name: formData.name,
            email: formData.email,
            objective: formData.objective,
            budget: formData.budget,
            deadline: formData.deadline,
        });

        setIsSending(false);

        if (result.success) {
            setSubmitted(true);
        } else {
            setSendError(result.error ?? 'Erro ao enviar. Tente novamente.');
        }
    };

    const titleId = 'simulator-title';
    const isQuizStep = step <= 3;
    const currentStepInfo = isQuizStep ? steps[step - 1] : null;
    const headerInfo = currentStepInfo ?? contactHeader;
    const HeaderIcon = headerInfo.icon;
    const canContinue = currentStepInfo ? Boolean(formData[currentStepInfo.field]) : true;

    // Circle style helper para o stepper numerado no topo — o mesmo
    // vocabulário visual de "progresso por etapas" usado em checkouts
    // e onboarding de produtos SaaS, não dots genéricos.
    const circleState = (idx: number): React.CSSProperties => {
        if (idx < step) {
            return { background: 'var(--color-primary)', color: '#fff', borderColor: 'var(--color-primary)' };
        }
        if (idx === step) {
            return {
                background: 'var(--color-primary)',
                color: '#fff',
                borderColor: 'var(--color-primary)',
                boxShadow: '0 0 0 4px rgba(var(--color-primary-rgb), 0.16)',
            };
        }
        return { background: 'var(--color-bg-alt)', color: 'var(--color-text-muted)', borderColor: 'var(--color-border)' };
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <div
                className="fixed inset-0 backdrop-blur-md"
                style={{ background: 'rgba(11, 21, 50, 0.55)' }}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Modal */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                ref={modalRef}
                tabIndex={-1}
                className="quiz-panel relative w-full max-w-2xl my-auto rounded-2xl sm:rounded-[1.75rem] overflow-hidden outline-none max-h-[90dvh] flex flex-col shadow-2xl"
                style={{ animation: 'revealUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
            >
                {/* Barra de assinatura no topo */}
                <div className="shrink-0 h-[4px]" style={{ background: 'var(--gradient-primary)' }} />

                <div className="relative p-5 sm:p-8 md:p-10 overflow-y-auto flex-1">
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="icon-btn absolute top-6 right-6 !min-w-9 !min-h-9 rounded-xl transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-light)]"
                        style={{
                            background: 'rgba(var(--color-primary-rgb), 0.06)',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text-muted)',
                        }}
                        aria-label="Fechar formulário"
                    >
                        <X size={16} />
                    </button>

                    {!submitted ? (
                        <>
                            {/* Header */}
                            <div className="mb-5 sm:mb-8 pr-8 sm:pr-10">
                                <div className="tag-chip mb-4 sm:mb-6">
                                    <HeaderIcon size={12} />
                                    Solicitar Proposta
                                </div>

                                {/* Stepper numerado */}
                                <nav aria-label="Progresso do formulário" className="flex items-center mb-7">
                                    {stepLabels.map((label, i) => {
                                        const idx = i + 1;
                                        return (
                                            <React.Fragment key={label}>
                                                <div className="flex flex-col items-center gap-1.5 shrink-0">
                                                    <div
                                                        aria-current={idx === step ? 'step' : undefined}
                                                        className="flex items-center justify-center rounded-full border font-bold"
                                                        style={{
                                                            width: 26,
                                                            height: 26,
                                                            fontSize: '0.65rem',
                                                            borderWidth: 1.5,
                                                            transition: 'background var(--transition-base), color var(--transition-base), border-color var(--transition-base)',
                                                            ...circleState(idx),
                                                        }}
                                                    >
                                                        {idx < step ? <Check size={12} strokeWidth={3} /> : idx}
                                                    </div>
                                                    <span
                                                        className="hidden sm:block text-[9px] font-bold uppercase tracking-wider whitespace-nowrap"
                                                        style={{ color: idx === step ? 'var(--color-primary)' : 'var(--color-text-muted)' }}
                                                    >
                                                        {label}
                                                    </span>
                                                </div>
                                                {idx < totalSteps && (
                                                    <div
                                                        className="flex-1 h-[2px] mx-2 mb-4 sm:mb-[18px]"
                                                        style={{ background: idx < step ? 'var(--gradient-primary)' : 'var(--color-border)', transition: 'background var(--transition-slow)' }}
                                                    />
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </nav>

                                <h2 id={titleId} className="typo-h2 leading-snug" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)' }}>
                                    {headerInfo.titlePre}
                                    <span className="text-gradient">{headerInfo.titleHighlight}</span>
                                    {headerInfo.titlePost}
                                </h2>
                            </div>

                            {/* Quiz steps 1-3 */}
                            {isQuizStep && currentStepInfo && (
                                <div key={step}>
                                    <div className="space-y-2.5 mb-2">
                                        {currentStepInfo.options.map(label => {
                                            const selected = formData[currentStepInfo.field] === label;
                                            return (
                                                <button
                                                    key={label}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() => setFormData(prev => ({ ...prev, [currentStepInfo.field]: label }))}
                                                    className="surface-card w-full flex items-center justify-between gap-4 text-left px-5 py-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-light)]"
                                                    style={{
                                                        borderColor: selected ? 'var(--color-primary)' : undefined,
                                                        background: selected ? 'rgba(var(--color-primary-rgb), 0.045)' : undefined,
                                                    }}
                                                >
                                                    <span className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>
                                                        {label}
                                                    </span>
                                                    <span
                                                        className="flex items-center justify-center rounded-full shrink-0"
                                                        style={{
                                                            width: 20,
                                                            height: 20,
                                                            border: `1.5px solid ${selected ? 'var(--color-primary)' : 'var(--color-border-hover)'}`,
                                                            background: selected ? 'var(--color-primary)' : 'transparent',
                                                            transition: 'background var(--transition-fast), border-color var(--transition-fast)',
                                                        }}
                                                    >
                                                        {selected && <Check size={12} color="#fff" strokeWidth={3} />}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div className="flex gap-3 pt-6">
                                        {step > 1 && (
                                            <button
                                                type="button"
                                                onClick={handlePrev}
                                                className="quiz-secondary-btn flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold outline-none"
                                            >
                                                <ArrowLeft size={14} />
                                                <span className="hidden sm:inline">Voltar</span>
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            disabled={!canContinue}
                                            onClick={handleNext}
                                            className="button button--primary flex-1"
                                        >
                                            Continuar
                                            <ArrowRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Contact form */}
                            {step === 4 && (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="form-field">
                                            <label htmlFor="sim-name" className="form-label">
                                                Nome Completo<span className="form-required">*</span>
                                            </label>
                                            <input
                                                id="sim-name"
                                                type="text"
                                                value={formData.name}
                                                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                required
                                                placeholder="Vilker António"
                                                className="quiz-input w-full px-4 py-3 text-sm"
                                            />
                                        </div>
                                        <div className="form-field">
                                            <label htmlFor="sim-email" className="form-label flex justify-between items-center">
                                                <span>E-mail Corporativo<span className="form-required">*</span></span>
                                                {!isEmailValid && (
                                                    <span className="text-[11px] font-medium text-red-500">Formato inválido</span>
                                                )}
                                            </label>
                                            <div className="relative">
                                                <input
                                                    id="sim-email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                                    required
                                                    placeholder="you@empresa.com"
                                                    className="quiz-input w-full px-4 py-3 text-sm pr-10"
                                                    style={{
                                                        borderColor: !isEmailValid ? '#ef4444' : isEmailOk ? '#059669' : undefined,
                                                        boxShadow: !isEmailValid ? '0 0 0 3px rgba(239,68,68,0.15)' : undefined
                                                    }}
                                                />
                                                {isEmailOk && (
                                                    <Check size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Resumo em formato de KPI tiles — mesmo padrão visual dos
                                        cartões de métricas do dashboard mostrado na homepage. */}
                                    {(formData.objective || formData.budget || formData.deadline) && (
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                            {[
                                                { label: 'Objetivo', value: formData.objective, icon: Target },
                                                { label: 'Orçamento', value: formData.budget, icon: Wallet },
                                                { label: 'Prazo', value: formData.deadline, icon: Clock },
                                            ]
                                                .filter(tile => tile.value)
                                                .map(tile => (
                                                    <div
                                                        key={tile.label}
                                                        className="px-3.5 py-3"
                                                        style={{
                                                            background: 'var(--color-bg-card)',
                                                            border: '1px solid var(--color-border)',
       
       
                                                            borderRadius: 'var(--radius-md)',
                                                        }}
                                                    >
                                                        <div className="flex items-center gap-1.5 mb-1.5">
                                                            <tile.icon size={12} style={{ color: 'var(--color-primary)' }} />
                                                            <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                                                                {tile.label}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs font-bold leading-snug" style={{ color: 'var(--color-text)' }}>
                                                            {tile.value}
                                                        </p>
                                                    </div>
                                                ))}
                                        </div>
                                    )}

                                    <div className="quiz-trust-badge inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium">
                                        <ShieldCheck size={14} />
                                        Resposta em até 24 horas úteis — sem compromisso
                                    </div>

                                    {sendError && (
                                        <div
                                            className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-medium"
                                            style={{
                                                background: 'rgba(239, 68, 68, 0.08)',
                                                border: '1px solid rgba(239, 68, 68, 0.25)',
                                                color: '#ef4444',
                                            }}
                                            role="alert"
                                        >
                                            <X size={14} className="shrink-0" />
                                            {sendError}
                                        </div>
                                    )}

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={handlePrev}
                                            disabled={isSending}
                                            aria-label="Voltar ao passo anterior"
                                            className="quiz-secondary-btn flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold outline-none"
                                        >
                                            <ArrowLeft size={14} />
                                            <span className="hidden sm:inline">Voltar</span>
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSending || !isEmailValid || !formData.email.trim()}
                                            className="button button--primary button--full flex-1"
                                            style={{
                                                opacity: (isSending || !isEmailValid || !formData.email.trim()) ? 0.6 : 1,
                                                cursor: (isSending || !isEmailValid || !formData.email.trim()) ? 'not-allowed' : undefined
                                            }}
                                        >
                                            {isSending ? (
                                                <>
                                                    <Loader2 size={14} className="animate-spin" />
                                                    Enviando…
                                                </>
                                            ) : (
                                                <>
                                                    Enviar Pedido
                                                    <Send size={14} />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </>
                    ) : (
                        /* Success state */
                        <div className="text-center py-8 space-y-6" style={{ animation: 'revealUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards' }}>
                            <div className="quiz-success-icon-wrap inline-flex p-5 rounded-full mb-2">
                                <CheckCircle2 size={48} className="quiz-success-icon" />
                            </div>
                            <div>
                                <h2 id={titleId} className="typo-h2 mb-3 flex items-center justify-center gap-2" style={{ fontSize: '1.5rem' }}>
                                    Pedido Recebido <Sparkles size={20} style={{ color: 'var(--color-secondary)' }} />
                                </h2>
                                <p className="typo-body leading-relaxed max-w-md mx-auto">
                                    Obrigado, <strong style={{ color: 'var(--color-text)' }}>{formData.name}</strong>. A nossa equipa já começou a preparar uma resposta personalizada para o seu negócio.
                                    Entraremos em contacto em menos de{' '}
                                    <strong style={{ color: 'var(--color-secondary)' }}>24 horas úteis</strong>
                                    {formData.whatsapp ? ', preferencialmente pelo WhatsApp que indicou' : ''}.
                                </p>
                            </div>
                            <div className="flex gap-3 justify-center pt-4">
                                <button onClick={onClose} className="button button--primary">
                                    Fechar
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectSimulator;