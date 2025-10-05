// src/data/services.js
// Service catalog with categories and icon components
import {
  Megaphone,
  PenTool,
  BarChart3,
  Cpu,
  Gauge,
  Layers,
  Zap,
  Globe,
} from 'lucide-react';

const services = [
  {
    icon: Megaphone,
    title: 'Performance Marketing',
    description:
      'Paid social and search with rigorous testing, creative iteration, and clear targets.',
    href: '/services#performance',
    category: 'media-buying',
  },
  {
    icon: PenTool,
    title: 'Creative Production',
    description:
      'Modular UGC, statics, and video ads built from insights—not guesswork.',
    href: '/services#creative',
    category: 'creative',
  },
  {
    icon: Gauge,
    title: 'CRO & Landing Pages',
    description:
      'Message-market fit, offer testing, and conversion flows that reduce friction.',
    href: '/services#cro',
    category: 'cro',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Attribution',
    description:
      'Source-of-truth dashboards, experiment tagging, and incrementality checks.',
    href: '/services#analytics',
    category: 'analytics',
  },
  {
    icon: Cpu,
    title: 'Marketing Automation',
    description:
      'Lifecycle automation, personalization, and routing to maximize LTV.',
    href: '/services#automation',
    category: 'automation',
  },
  {
    icon: Layers,
    title: 'White Label Solutions',
    description:
      'Your brand, our operators. Resell our modules with seamless handoffs.',
    href: '/white-label',
    category: 'white-label',
  },
  {
    icon: Zap,
    title: 'Rapid Experimentation',
    description:
      'Weekly sprints across channels and creatives to find wins faster.',
    href: '/services#experimentation',
    category: 'media-buying',
  },
  {
    icon: Globe,
    title: 'International Expansion',
    description:
      'Go-to-market playbooks for new geos, localized for culture and compliance.',
    href: '/services#intl',
    category: 'strategy',
  },
];

export default services;