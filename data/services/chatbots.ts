import { MessageSquare } from 'lucide-react';

export const chatbots = {
    id: 'chatbots',
    title: 'Chatbots com IA',
    subtitle: 'Atendimento 24/ 7 sem falhas.',
    description: 'Automatize seu suporte e vendas com inteligência artificial que entende o contexto e converte leads enquanto você dorme.',
    icon: MessageSquare,
    gradient: 'from-cyan-500 to-blue-900',
    painPoints: [
        { title: 'Vendas Perdidas Fora do Horário Comercial', description: 'Cliente interessado às 23h não recebe resposta e compra do concorrente. 67% dos clientes esperam resposta imediata.' },
        { title: 'Equipe Sobrecarregada com Perguntas Repetitivas', description: 'Atendentes gastam 70% do tempo respondendo sempre as mesmas coisas. Custo alto de pessoal para perguntas básicas.' },
        { title: 'Experiência do Cliente Inconsistente', description: 'Atendentes diferentes, respostas diferentes. Informações erradas ou incompletas. Tempo de espera longo frustra clientes.' },
        { title: 'Impossível Escalar Atendimento', description: 'Para atender mais, precisa contratar mais gente (custo linear). Picos de demanda causam gargalos.' },
        { title: 'Dados de Clientes Desperdiçados', description: 'Conversas perdidas sem registro estruturado. Impossível analisar padrões e melhorar. Oportunidades de upsell não identificadas.' }
    ],
    benefits: [
        { title: 'Atendimento 24/7/365 Sem Custo Adicional', description: 'Cliente recebe resposta instantânea a qualquer hora. Fim de semana, feriado, madrugada = vendas acontecendo.' },
        { title: 'Equipe Focada no Que Realmente Importa', description: 'Chatbot resolve 80% das dúvidas automaticamente. Atendentes humanos só para casos complexos e fechamento de vendas.' },
        { title: 'Experiência Premium e Personalizada', description: 'Cada cliente recebe atenção imediata e personalizada. IA aprende com cada conversa e melhora continuamente.' },
        { title: 'Escalabilidade Infinita', description: 'Atenda 1 ou 10.000 clientes simultaneamente sem diferença de custo. Picos de demanda? Chatbot não se cansa.' },
        { title: 'Inteligência de Negócio em Tempo Real', description: 'Toda conversa vira dado estruturado. Identifica padrões, objeções, oportunidades. Dashboards em tempo real.' }
    ],
    deliverables: {
        title: 'Sistema de Chatbot Inteligente',
        items: [
            {
                title: 'Arquitetura de Conversação (IA)',
                description: 'Desenho de fluxos lógicos e treinamento de linguagem natural (NLP).',
                image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2865&auto=format&fit=crop'
            },
            {
                title: 'Base de Conhecimento Customizada',
                description: 'A IA aprende tudo sobre seus produtos, políticas e objeções de vendas.',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2960&auto=format&fit=crop'
            },
            {
                title: 'Integração Omnichannel',
                description: 'WhatsApp, Instagram, Messenger e Website centralizados na mesma IA.',
                image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop'
            },
            {
                title: 'Qualificação e Transbordo Seguro',
                description: 'IA qualifica o lead e passa para um vendedor humano apenas quando pronto.',
                image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Dashboards Analíticos',
                description: 'Volume de conversas, métricas de resolução e tempo de resposta em tempo real.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Fluxo Estruturado',
            price: 'Sob Consulta',
            period: 'Automação Sob Medida',
            features: [
                'Fluxo de botões inteligente',
                'Integração WhatsApp Business',
                'Integração Facebook Messenger',
                'Widget para Website incluso',
                'Respostas automáticas 24/7',
                'Painel de controle de leads'
            ],
            cta: 'Consultar Automação',
            highlight: false
        },
        {
            name: 'IA Cognitiva',
            price: 'Sob Consulta',
            period: 'Automação Sob Medida',
            features: [
                'Inteligência Artificial (NLP)',
                'Esclarecimento de dúvidas complexas',
                'Realização de ações (Agendamentos)',
                'Treinamento com dados da empresa',
                'Multicanais (Whats, FB, Web)',
                'Transbordo para humano'
            ],
            cta: 'Consultar IA',
            highlight: true,
            tag: 'RECOMENDADO'
        }
    ]
};
