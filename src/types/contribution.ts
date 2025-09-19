export interface Contribution {
  id: string;
  type: 'scholarship' | 'general' | 'research' | 'infrastructure';
  amount: number;
  date: Date;
  message?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  threshold: number;
  earned: boolean;
  earnedDate?: Date;
  color: string;
}

export interface ContributionStats {
  totalAmount: number;
  contributionCount: number;
  badges: Badge[];
  currentLevel: string;
}