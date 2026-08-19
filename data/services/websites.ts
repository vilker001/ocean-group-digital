import { Monitor } from 'lucide-react';

export const websites = {
    id: 'websites',
    title: 'Websites de Alta Performance',
    subtitle: 'Sua vitrine digital blindada.',
    description: 'Sites ultra-rápidos, seguros e otimizados para SEO que transmitem autoridade imediata e guiam o visitante até a compra.',
    icon: Monitor,
    gradient: 'from-blue-500 to-blue-950',
    painPoints: [
        { title: 'Credibilidade Zero na Era Digital', description: '84% dos consumidores não confiam em empresas sem website. "Se não está no Google, não existe".' },
        { title: 'Vendedor Que Nunca Dorme... Mas Você Não Tem', description: 'Seu melhor vendedor trabalha 8h/dia - website vende 24/7. Cada visitante sem conversão é dinheiro na mesa.' },
        { title: 'Controle Zero Sobre Sua Presença Digital', description: 'Dependência de Facebook/Instagram. Redes sociais podem banir sem aviso. Você não é dono da sua audiência.' },
        { title: 'Impossível Competir com Marcas Maiores', description: 'Sem website, parece empresa pequena/amadora. Clientes grandes exigem presença digital profissional.' },
        { title: 'Dados e Oportunidades Escorrendo', description: 'Não sabe quem visita, o que interessa, quando. Impossível remarketing e recuperação de carrinho.' }
    ],
    benefits: [
        { title: 'Máquina de Vendas Automática 24/7', description: 'Website trabalha enquanto você dorme, viaja, descansa. ROI que se multiplica mês após mês.' },
        { title: 'Credibilidade e Autoridade Instantâneas', description: 'Website profissional = empresa séria e confiável. Competição igual com grandes marcas.' },
        { title: 'Controle Total e Propriedade Digital', description: 'Você é dono 100% da sua presença online. Imunidade a mudanças de algoritmo. Lista de emails própria.' },
        { title: 'Inteligência de Negócio Poderosa', description: 'Dados precisos sobre comportamento do cliente. Testes A/B para otimização contínua. Decisões baseadas em dados.' },
        { title: 'Vantagem Competitiva Sustentável', description: 'SEO posiciona você no topo do Google (tráfego grátis infinito). Presença omnichannel integrada.' }
    ],
    deliverables: {
        title: 'Website Profissional de Alta Performance',
        items: [
            {
                title: 'Estratégia e Planejamento',
                description: 'Sitemap e briefing detalhado para garantir foco em conversão.',
                image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Design Personalizado e Responsivo',
                description: 'UI/UX Profissional adaptável para qualquer ecrã (Mobile, Tablet, Desktop).',
                image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2674&auto=format&fit=crop'
            },
            {
                title: 'Desenvolvimento Otimizado',
                description: 'Velocidade de carregamento <2s e SEO Técnico Nativo para dominar o Google.',
                image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Integração Analytics e Pixels',
                description: 'Rastreamento inteligente com Google Analytics 4 e Meta Pixel.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Painel Administrativo (CMS)',
                description: 'Gestão de conteúdo intuitiva para que a sua equipa tenha autonomia.',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Básico',
            price: 'Sob Consulta',
            period: 'ESCOPO SOB MEDIDA',
            features: [
                'Até 3 páginas (Home, Sobre, Contacto)',
                'Domínio (.co.mz, .com, .org, etc...)',
                'Site responsivo (PC e Celular)',
                'Redes sociais integradas',
                'Formulário de contacto',
                '2 E-mails profissionais'
            ],
            cta: 'SOLICITAR CONSULTA',
            highlight: false
        },
        {
            name: 'Pro + SEO',
            price: 'Sob Consulta',
            period: 'ESCOPO SOB MEDIDA',
            features: [
                'Todos os resultados do pacote Básico',
                'De 5 páginas em diante',
                '5 E-mails profissionais',
                'Google Analytics',
                'Otimização SEO',
                'Blog integrado'
            ],
            cta: 'SOLICITAR CONSULTA',
            highlight: true,
            tag: 'MAIS POPULAR'
        },
        {
            name: 'E-Commerce / Custom',
            price: 'Sob Consulta',
            period: 'SOLUÇÃO PERSONALIZADA',
            features: [
                'Loja online completa com carrinho',
                'Integração M-Pesa / Cartão de Crédito',
                'Painel de gestão de inventário',
                'E-mails profissionais ilimitados',
                'Relatórios avançados de conversão'
            ],
            cta: 'SOLICITAR CONSULTA',
            highlight: false,
            tag: 'LOJAS'
        }
    ]
};
