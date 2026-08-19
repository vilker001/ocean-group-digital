import { Share2 } from 'lucide-react';

export const socialMedia = {
    id: 'social-media',
    title: 'Gestão de Redes Sociais',
    subtitle: 'Domine o Feed. Lidere o Mercado.',
    description: 'Não postamos por postar. Criamos estratégias de conteúdo que transformam seguidores em defensores da marca e likes em receita recorrente.',
    icon: Share2,
    gradient: 'from-blue-600 to-blue-950',
    heroImage: 'https://images.unsplash.com/photo-1759215524472-1b0686fdbd87?w=800&h=1000&fit=crop&q=80',
    painPoints: [
        { title: 'Clientes Comprando da Concorrência', description: 'Enquanto você posta irregularmente, seus concorrentes dominam o feed dos seus clientes potenciais. 73% dos consumidores seguem marcas que postam consistentemente.' },
        { title: 'Dinheiro Investido em Vendas Que Não Escalam', description: 'Sua equipe de vendas trabalha dobrado porque não há leads qualificados chegando organicamente. Custo de aquisição de cliente 5x maior sem presença digital forte.' },
        { title: 'Marca Invisível no Momento da Decisão', description: 'Quando clientes pesquisam sobre sua área, não encontram você. Credibilidade zero online = desconfiança na hora de comprar.' },
        { title: 'Oportunidades de Vendas Escorrendo Pelos Dedos', description: 'Comentários e mensagens sem resposta = vendas não concretizadas. Sem análise de dados, você não sabe o que funciona.' },
        { title: 'Crescimento Limitado ao Boca-a-Boca', description: 'Seu negócio cresce devagar porque depende só de indicações. Impossível prever receita do próximo mês.' }
    ],
    benefits: [
        { title: 'Retorno Previsível e Escalável', description: 'Sistema que gera leads qualificados todos os dias, sem parar. ROI mensurável: você sabe exatamente quanto cada Real investido retorna.' },
        { title: 'Autoridade e Confiança Automáticas', description: 'Presença forte que posiciona você como referência no seu mercado. Clientes chegam pré-vendidos porque já confiam em você.' },
        { title: 'Máquina de Vendas Funcionando Sempre', description: 'Conteúdo estratégico que vende enquanto você dorme. Funil automatizado: da descoberta à conversão.' },
        { title: 'Engajamento Que Multiplica Resultados', description: 'Comunidade engajada que promove sua marca gratuitamente. Alcance orgânico que reduz custo de anúncios.' },
    ],
    deliverables: {
        title: 'Pacote Completo de Gestão',
        items: [
            {
                title: 'Estratégia e Calendário Editorial',
                description: 'Planeamento meticuloso focando nos pilares de conteúdo da sua marca.',
                image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2874&auto=format&fit=crop'
            },
            {
                title: 'Identidade Visual Profissional',
                description: 'Padronização estética do feed que transmite confiança imediata.',
                image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop'
            },
            {
                title: 'Produção de Alto Impacto',
                description: 'Reels dinâmicos e carrosséis persuasivos orientados a conversão.',
                image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2874&auto=format&fit=crop'
            },
            {
                title: 'Gestão de Comunidade Ativa',
                description: 'Interação rápida e humana com seguidores para nutrir leads.',
                image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Análise e Otimização Semanal',
                description: 'Dashboards atualizados detalhando crescimento e engajamento.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Gestão + Conteúdo',
            price: 'Sob Consulta',
            period: 'Estratégia sob medida',
            features: [
                'Planeamento de Conteúdo Mensal',
                'Design de Posts & Stories (12/mês)',
                'Roteirização de Reels/TikToks',
                'Copywriting Persuasivo',
                'Gestão de Postagens',
                'Relatórios de Engajamento'
            ],
            cta: 'Consultar Estratégia',
            highlight: false
        },
        {
            name: 'Gestão + Tráfego',
            price: 'Sob Consulta',
            period: 'Estratégia sob medida',
            features: [
                'Tudo do Plano de Conteúdo',
                'Gestão de Tráfego Pago (Ads)',
                'Setup de Business Manager',
                'Criação de Públicos-Alvo',
                'Remarketing Estratégico',
                'Relatórios de Performance'
            ],
            cta: 'Consultar Estratégia',
            highlight: true,
            tag: 'MAIS POPULAR'
        },
        {
            name: 'Enterprise',
            price: 'Sob Consulta',
            period: 'Solução Personalizada',
            features: [
                'Gestão Full-Service',
                'Cobertura de Eventos',
                'Produção de Vídeo Profissional',
                'Gerente de Conta Dedicado',
                'Consultoria Estratégica Semanal',
                'Relatórios de BI Avançados'
            ],
            cta: 'Falar com Consultor',
            highlight: false
        }
    ]
};