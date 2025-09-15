import React from 'react';
import { Star } from 'lucide-react';

function SnackCard({ snack, variant = 'primary', showNutrition = false }) {
  const isAlternative = variant === 'alternative';

  return (
    <div className={`flex items-start space-x-4 ${isAlternative ? 'p-4 bg-green-50 rounded-lg' : ''}`}>
      {/* Product Image */}
      <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={snack.imageURL}
          alt={snack.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="%23f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%236b7280" font-size="12">No Image</text></svg>';
          }}
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-textPrimary truncate">{snack.name}</h4>
            <p className="text-sm text-textSecondary">{snack.brand}</p>
            
            {isAlternative && snack.healthScore && (
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs text-textSecondary">4.8 rating</span>
                </div>
                <span className="text-xs text-green-600 font-medium">
                  {snack.healthScore}% healthier
                </span>
              </div>
            )}
          </div>
          
          {snack.price && (
            <div className="text-right ml-4">
              <p className="font-semibold text-textPrimary">{snack.price}</p>
              {snack.available && (
                <p className="text-xs text-green-600">Available</p>
              )}
            </div>
          )}
        </div>

        {/* Nutrition Quick View */}
        {showNutrition && snack.nutritionalInfo && (
          <div className="mt-3 grid grid-cols-4 gap-2">
            <div className="text-center">
              <p className="text-xs text-textSecondary">Calories</p>
              <p className="font-semibold text-textPrimary text-sm">{snack.nutritionalInfo.calories}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-textSecondary">Sugar</p>
              <p className="font-semibold text-textPrimary text-sm">{snack.nutritionalInfo.sugar}g</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-textSecondary">Fat</p>
              <p className="font-semibold text-textPrimary text-sm">{snack.nutritionalInfo.fat}g</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-textSecondary">Fiber</p>
              <p className="font-semibold text-textPrimary text-sm">{snack.nutritionalInfo.fiber}g</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SnackCard;