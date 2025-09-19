import { useState, useCallback, useMemo } from 'react';
import { Contribution, Badge, ContributionStats } from '../types/contribution';
import { badgeTemplates } from '../data/badges';




export const useContributions = () => {
  const [contributions, setContributions] = useState<Contribution[]>([
    // Sample data
    {
      id: '1',
      type: 'scholarship',
      amount: 500,
      date: new Date('2024-01-15'),
      message: 'Supporting the next generation of scholars!'
    },
    {
      id: '2',
      type: 'research',
      amount: 250,
      date: new Date('2024-02-20'),
    }
  ]);

  const addContribution = useCallback((newContribution: Omit<Contribution, 'id' | 'date'>) => {
    const contribution: Contribution = {
      ...newContribution,
      id: Date.now().toString(),
      date: new Date()
    };
    
    setContributions(prev => [contribution, ...prev]);
    return contribution;
  }, []);

  const stats: ContributionStats = useMemo(() => {
    const totalAmount = contributions.reduce((sum, c) => sum + c.amount, 0);
    const scholarshipCount = contributions.filter(c => c.type === 'scholarship').length;
    
    const badges: Badge[] = badgeTemplates.map(template => {
      let earned = false;
      let earnedDate: Date | undefined;

      if (template.id === 'scholar-maker') {
        earned = scholarshipCount >= 3;
      } else {
        earned = totalAmount >= template.threshold;
      }

      if (earned) {
        // Find the contribution that earned this badge
        const earnedContribution = contributions
          .sort((a, b) => a.date.getTime() - b.date.getTime())
          .find((_, index, arr) => {
            const runningTotal = arr.slice(0, index + 1).reduce((sum, c) => sum + c.amount, 0);
            return runningTotal >= template.threshold;
          });
        earnedDate = earnedContribution?.date;
      }

      return {
        ...template,
        earned,
        earnedDate
      };
    });

    let currentLevel = 'New Contributor';
    if (totalAmount >= 5000) currentLevel = 'Guardian';
    else if (totalAmount >= 2500) currentLevel = 'Champion';
    else if (totalAmount >= 1000) currentLevel = 'Benefactor';
    else if (totalAmount >= 500) currentLevel = 'Patron';
    else if (totalAmount > 0) currentLevel = 'Supporter';

    return {
      totalAmount,
      contributionCount: contributions.length,
      badges,
      currentLevel
    };
  }, [contributions]);

  return {
    contributions,
    addContribution,
    stats
  };
};