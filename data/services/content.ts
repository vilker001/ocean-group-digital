import { Clapperboard } from 'lucide-react';

export const content = {
    id: 'content',
    title: 'Produção de Conteúdo',
    subtitle: 'Narrativas que Engajam. Imagens que Vendem.',
    description: 'Transforme a percepção da sua marca com conteúdo visual de alto impacto. Vídeos, fotos e designs que contam sua história e converte.',
    icon: Clapperboard,
    gradient: 'from-pink-500 to-rose-900',
    painPoints: [
        { title: 'Conteúdo Genérico Que Não Vende', description: 'Posts feitos às pressas, sem estratégia. Fotos amadoras que espantam clientes. Vídeos tremidos e mal editados.' },
        { title: 'Inconsistência Que Mata Alcance', description: 'Posta quando lembra. Algoritmo pune irregularidade. Impossível criar hábito no público.' },
        { title: 'Tempo Precioso Desperdiçado', description: 'Você/equipe gastam horas criando conteúdo. Tempo que deveria estar em vendas/operação. Resultado não compensa esforço.' },
        { title: 'Oportunidades de Impacto Perdidas', description: 'Eventos sem cobertura profissional. Momentos importantes mal registrados. Conteúdo que poderia viralizar, mas não viraliza.' },
        { title: 'Diferenciação Zero', description: 'Conteúdo igual ao de todos. Impossível se destacar. Scroll infinito sem parar no seu post.' }
    ],
    benefits: [
        { title: 'Conteúdo Que Para o Scroll', description: 'Qualidade visual cinematográfica. Narrativa envolvente. Editing profissional. Pessoas param para assistir/ler.' },
        { title: 'Consistência Que Constrói Marca', description: 'Publicações regulares e estratégicas. Algoritmo favorece. Público cria hábito de consumir.' },
        { title: 'Foco no Que Importa', description: 'Você cuida do negócio. Nós cuidamos do conteúdo. ROI do seu tempo multiplicado.' },
        { title: 'Momentos Eternizados e Monetizados', description: 'Eventos registrados profissionalmente. Conteúdo que gera vendas futuras. Acervo de mídia reutilizável.' },
        { title: 'Autoridade e Diferenciação', description: 'Conteúdo único, impossível de copiar. Posicionamento claro. Identidade visual forte.' }
    ],
    deliverables: {
        title: 'Produção Completa de Conteúdo',
        items: [
            {
                title: 'Fotografia Profissional',
                description: 'Imagens de produtos e equipe com estética premium de estúdio.',
                image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Videografia e Movimento',
                description: 'Produção de Reels, vídeos institucionais e coberturas completas.',
                image: 'https://images.unsplash.com/photo-1627914099516-5c58a8a65eb6?q=80&w=2800&auto=format&fit=crop'
            },
            {
                title: 'Design Gráfico e Artes',
                description: 'Banners, posts e materiais gráficos alinhados à sua identidade.',
                image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=3028&auto=format&fit=crop'
            },
            {
                title: 'Drone e Tomadas Aéreas',
                description: 'Gravações 4K aéreas para perspectivas grandiosas e impactantes.',
                image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2940&auto=format&fit=crop'
            },
            {
                title: 'Copywriting e Editorial',
                description: 'Textos persuasivos que prendem a atenção e vendem o seu serviço.',
                image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2940&auto=format&fit=crop'
            }
        ]
    },
    pricing: [
        {
            name: 'Básico',
            price: 'Sob Consulta',
            period: 'Assinatura Mensal',
            features: [
                '4 posts/semana (16/mês)',
                '2 Reels + 2 Artes',
                'Copywriting Incluso',
                'Planejamento mensal'
            ],
            cta: 'Ver Detalhes',
            highlight: false
        },
        {
            name: 'Profissional',
            price: 'Sob Consulta',
            period: 'Assinatura Mensal',
            features: [
                '5 posts/semana (20/mês)',
                '2 Reels + 3 Artes',
                'Copywriting e Planejamento',
                '1 Ensaio Fotográfico/mês'
            ],
            cta: 'Ver Detalhes',
            highlight: true,
            tag: 'MAIS POPULAR'
        },
        {
            name: 'Enterprise',
            price: 'Sob Consulta',
            period: 'Assinatura Mensal',
            features: [
                '7 posts/semana (28/mês)',
                '3 Reels + 4 Artes',
                '2 Ensaios Fotográficos/mês',
                '1 Cobertura de Evento/mês',
                'Drone Disponível'
            ],
            cta: 'Ver Detalhes',
            highlight: false
        }
    ]
};
