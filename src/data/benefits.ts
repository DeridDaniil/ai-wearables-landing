import { MonitorOff, Zap, Fingerprint } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  metric: string;
  metricLabel: string;
}

export const benefits: Benefit[] = [
  {
    id: 'less-screen',
    title: 'Less Screen Time',
    description:
      'AI wearables reduce the need to constantly open a phone or app.',
    icon: MonitorOff,
    metric: '−40%',
    metricLabel: 'screen interactions',
  },
  {
    id: 'real-time',
    title: 'Real-Time Assistance',
    description:
      'Help appears exactly when it is needed, not after the moment has passed.',
    icon: Zap,
    metric: '<1s',
    metricLabel: 'contextual response',
  },
  {
    id: 'personal',
    title: 'More Personal Technology',
    description:
      'Wearables can understand habits, environment, and body signals more deeply than traditional devices.',
    icon: Fingerprint,
    metric: '24/7',
    metricLabel: 'ambient awareness',
  },
];
