import { Glasses, CircleDot, Watch, Headphones, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Device {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  functions: string[];
  /** Product photo (WebP, 1:1). */
  image: string;
}

export const devices: Device[] = [
  {
    id: 'glasses',
    name: 'Smart Glasses',
    icon: Glasses,
    description:
      'Smart glasses add a digital layer to the real world with visual assistance, navigation, real-time translation, contextual notifications, cameras, and AR interfaces.',
    functions: [
      'Visual assistance',
      'Navigation',
      'Real-time translation',
      'Contextual notifications',
      'Camera and AR layer',
    ],
    image: '/images/devices/glasses.webp',
  },
  {
    id: 'rings',
    name: 'Smart Rings',
    icon: CircleDot,
    description:
      'Smart rings make health tracking minimal, invisible, and continuous. They can monitor sleep, heart rate, stress signals, recovery, and body rhythms.',
    functions: [
      'Sleep tracking',
      'Heart rate',
      'Stress signals',
      'Recovery score',
      'Minimal health monitoring',
    ],
    image: '/images/devices/ring.webp',
  },
  {
    id: 'watches',
    name: 'Smart Watches',
    icon: Watch,
    description:
      'Smart watches are becoming AI health and productivity hubs. They combine activity data, health insights, notifications, emergency alerts, and personal recommendations.',
    functions: [
      'Activity tracking',
      'Health insights',
      'AI coach',
      'Notifications',
      'Emergency alerts',
    ],
    image: '/images/devices/watch.webp',
  },
  {
    id: 'earbuds',
    name: 'AI Earbuds',
    icon: Headphones,
    description:
      'AI earbuds turn sound into an intelligent interface. They can support translation, voice assistants, noise control, meeting summaries, and hands-free interaction.',
    functions: [
      'Voice assistant',
      'Real-time translation',
      'Noise control',
      'Meeting summaries',
      'Hands-free interaction',
    ],
    image: '/images/devices/earbuds.webp',
  },
  {
    id: 'assistants',
    name: 'Wearable Assistants',
    icon: Sparkles,
    description:
      'Screenless wearable assistants focus on quick capture, reminders, contextual awareness, personal automation, and ambient AI interaction.',
    functions: [
      'Context awareness',
      'Reminders',
      'Quick capture',
      'Personal automation',
      'Screenless AI interaction',
    ],
    image: '/images/devices/assistant.webp',
  },
];
