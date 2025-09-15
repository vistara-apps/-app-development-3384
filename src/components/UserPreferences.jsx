import React, { useState } from 'react';
import { Check, X, Heart, AlertTriangle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

function UserPreferences() {
  const { state, dispatch } = useAppContext();
  const [preferences, setPreferences] = useState(state.user.preferences);
  const [showSaved, setShowSaved] = useState(false);

  const dietaryOptions = [
    { id: 'vegan', label: 'Vegan', description: 'No animal products' },
    { id: 'vegetarian', label: 'Vegetarian', description: 'No meat or fish' },
    { id: 'gluten-free', label: 'Gluten-Free', description: 'No gluten' },
    { id: 'dairy-free', label: 'Dairy-Free', description: 'No dairy products' },
    { id: 'keto', label: 'Keto', description: 'Low carb, high fat' },
    { id: 'paleo', label: 'Paleo', description: 'Natural, unprocessed foods' },
    { id: 'low-sodium', label: 'Low Sodium', description: 'Reduced salt content' },
    { id: 'organic', label: 'Organic', description: 'Certified organic only' },
  ];

  const ingredientPreferences = [
    { id: 'low-sugar', label: 'Low Sugar', description: 'Minimal added sugars' },
    { id: 'low-fat', label: 'Low Fat', description: 'Reduced fat content' },
    { id: 'high-fiber', label: 'High Fiber', description: 'Rich in dietary fiber' },
    { id: 'high-protein', label: 'High Protein', description: 'Good protein source' },
    { id: 'no-artificial', label: 'No Artificial', description: 'No artificial additives' },
    { id: 'whole-grain', label: 'Whole Grain', description: 'Made with whole grains' },
    { id: 'non-gmo', label: 'Non-GMO', description: 'No genetically modified ingredients' },
    { id: 'natural', label: 'All Natural', description: 'Natural ingredients only' },
  ];

  const handleDietaryToggle = (optionId) => {
    const newDietary = preferences.dietary.includes(optionId)
      ? preferences.dietary.filter(id => id !== optionId)
      : [...preferences.dietary, optionId];
    
    setPreferences({
      ...preferences,
      dietary: newDietary,
    });
  };

  const handleIngredientToggle = (optionId) => {
    const newIngredients = preferences.ingredients.includes(optionId)
      ? preferences.ingredients.filter(id => id !== optionId)
      : [...preferences.ingredients, optionId];
    
    setPreferences({
      ...preferences,
      ingredients: newIngredients,
    });
  };

  const savePreferences = () => {
    dispatch({ type: 'SET_USER_PREFERENCES', payload: preferences });
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const clearAll = () => {
    setPreferences({ dietary: [], ingredients: [] });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-textPrimary">Preferences</h2>
        <p className="text-textSecondary">Customize your recommendations</p>
      </div>

      {/* Save Notification */}
      {showSaved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
          <Check className="w-5 h-5 text-green-500" />
          <p className="text-green-700 font-medium">Preferences saved successfully!</p>
        </div>
      )}

      {/* Dietary Restrictions */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-textPrimary">Dietary Restrictions</h3>
            <p className="text-sm text-textSecondary">Select any dietary requirements you have</p>
          </div>
          <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
            {preferences.dietary.length} selected
          </span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {dietaryOptions.map((option) => {
            const isSelected = preferences.dietary.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => handleDietaryToggle(option.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? 'border-primary bg-primary/5 text-textPrimary'
                    : 'border-gray-200 hover:border-gray-300 text-textSecondary'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{option.label}</p>
                    <p className="text-xs mt-1">{option.description}</p>
                  </div>
                  {isSelected && (
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ingredient Preferences */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-textPrimary">Ingredient Preferences</h3>
            <p className="text-sm text-textSecondary">Choose what you prefer in your snacks</p>
          </div>
          <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium">
            {preferences.ingredients.length} selected
          </span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ingredientPreferences.map((option) => {
            const isSelected = preferences.ingredients.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => handleIngredientToggle(option.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isSelected
                    ? 'border-accent bg-accent/5 text-textPrimary'
                    : 'border-gray-200 hover:border-gray-300 text-textSecondary'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{option.label}</p>
                    <p className="text-xs mt-1">{option.description}</p>
                  </div>
                  {isSelected && (
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Saved Snacks */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-textPrimary">Saved Snacks</h3>
            <p className="text-sm text-textSecondary">Your favorite healthier alternatives</p>
          </div>
          <div className="flex items-center space-x-1">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-textPrimary">
              {state.user.savedSnacks.length}
            </span>
          </div>
        </div>

        {state.user.savedSnacks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {state.user.savedSnacks.map((snack) => (
              <div key={snack.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <img
                  src={snack.imageURL}
                  alt={snack.name}
                  className="w-12 h-12 rounded-lg object-cover bg-gray-200"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" fill="%23f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%236b7280" font-size="10">Snack</text></svg>';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-textPrimary truncate">{snack.name}</p>
                  <p className="text-sm text-textSecondary">{snack.brand}</p>
                </div>
                <button
                  onClick={() => dispatch({ type: 'REMOVE_SAVED_SNACK', payload: snack.id })}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-textSecondary">No saved snacks yet</p>
            <p className="text-sm text-textSecondary mt-1">Save snacks from recommendations to see them here</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={savePreferences}
          className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Save Preferences
        </button>
        <button
          onClick={clearAll}
          className="px-6 py-3 border border-gray-300 text-textSecondary rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900 mb-1">Tips for better recommendations</p>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Be specific about your dietary needs for more accurate suggestions</li>
              <li>• Save snacks you like to help us learn your preferences</li>
              <li>• Update your preferences anytime to refine recommendations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPreferences;