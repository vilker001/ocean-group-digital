import React, { useMemo, useState } from 'react';
import { Share2, Globe, BarChart3, Bot, Users, Video } from 'lucide-react';
import Logo from './Logo';

/* Cada nó referencia apenas tokens já definidos no :root do sistema
   (--color-primary, --color-accent, --color-secondary, --color-coral,
   --color-gold) e o respetivo par -rgb para composição com alpha. */
const ecosystemNodes = [
  {
    id: 'social',
    label: 'Social Media',
    icon: Share2,
    x: 50,
    y: 8,
    color: 'var(--color-primary)',
    rgb: 'var(--color-primary-rgb)',
    description:
      'Atrai, conecta e retém sua audiência. Criamos comunidades engajadas que amplificam a voz da sua marca e nutrem o funil de vendas.',
  },
  {
    id: 'web',
    label: 'Website',
    icon: Globe,
    x: 86,
    y: 28,
    color: 'var(--color-accent)',
    rgb: 'var(--color-accent-rgb)',
    description:
      'O hub central da sua marca. Desenvolvemos experiências digitais imersivas, escaláveis e altamente otimizadas para converter visitantes em clientes.',
  },
  {
    id: 'ads',
    label: 'Tráfego Pago',
    icon: BarChart3,
    x: 86,
    y: 72,
    color: 'var(--color-secondary)',
    rgb: 'var(--color-secondary-rgb)',
    description:
      'Acelera a sua captação de leads. Utilizamos inteligência de dados para atingir o público certo com alta precisão e maximizar o ROI.',
  },
  {
    id: 'bot',
    label: 'Chatbots',
    icon: Bot,
    x: 50,
    y: 92,
    color: 'var(--color-primary)',
    rgb: 'var(--color-primary-rgb)',
    description:
      'Automatiza o atendimento 24 horas. Agentes de IA treinam e qualificam seus leads instantaneamente para reduzir o tempo de fechamento.',
  },
  {
    id: 'crm',
    label: 'CRM',
    icon: Users,
    x: 14,
    y: 72,
    color: 'var(--color-coral)',
    rgb: 'var(--color-coral-rgb)',
    description:
      'Unifica e estrutura seus dados comerciais. Tenha controlo total e previsibilidade sobre o relacionamento com a sua carteira ativa.',
  },
  {
    id: 'content',
    label: 'Conteúdo',
    icon: Video,
    x: 14,
    y: 28,
    color: 'var(--color-gold)',
    rgb: 'var(--color-gold-rgb)',
    description:
      'Gera autoridade e desejo. Produção de vídeos premium, fotografia e copywriting que contam histórias e fortalecem o posicionamento.',
  },
] as const;

// RGB tokens disponíveis no sistema para as partículas de fundo
const particleRgbTokens = ['var(--color-primary-rgb)', 'var(--color-accent-rgb)', 'var(--color-secondary-rgb)'];

const Ecosystem: React.FC = () => {
  // hoveredNode: pré-visualização ao passar o rato / dar foco por teclado
  // pinnedNode: seleção fixa ao clicar/tocar/pressionar Enter — necessário
  // para funcionar em ecrãs táteis, que não têm "hover"
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [pinnedNode, setPinnedNode] = useState<string | null>(null);

  const activeId = pinnedNode ?? hoveredNode;
  const activeData = ecosystemNodes.find(n => n.id === activeId);

  // Posições/atrasos das partículas gerados uma única vez — Math.random()
  // no corpo do render fazia-as "saltar" a cada re-render (cada hover)
  const particles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        left: 10 + Math.random() * 80,
        top: 10 + Math.random() * 80,
        rgb: particleRgbTokens[i % particleRgbTokens.length],
        delay: Math.random() * 5,
        duration: 7 + Math.random() * 6,
      })),
    []
  );

  const handleToggle = (id: string) => {
    setPinnedNode(prev => (prev === id ? null : id));
  };

  return (
    <section
      className="py-24 relative overflow-hidden flex items-center justify-center"
      style={{ background: 'var(--color-bg-alt)' }}
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{ background: 'linear-gradient(to top, rgba(var(--color-primary-rgb), 0.04), transparent)' }}
        />
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: '4px',
              height: '4px',
              left: `${p.left}%`,
              top: `${p.top}%`,
              background: `rgba(${p.rgb}, 0.4)`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(var(--color-primary-rgb), 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--color-primary-rgb), 0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <div className="section-label justify-center mb-4">Estratégia 360º</div>
        <h3
          className="text-2xl md:text-3xl font-bold mb-4 tracking-tight"
          style={{ color: 'var(--color-text)' }}
        >
          O Ecossistema{' '}
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-text-ocean)' }}>
            Ocean
          </span>
        </h3>
        <p className="max-w-2xl mx-auto mb-16 text-xs sm:text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          Todos os serviços conectados em uma estratégia integrada para maximizar os seus resultados digitais.
        </p>

        {/* Desktop: diagrama em posições fixas (sem rotação contínua) */}
        <div
          className="hidden md:flex relative w-full max-w-4xl mx-auto aspect-[16/10] rounded-[3rem] items-center justify-center isolate overflow-hidden"
          style={{
            background: 'var(--color-bg-card)',
            border: '1.5px solid var(--color-border)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(var(--color-primary-rgb), 0.04), transparent)',
            }}
          />

          <div className="absolute inset-6 md:inset-12 z-10">
            {/* Ligações SVG entre o hub e cada nó */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(var(--color-primary-rgb), 0.5)" />
                  <stop offset="100%" stopColor="rgba(var(--color-accent-rgb), 0.8)" />
                </linearGradient>
              </defs>
              {ecosystemNodes.map(node => (
                <line
                  key={node.id}
                  x1="50%"
                  y1="50%"
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke={activeId === node.id ? 'url(#lineGrad)' : 'var(--color-border)'}
                  strokeWidth={activeId === node.id ? '2.5' : '1'}
                  strokeDasharray={activeId === node.id ? '0' : '5,5'}
                  className="transition-all duration-300"
                />
              ))}
              {activeId && (
                <circle r="4" style={{ fill: activeData?.color ?? 'var(--color-primary)' }}>
                  <animateMotion
                    dur="1.5s"
                    repeatCount="indefinite"
                    path={`M ${activeData?.x}% ${activeData?.y}% L 50% 50%`}
                  />
                </circle>
              )}
            </svg>

            {/* Nós — botões reais: acessíveis por rato, teclado e toque */}
            {ecosystemNodes.map(node => {
              const NodeIcon = node.icon;
              const isActive = activeId === node.id;
              return (
                <div
                  key={node.id}
                  className="absolute z-20"
                  style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <button
                    type="button"
                    aria-pressed={pinnedNode === node.id}
                    aria-label={`${node.label}: ver detalhes`}
                    className="relative size-20 md:size-24 rounded-2xl flex flex-col items-center justify-center cursor-pointer"
                    style={{
                      background: isActive ? `rgba(${node.rgb}, 0.1)` : 'var(--color-bg)',
                      border: `1.5px solid ${isActive ? `rgba(${node.rgb}, 0.6)` : 'var(--color-border)'}`,
                      boxShadow: isActive ? `0 8px 32px rgba(${node.rgb}, 0.3)` : 'var(--shadow-sm)',
                      transform: isActive ? 'scale(1.08)' : 'scale(1)',
                      transition: 'all var(--transition-base)',
                    }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onFocus={() => setHoveredNode(node.id)}
                    onBlur={() => setHoveredNode(null)}
                    onClick={() => handleToggle(node.id)}
                  >
                    <div className="p-2 rounded-xl text-white shadow-md" style={{ background: node.color }}>
                      <NodeIcon size={18} />
                    </div>
                    <span
                      className="text-[9px] font-bold mt-1.5 whitespace-nowrap px-2"
                      style={{ color: isActive ? node.color : 'var(--color-text-secondary)' }}
                    >
                      {node.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Hub central */}
          <div
            className="relative z-20 size-36 md:size-44 rounded-full flex items-center justify-center"
            style={{
              background: 'var(--color-bg-card)',
              border: '1.5px solid var(--color-border)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              className="absolute inset-[-4px] rounded-full border border-dashed animate-pulse-slow pointer-events-none"
              style={{ borderColor: 'var(--color-border-hover)' }}
            />
            <div className="text-center relative z-10 flex flex-col items-center justify-center w-full h-full p-6">
              <Logo className="w-full max-w-[120px] md:max-w-[140px] h-auto" variant="icon" theme={'light'} white={false} />
            </div>
          </div>
        </div>

        {/* Mobile: lista — órbita giratória não é legível em ecrãs estreitos */}
        <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
          {ecosystemNodes.map(node => {
            const NodeIcon = node.icon;
            const isPinned = pinnedNode === node.id;
            return (
              <button
                type="button"
                key={node.id}
                aria-pressed={isPinned}
                onClick={() => handleToggle(node.id)}
                className="p-5 rounded-2xl text-left flex gap-4"
                style={{
                  background: 'var(--color-bg-card)',
                  border: `1.5px solid ${isPinned ? `rgba(${node.rgb}, 0.5)` : 'var(--color-border)'}`,
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="p-3 rounded-xl text-white h-fit flex-shrink-0" style={{ background: node.color }}>
                  <NodeIcon size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                    {node.label}
                  </h4>
                  <p className="text-[11px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {node.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Painel de descrição — anunciado a leitores de ecrã ao mudar */}
        <div className="hidden md:block mt-10 max-w-2xl mx-auto">
          <div
            aria-live="polite"
            className="rounded-2xl p-6 min-h-[90px] flex items-center justify-center transition-all duration-400"
            style={{
              background: 'var(--color-bg-card)',
              border: `1.5px solid ${activeData ? `rgba(${activeData.rgb}, 0.3)` : 'var(--color-border)'}`,
              boxShadow: activeData ? `0 8px 32px rgba(${activeData.rgb}, 0.1)` : 'var(--shadow-sm)',
            }}
          >
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {activeData ? (
                <>
                  <span className="font-bold" style={{ color: activeData.color }}>
                    {activeData.label}:
                  </span>{' '}
                  {activeData.description}
                </>
              ) : (
                <>
                  Passe o rato, use Tab ou toque nos componentes para ver como se ligam na nossa{' '}
                  <span className="font-semibold" style={{ color: 'var(--color-primary)' }}>
                    estratégia integrada Ocean
                  </span>
                  .
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;