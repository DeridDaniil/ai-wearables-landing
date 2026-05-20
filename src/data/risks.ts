import {
  Lock,
  Activity,
  Eye,
  Camera,
  Link2,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Risk {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const risks: Risk[] = [
  {
    id: 'privacy',
    title: 'Privacy',
    description:
      'AI wearables may collect sensitive personal and environmental data.',
    icon: Lock,
  },
  {
    id: 'biometric',
    title: 'Biometric Data',
    description: 'Health and body signals require careful protection.',
    icon: Activity,
  },
  {
    id: 'tracking',
    title: 'Constant Tracking',
    description:
      'Always-on sensors can create new risks around surveillance and control.',
    icon: Eye,
  },
  {
    id: 'cameras',
    title: 'Cameras and Microphones',
    description:
      'Smart glasses and earbuds raise questions about recording, consent, and public spaces.',
    icon: Camera,
  },
  {
    id: 'dependency',
    title: 'Dependency',
    description: 'Users may become too dependent on AI suggestions.',
    icon: Link2,
  },
  {
    id: 'security',
    title: 'Data Security',
    description:
      'Personal wearable data must be protected from misuse, leaks, and unauthorized access.',
    icon: ShieldCheck,
  },
];
