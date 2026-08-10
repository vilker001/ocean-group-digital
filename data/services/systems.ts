import { Headset } from 'lucide-react';

export const systems = {
    id: 'systems',
    title: 'Sistemas de Atendimento',
    subtitle: 'Clientes Felizes. Equipe Organizada.',
    description: 'Centralize todos os canais de atendimento em uma única plataforma. Elimine o caos, reduza o tempo de resposta e aumente a satisfação do cliente.',
    icon: Headset,
    gradient: 'from-orange-500 to-red-900',
    painPoints: [
        { title: 'Clientes Frustrados e Perdidos', description: 'Tempo de espera longo, perda de conversas e contexto. Cliente precisa repetir informações. Experiência ruim = não volta mais.' },
        { title: 'Equipe Desorganizada', description: 'Múltiplas ferramentas (WhatsApp, email, telefone). Impossível rastrear histórico. Casos perdidos ou esquecidos.' },
        { title: 'Sem Métricas, Sem Melhoria', description: 'Não sabe tempo médio de resposta. Impossível medir satisfação. Produtividade da equipe desconhecida.' },
        { title: 'Escalabilidade Impossível', description: 'Mais clientes = caos maior. Precisa contratar mais sem garantia de melhora.' },
        { title: 'Oportunidades de Venda Perdidas', description: 'Sem upsell estruturado. Não sabe momento certo de abordar. Follow-up manual falho.' }
    ],
    benefits: [
        { title: 'Clientes Encantados', description: 'Atendimento rápido e eficiente. Histórico completo. Experiência omnichannel unificada.' },
        { title: 'Equipe Produtiva e Feliz', description: 'Tudo em um só lugar. Distribuição inteligente de chamados. Automações que poupam tempo.' },
        { title: 'Gestão Baseada em Dados', description: 'Métricas em tempo real. Identificação de gargalos. Análise de sentimento.' },
        { title: 'Crescimento Sustentável', description: 'Atende 10x mais com mesma equipe. Qualidade mantida. Processos escaláveis.' },
        { title: 'Receita Ampliada', description: 'Upsell automatizado. Recuperação de clientes inativos.' }
    ],
    deliverables: {
        title: 'Sistema de Atendimento Omnichannel',
        items: [
            {
                title: 'Plataforma Multicanal Unificada',
                description: 'WhatsApp, Email, Chat e Redes Sociais no mesmo ecrã.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Gestão de Tickets Inteligente',
                description: 'Organização automática e SLA para garantir respostas rápidas.',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
            },
            {
                title: 'Automações e Fluxos',
                description: 'Respostas rápidas e formulários de triagem que poupam tempo.',
                image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2831&auto=format&fit=crop'
            },
            {
                title: 'Base de Conhecimento (FAQ)',
                description: 'Biblioteca de respostas prontas para a equipe ou autoatendimento.',
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Dashboards de Performance',
                description: 'Métricas claras sobre tempo médio de resposta e satisfação (CSAT).',
                image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Atendimento Pro',
            price: 'Sob Consulta',
            period: 'Por Atendente/Mês',
            features: [
                'Canais Ilimitados',
                'Automações Básicas',
                'Relatórios Mensais',
                'Suporte em Horário Comercial'
            ],
            cta: 'Consultar Valor',
            highlight: false
        },
        {
            name: 'Enterprise',
            price: 'Sob Consulta',
            period: 'Projeto Personalizado',
            features: [
                'API Aberta',
                'Gestor Dedicado',
                'SLA Garantido',
                'Treinamento on-site',
                'Análise de Sentimento (IA)'
            ],
            cta: 'Falar com Consultor',
            highlight: true
        }
    ]
};
