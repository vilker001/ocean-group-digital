import { BarChart3 } from 'lucide-react';

export const traffic = {
    id: 'traffic',
    title: 'Tráfego Pago',
    subtitle: 'Resultados Rápidos. Crescimento Exponencial.',
    description: 'Transforme cada metical investido em lucro. Campanhas de alta performance que colocam sua marca na frente de quem está pronto para comprar.',
    icon: BarChart3,
    gradient: 'from-green-500 to-emerald-900',
    painPoints: [
        { title: 'Dinheiro Jogado Fora', description: 'Anúncios sem estratégia = desperdício. Cliques caros de quem nunca vai comprar. Orçamento queimado sem retorno.' },
        { title: 'Crescimento Lento e Imprevisível', description: 'Dependência de crescimento orgânico. Impossível escalar rapidamente. Competição ganha clientes mais rápido.' },
        { title: 'Targeting Errado', description: 'Anúncios para pessoas erradas. Taxa de conversão baixíssima. Impressões sem valor.' },
        { title: 'Sem Dados Para Otimizar', description: 'Não sabe qual anúncio converte. Impossível melhorar sem testes. Cada campanha começa do zero.' },
        { title: 'Concorrência Te Ultrapassando', description: 'Enquanto você testa, eles vendem. Market share sendo roubado. Top of mind vai para quem aparece mais.' }
    ],
    benefits: [
        { title: 'ROI Previsível e Escalável', description: 'Sabe exatamente quanto investe e quanto retorna. R$1 investido = R$3-5 de retorno. Escalabilidade proporcional.' },
        { title: 'Crescimento Acelerado', description: 'Resultados em dias, não meses. Capacidade de dominar mercado rapidamente. Testes rápidos, pivots ágeis.' },
        { title: 'Precisão Cirúrgica', description: 'Anúncios para exatamente quem quer comprar. Remarketing e Lookalike encontram clientes ideais.' },
        { title: 'Otimização Contínua', description: 'A/B testing constante. Machine learning otimizando lances. Ajustes diários baseados em performance.' },
        { title: 'Dominação de Mercado', description: 'Presença massiva = top of mind. Concorrência fica para trás. Market share cresce consistentemente.' }
    ],
    deliverables: {
        title: 'Gestão Profissional de Tráfego Pago',
        items: [
            {
                title: 'Estratégia e Análise de Mercado',
                description: 'Criação de personas e definição de KPIs claros para as campanhas.',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
            },
            {
                title: 'Configuração Técnica Avançada',
                description: 'Instalação de Pixels, tags de conversão e estruturação de públicos.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Criativos e Copywriting',
                description: 'Desenvolvimento de textos persuasivos e imagens focadas em alta conversão.',
                image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop'
            },
            {
                title: 'Otimização Diária de Lances',
                description: 'Acompanhamento constante para reduzir o Custo por Clique (CPC).',
                image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Dashboards em Tempo Real',
                description: 'Relatórios transparentes mostrando cada centavo investido e retornado.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Gestão de Mídia',
            price: 'Sob Consulta',
            period: 'Taxa Mensal ou % do Budget',
            features: [
                'Google Ads e Meta Ads',
                'Criação de Criativos (até 10/mês)',
                'Relatórios Semanais',
                'Reunião Mensal'
            ],
            cta: 'Solicitar Orçamento',
            highlight: false
        },
        {
            name: 'Performance Total',
            price: 'Sob Consulta',
            period: 'Taxa Fixa + Performance',
            features: [
                'Todas as plataformas (TikTok, LinkedIn)',
                'Criativos Ilimitados',
                'Dashboards Personalizados',
                'Consultoria Estratégica Quinzenal',
                'Otimização de Landing Pages'
            ],
            cta: 'Falar com Especialista',
            highlight: true,
            tag: 'ALTA PERFORMANCE'
        }
    ]
};
