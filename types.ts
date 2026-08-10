
import type { LucideIcon } from 'lucide-react';

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlight?: boolean;
  tag?: string;
  cta: string;
};

export type PainPoint = {
  title: string;
  description: string;
  icon?: LucideIcon;
};

export type Benefit = {
  title: string;
  description: string;
  icon?: LucideIcon;
};

export type DeliverableItem = {
  title: string;
  description: string;
  image?: string;
};

export type ServiceData = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  gradient?: string;
  painPoints?: PainPoint[];
  benefits?: Benefit[];
  deliverables: {
    title: string;
    items: DeliverableItem[];
  };
  pricing: PricingPlan[];
};
