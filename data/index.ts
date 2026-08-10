
import { ServiceData } from '../types';
import { socialMedia } from './services/social-media';
import { chatbots } from './services/chatbots';
import { websites } from './services/websites';
import { apps } from './services/apps';
import { systems } from './services/systems';
import { traffic } from './services/traffic';
import { content } from './services/content';

export const servicesData: Record<string, ServiceData> = {
    'social-media': socialMedia,
    'chatbots': chatbots,
    'websites': websites,
    'apps': apps,
    'systems': systems,
    'traffic': traffic,
    'content': content
};

import { Zap } from 'lucide-react';

export const defaultService: ServiceData = {
    id: 'generic',
    title: 'Solução Premium Ocean',
    subtitle: 'Excelência Digital',
    description: 'Esta solução é customizada para as necessidades específicas do seu negócio. Entre em contato para um orçamento detalhado.',
    icon: Zap,
    gradient: 'from-slate-700 to-slate-900',
    painPoints: [],
    benefits: [],
    deliverables: { title: 'Solução Personalizada', items: [] },
    pricing: [
        {
            name: 'Consultoria Inicial',
            price: 'Sob Consulta',
            period: 'Sessão Estratégica',
            features: ['Diagnóstico Completo', 'Plan de Ação', 'Roadmap de Implementação'],
            cta: 'Falar com Especialista',
            highlight: false
        }
    ]
};
