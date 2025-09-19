import React, { useState } from 'react';
import { Heart, GraduationCap, Microscope, Building } from 'lucide-react';
import { Contribution } from '../types/contribution';

interface DonationFormProps {
  onSubmit: (contribution: Omit<Contribution, 'id' | 'date'>) => void;
}

const contributionTypes = [
  { type: 'scholarship' as const, name: 'Scholarship Fund', icon: GraduationCap, color: 'bg-blue-500' },
  { type: 'research' as const, name: 'Research Funding', icon: Microscope, color: 'bg-purple-500' },
  { type: 'infrastructure' as const, name: 'Infrastructure', icon: Building, color: 'bg-green-500' },
  { type: 'general' as const, name: 'General Donation', icon: Heart, color: 'bg-rose-500' }
];

const presetAmounts = [25, 50, 100, 250, 500, 1000];

export const DonationForm: React.FC<DonationFormProps> = ({ onSubmit }) => {
  const [selectedType, setSelectedType] = useState<Contribution['type']>('scholarship');
  const [amount, setAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const finalAmount = customAmount ? parseFloat(customAmount) : amount;
    
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    
    onSubmit({
      type: selectedType,
      amount: finalAmount,
      message: message || undefined
    });

    setIsSubmitting(false);
    setCustomAmount('');
    setMessage('');
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl mx-auto card-hover border border-gray-100 animate-fadeInUp">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-float">
          <Heart size={32} className="text-white" />
        </div>
        <h2 className="text-4xl font-bold gradient-text mb-3">
        Make a Contribution
        </h2>
        <p className="text-gray-600 text-lg">Support the future of education and innovation</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contribution Type Selection */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-4">
            Choose Your Impact
          </label>
          <div className="grid grid-cols-2 gap-4">
            {contributionTypes.map(({ type, name, icon: Icon, color }) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`
                  p-6 rounded-2xl border-2 transition-all duration-300 flex items-center space-x-4 card-hover
                  ${selectedType === type 
                    ? `${color} text-white border-transparent shadow-xl transform scale-105 animate-pulse-glow` 
                    : 'border-gray-200 text-gray-700 hover:border-indigo-300 hover:shadow-lg hover:transform hover:scale-105'
                  }
                `}
              >
                <Icon size={24} />
                <span className="font-semibold text-lg">{name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Amount Selection */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-4">
            Contribution Amount
          </label>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {presetAmounts.map((presetAmount) => (
              <button
                key={presetAmount}
                type="button"
                onClick={() => {
                  setAmount(presetAmount);
                  setCustomAmount('');
                }}
                className={`
                  py-4 px-6 rounded-xl border-2 font-bold text-lg transition-all duration-300 card-hover
                  ${amount === presetAmount && !customAmount
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-xl transform scale-105' 
                    : 'border-gray-200 text-gray-700 hover:border-indigo-300 hover:text-indigo-600 hover:transform hover:scale-105'
                  }
                `}
              >
                ${presetAmount}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold text-lg">$</span>
            <input
              type="number"
              placeholder="Custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full pl-10 pr-6 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 text-lg font-semibold"
            />
          </div>
        </div>

        {/* Optional Message */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            Message (Optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your motivation or dedication..."
            rows={4}
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 resize-none text-lg"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || (!customAmount && !amount)}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none btn-primary text-xl"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xl">Processing...</span>
            </div>
          ) : (
            <span className="flex items-center justify-center space-x-2">
              <Heart size={24} />
              <span>Contribute $${customAmount || amount}</span>
            </span>
          )}
        </button>
      </form>
    </div>
  );
};