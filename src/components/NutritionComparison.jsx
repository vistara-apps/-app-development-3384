import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function NutritionComparison({ original, alternative }) {
  const nutritionFields = [
    { key: 'calories', label: 'Calories', unit: '', lowerIsBetter: true },
    { key: 'sugar', label: 'Sugar', unit: 'g', lowerIsBetter: true },
    { key: 'fat', label: 'Fat', unit: 'g', lowerIsBetter: true },
    { key: 'sodium', label: 'Sodium', unit: 'mg', lowerIsBetter: true },
    { key: 'fiber', label: 'Fiber', unit: 'g', lowerIsBetter: false },
    { key: 'protein', label: 'Protein', unit: 'g', lowerIsBetter: false },
  ];

  const getComparison = (originalValue, alternativeValue, lowerIsBetter) => {
    const diff = alternativeValue - originalValue;
    const percentChange = originalValue > 0 ? (diff / originalValue) * 100 : 0;
    
    if (Math.abs(percentChange) < 5) {
      return { type: 'neutral', icon: Minus, color: 'text-gray-500', bgColor: 'bg-gray-100' };
    }
    
    const isImprovement = lowerIsBetter ? diff < 0 : diff > 0;
    
    if (isImprovement) {
      return { 
        type: 'better', 
        icon: TrendingUp, 
        color: 'text-green-600', 
        bgColor: 'bg-green-100',
        change: Math.abs(percentChange).toFixed(0)
      };
    } else {
      return { 
        type: 'worse', 
        icon: TrendingDown, 
        color: 'text-red-600', 
        bgColor: 'bg-red-100',
        change: Math.abs(percentChange).toFixed(0)
      };
    }
  };

  return (
    <div className="space-y-3">
      <h4 className="font-medium text-textPrimary">Nutritional Comparison</h4>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nutritionFields.map(({ key, label, unit, lowerIsBetter }) => {
          const originalValue = original[key] || 0;
          const alternativeValue = alternative[key] || 0;
          const comparison = getComparison(originalValue, alternativeValue, lowerIsBetter);
          const IconComponent = comparison.icon;

          return (
            <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${comparison.bgColor} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-4 h-4 ${comparison.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-textPrimary">{label}</p>
                  <div className="flex items-center space-x-2 text-xs text-textSecondary">
                    <span>{originalValue}{unit}</span>
                    <span>→</span>
                    <span>{alternativeValue}{unit}</span>
                  </div>
                </div>
              </div>
              
              {comparison.change && (
                <div className={`text-xs font-medium ${comparison.color}`}>
                  {comparison.type === 'better' ? '↓' : '↑'} {comparison.change}%
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NutritionComparison;