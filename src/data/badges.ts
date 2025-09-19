import { Badge } from '../types/contribution';

export const badgeTemplates: Omit<Badge, 'earned' | 'earnedDate'>[] = [
  {
    id: 'supporter',
    name: 'Supporter',
    description: 'Made your first contribution',
    icon: '🌟',
    threshold: 1,
    color: 'bg-blue-500'
  },
  {
    id: 'patron',
    name: 'Patron',
    description: 'Contributed $500 or more',
    icon: '🏆',
    threshold: 500,
    color: 'bg-purple-500'
  },
  {
    id: 'benefactor',
    name: 'Benefactor',
    description: 'Contributed $1,000 or more',
    icon: '💎',
    threshold: 1000,
    color: 'bg-indigo-500'
  },
  {
    id: 'champion',
    name: 'Education Champion',
    description: 'Contributed $2,500 or more',
    icon: '👑',
    threshold: 2500,
    color: 'bg-yellow-500'
  },
  {
    id: 'guardian',
    name: 'Knowledge Guardian',
    description: 'Contributed $5,000 or more',
    icon: '🛡️',
    threshold: 5000,
    color: 'bg-emerald-500'
  },
  {
    id: 'scholar-maker',
    name: 'Scholar Maker',
    description: 'Funded at least 3 scholarships',
    icon: '📚',
    threshold: 0, // Special badge for scholarship count
    color: 'bg-rose-500'
  }
];