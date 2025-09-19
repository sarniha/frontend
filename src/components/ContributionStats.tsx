import React from 'react';
import { TrendingUp, Award, Target, Users } from 'lucide-react';
import { ContributionStats as IContributionStats } from '../types/contribution';

interface ContributionStatsProps {
  stats: IContributionStats;
}

export const ContributionStats: React.FC<ContributionStatsProps> = ({ stats }) => {
  const impactMetrics = [
    {
      icon: TrendingUp,
      label: 'Total Contributed',
      value: `$${stats.totalAmount.toLocaleString()}`,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      icon: Target,
      label: 'Contributions Made',
      value: stats.contributionCount.toString(),
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      icon: Award,
      label: 'Badges Earned',
      value: stats.badges.filter(b => b.earned).length.toString(),
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      icon: Users,
      label: 'Current Level',
      value: stats.currentLevel,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {impactMetrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div key={index} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 card-hover animate-slideInRight" style={{animationDelay: `${index * 0.1}s`}}>
            <div className={`w-16 h-16 ${metric.bg} rounded-2xl flex items-center justify-center mb-4 shadow-lg animate-float`} style={{animationDelay: `${index * 0.5}s`}}>
              <Icon size={28} className={metric.color} />
            </div>
            <p className="text-base font-semibold text-gray-600 mb-2">{metric.label}</p>
            <p className="text-3xl font-bold text-gray-900 gradient-text">{metric.value}</p>
          </div>
        );
      })}
    </div>
  );
};