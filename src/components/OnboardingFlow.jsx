import React, { useState } from 'react';
import { ChevronRight, Scan, Heart, MapPin } from 'lucide-react';

function OnboardingFlow({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to SnackScanr',
      description: 'Find healthier snack alternatives instantly by scanning barcodes or taking photos.',
      icon: Scan,
      color: 'text-primary',
    },
    {
      title: 'Get Personalized Recommendations',
      description: 'We analyze nutrition and suggest better options based on your dietary preferences.',
      icon: Heart,
      color: 'text-red-500',
    },
    {
      title: 'Find Nearby Stores',
      description: 'Locate stores near you that have your healthier alternatives in stock.',
      icon: MapPin,
      color: 'text-blue-500',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = steps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2 mb-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep ? 'bg-primary' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
            <IconComponent className={`w-12 h-12 ${step.color}`} />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-textPrimary">{step.title}</h2>
          <p className="text-textSecondary leading-relaxed">{step.description}</p>
        </div>

        {/* Actions */}
        <div className="space-y-4 pt-8">
          <button
            onClick={handleNext}
            className="w-full bg-primary text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-primary/90 transition-colors"
          >
            <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleSkip}
            className="w-full text-textSecondary py-2 font-medium hover:text-textPrimary transition-colors"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingFlow;