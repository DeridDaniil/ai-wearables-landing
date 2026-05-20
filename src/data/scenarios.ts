import { HeartPulse, Map, Languages, Briefcase, Activity } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ScenarioStep {
  label: string;
  /** One of: Sense / Understand / Assist */
  phase: 'Sense' | 'Understand' | 'Assist';
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short device chips shown in the list + dashboard. */
  tags: string[];
  /** One-line interpretation of what the AI actually does. */
  aiInsight: string;
  /** Devices participating in this scenario. */
  devices: string[];
  /** Mini Sense -> Understand -> Assist flow. */
  steps: ScenarioStep[];
  /** Small highlighted metric for the dashboard stat card. */
  metricValue: string;
  metricLabel: string;
  /** Closing one-line user benefit. */
  benefit: string;
}

export const scenarios: Scenario[] = [
  {
    id: 'morning',
    title: 'Morning Health Check',
    description:
      'A ring and watch analyze sleep, recovery, stress and readiness before the day starts.',
    icon: HeartPulse,
    tags: ['Ring', 'Watch', 'Recovery'],
    aiInsight:
      'Your body signals are translated into a simple readiness recommendation.',
    devices: ['Smart Ring', 'Smart Watch'],
    steps: [
      { label: 'Sleep signals', phase: 'Sense' },
      { label: 'Recovery analysis', phase: 'Understand' },
      { label: 'Morning recommendation', phase: 'Assist' },
    ],
    metricValue: '86%',
    metricLabel: 'Readiness',
    benefit: 'Start the day knowing exactly how much your body can give.',
  },
  {
    id: 'city',
    title: 'City Navigation',
    description:
      'Smart glasses help the user move through an unfamiliar city without constantly checking a phone.',
    icon: Map,
    tags: ['Glasses', 'Navigation', 'AR'],
    aiInsight:
      'Visual directions and contextual hints appear at the right moment.',
    devices: ['Smart Glasses', 'AI Earbuds'],
    steps: [
      { label: 'Location context', phase: 'Sense' },
      { label: 'Route understanding', phase: 'Understand' },
      { label: 'Visual guidance', phase: 'Assist' },
    ],
    metricValue: '−70%',
    metricLabel: 'Fewer screen checks',
    benefit: 'Stay present in the city instead of staring at a screen.',
  },
  {
    id: 'translation',
    title: 'Live Translation',
    description:
      'AI earbuds support natural conversation across languages with real-time voice translation.',
    icon: Languages,
    tags: ['Earbuds', 'Language', 'Real-time'],
    aiInsight:
      'Speech becomes an intelligent audio layer without interrupting the conversation.',
    devices: ['AI Earbuds', 'Smart Glasses'],
    steps: [
      { label: 'Voice capture', phase: 'Sense' },
      { label: 'Language processing', phase: 'Understand' },
      { label: 'Natural response', phase: 'Assist' },
    ],
    metricValue: 'Real-time',
    metricLabel: 'Translation delay',
    benefit: 'Talk with anyone, anywhere, without a language barrier.',
  },
  {
    id: 'meeting',
    title: 'Work Meeting',
    description:
      'A wearable assistant captures key ideas, action points and follow-ups during a meeting.',
    icon: Briefcase,
    tags: ['Assistant', 'Summary', 'Focus'],
    aiInsight:
      'The meeting becomes searchable, summarized and easier to act on.',
    devices: ['Wearable Assistant', 'AI Earbuds'],
    steps: [
      { label: 'Conversation capture', phase: 'Sense' },
      { label: 'Key point extraction', phase: 'Understand' },
      { label: 'Action summary', phase: 'Assist' },
    ],
    metricValue: 'Ready',
    metricLabel: 'Summary after meeting',
    benefit: 'Leave every meeting with the decisions already written down.',
  },
  {
    id: 'training',
    title: 'Training Session',
    description:
      'A smart watch and earbuds help monitor performance, recovery and pacing during movement.',
    icon: Activity,
    tags: ['Watch', 'Earbuds', 'Ring'],
    aiInsight:
      'Body signals and motion data become real-time coaching feedback.',
    devices: ['Smart Watch', 'AI Earbuds', 'Smart Ring'],
    steps: [
      { label: 'Motion tracking', phase: 'Sense' },
      { label: 'Load analysis', phase: 'Understand' },
      { label: 'Coaching cue', phase: 'Assist' },
    ],
    metricValue: 'Smarter',
    metricLabel: 'Training load',
    benefit: 'Train at the right intensity without guessing.',
  },
];
