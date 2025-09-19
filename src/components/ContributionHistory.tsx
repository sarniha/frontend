import React from 'react';
import { Calendar, DollarSign, MessageCircle } from 'lucide-react';
import { Contribution } from '../types/contribution';

interface ContributionHistoryProps {
  contributions: Contribution[];
}

const typeColors = {
  scholarship: 'bg-blue-100 text-blue-800 border-blue-200',
  research: 'bg-purple-100 text-purple-800 border-purple-200',
  infrastructure: 'bg-green-100 text-green-800 border-green-200',
  general: 'bg-rose-100 text-rose-800 border-rose-200'
};

const typeNames = {
  scholarship: 'Scholarship',
  research: 'Research',
  infrastructure: 'Infrastructure',
  general: 'General'
};

export const ContributionHistory: React.FC<ContributionHistoryProps> = ({ contributions }) => {
  if (contributions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <DollarSign size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No contributions yet</h3>
        <p className="text-gray-500">Make your first contribution to start tracking your impact!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Your Contribution History</h3>
      
      {contributions.map((contribution) => (
        <div key={contribution.id} className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${typeColors[contribution.type]}`}>
                {typeNames[contribution.type]}
              </span>
              <span className="text-2xl font-bold text-gray-900">
                ${contribution.amount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar size={16} className="mr-1" />
              {contribution.date.toLocaleDateString()}
            </div>
          </div>
          
          {contribution.message && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-start space-x-2">
                <MessageCircle size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700 italic">{contribution.message}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};