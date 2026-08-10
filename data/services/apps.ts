import { LayoutDashboard } from 'lucide-react';

export const apps = {
    id: 'apps',
    title: 'Aplicações para Gestão',
    subtitle: 'Controle Total. Decisões Inteligentes.',
    description: 'Sistemas customizados que centralizam sua operação, eliminam planilhas e erros manuais, e transformam dados em lucro.',
    icon: LayoutDashboard,
    gradient: 'from-blue-600 to-blue-950',
    painPoints: [
        { title: 'Caos Operacional Que Custa Dinheiro', description: 'Planilhas desatualizadas, informações duplicadas. Erros humanos que causam perdas financeiras. Impossível saber a situação real do negócio.' },
        { title: 'Decisões no Escuro (Sem Dados)', description: 'Gestão baseada em "feeling", não em números. Não sabe produtos mais lucrativos. Desperdício não identificado.' },
        { title: 'Equipe Improdutiva', description: 'Tarefas manuais que sistemas automatizam. Retrabalho constante. Comunicação fragmentada.' },
        { title: 'Crescimento Bloqueado', description: 'Processos não escaláveis. Contratar mais gente = único jeito de crescer. Gargalos em todos os setores.' },
        { title: 'Vulnerabilidade e Risco', description: 'Dados não protegidos (planilhas, papéis). Dependência de pessoas específicas. Sem controle de acessos.' }
    ],
    benefits: [
        { title: 'Controle Total em Tempo Real', description: 'Visão 360º do negócio em um clique. Dados atualizados automaticamente. Acesso de qualquer lugar (nuvem).' },
        { title: 'Decisões Inteligentes e Lucrativas', description: 'Relatórios automáticos, identificação de padrões e oportunidades. Previsões baseadas em histórico.' },
        { title: 'Produtividade Multiplicada', description: 'Automação de tarefas repetitivas. Workflows otimizados. Menos erros, mais eficiência.' },
        { title: 'Escalabilidade Sem Limites', description: 'Mesma equipe, 10x mais capacidade. Processos padronizados e replicáveis. Crescimento sem aumentar custos proporcionalmente.' },
        { title: 'Segurança e Profissionalismo', description: 'Dados protegidos e com backup. Controle de acesso por nível. Rastreabilidade total e compliance.' }
    ],
    deliverables: {
        title: 'Sistema de Gestão Personalizado',
        items: [
            {
                title: 'Análise de Processos e Mapeamento',
                description: 'Entendimento profundo do fluxo de trabalho da sua empresa.',
                image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=2664&auto=format&fit=crop'
            },
            {
                title: 'Desenvolvimento Personalizado',
                description: 'Soluções Web e Mobile adaptadas milimetricamente às suas necessidades.',
                image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2831&auto=format&fit=crop'
            },
            {
                title: 'Módulos Integrados',
                description: 'Financeiro, Vendas, RH e Estoque comunicando perfeitamente.',
                image: 'https://images.unsplash.com/photo-1551288049-befda4e38f71?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Dashboards Inteligentes (BI)',
                description: 'Gráficos interativos para tomada de decisão em tempo real.',
                image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Treinamento de Equipe',
                description: 'Capacitamos seu time para extrair valor máximo da nova tecnologia.',
                image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Pequenas Empresas',
            price: 'Sob Consulta',
            period: 'Setup + Mensal',
            features: [
                'Módulos Essenciais (Vendas + Finanças)',
                'Até 5 usuários',
                'Suporte por email',
                'Backup diário'
            ],
            cta: 'Cotar Sistema',
            highlight: false
        },
        {
            name: 'Business Pro',
            price: 'Sob Consulta',
            period: 'Setup + Mensal',
            features: [
                'Todos os Módulos',
                'Usuários Ilimitados',
                'App Mobile Incluso',
                'API de Integração',
                'Gerente de Sucesso',
                'Relatórios Personalizados'
            ],
            cta: 'Cotar Sistema',
            highlight: true
        }
    ]
};
