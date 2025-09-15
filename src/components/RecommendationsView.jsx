import React, { useState } from 'react';
import { ArrowLeft, Heart, Star, MapPin, Check, TrendingUp } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SnackCard from './SnackCard';
import NutritionComparison from './NutritionComparison';

function RecommendationsView() {
  const { state, dispatch } = useAppContext();
  const [savedItems, setSavedItems] = useState(new Set());

  const currentScan = state.currentScan;
  const recommendations = state.recommendations;

  if (!currentScan || !recommendations.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-semibold text-textPrimary">No scan data</h2>
          <p className="text-textSecondary">Please scan a snack first to see recommendations.</p>
        </div>
      </div>
    );
  }

  const handleSaveSnack = (snack) => {
    const newSavedItems = new Set(savedItems);
    if (savedItems.has(snack.id)) {
      newSavedItems.delete(snack.id);
      dispatch({ type: 'REMOVE_SAVED_SNACK', payload: snack.id });
    } else {
      newSavedItems.add(snack.id);
      dispatch({ type: 'SAVE_SNACK', payload: snack });
    }
    setSavedItems(newSavedItems);
  };

  const getHealthScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-textPrimary">Healthier Alternatives</h2>
        <p className="text-textSecondary">Based on your scanned snack</p>
      </div>

      {/* Original Snack */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="font-semibold text-textPrimary mb-4">Your Scanned Snack</h3>
        <SnackCard 
          snack={currentScan.scannedItem}
          variant="primary"
          showNutrition={true}
        />
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="font-semibold text-textPrimary">Recommended Alternatives</h3>
        
        {recommendations.map((recommendation, index) => (
          <div key={recommendation.id} className="bg-surface rounded-lg shadow-card overflow-hidden">
            {/* Recommendation Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
                    #{index + 1} Pick
                  </span>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getHealthScoreColor(recommendation.healthScore)}`}>
                    {recommendation.healthScore}% Health Score
                  </div>
                </div>
                <button
                  onClick={() => handleSaveSnack(recommendation)}
                  className={`p-2 rounded-full transition-colors ${
                    savedItems.has(recommendation.id)
                      ? 'text-red-500 bg-red-50'
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${savedItems.has(recommendation.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              
              {/* Improvements */}
              <div className="flex flex-wrap gap-2">
                {recommendation.improvements.map((improvement, idx) => (
                  <span key={idx} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>{improvement}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Snack Info */}
            <div className="p-4">
              <SnackCard 
                snack={recommendation}
                variant="alternative"
                showNutrition={true}
              />
            </div>

            {/* Nutrition Comparison */}
            <div className="p-4 border-t border-gray-100">
              <NutritionComparison 
                original={currentScan.scannedItem.nutritionalInfo}
                alternative={recommendation.nutritionalInfo}
              />
            </div>

            {/* Store Info */}
            <div className="p-4 bg-gray-50 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-textSecondary" />
                  <span className="text-sm text-textSecondary">Available nearby</span>
                  <span className="font-semibold text-textPrimary">{recommendation.price}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">In Stock</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Community Insights */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="font-semibold text-textPrimary mb-4">Community Insights</h3>
        <div className="space-y-4">
          {recommendations.slice(0, 2).map((rec, index) => (
            <div key={rec.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <img
                  src={rec.imageURL}
                  alt={rec.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium text-textPrimary text-sm">{rec.name}</p>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs text-textSecondary">4.{8 - index} rating</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-textSecondary">Saved by</p>
                <p className="font-semibold text-textPrimary text-sm">{1200 - index * 300}+ users</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecommendationsView;