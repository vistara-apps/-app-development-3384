import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import AppBar from './components/AppBar';
import ScannerView from './components/ScannerView';
import RecommendationsView from './components/RecommendationsView';
import StoreLocator from './components/StoreLocator';
import UserPreferences from './components/UserPreferences';
import OnboardingFlow from './components/OnboardingFlow';

function App() {
  const [currentView, setCurrentView] = useState('onboarding');
  const [isFirstTime, setIsFirstTime] = useState(true);

  useEffect(() => {
    const hasVisited = localStorage.getItem('snackscanr-visited');
    if (hasVisited) {
      setIsFirstTime(false);
      setCurrentView('scanner');
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('snackscanr-visited', 'true');
    setIsFirstTime(false);
    setCurrentView('scanner');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingFlow onComplete={handleOnboardingComplete} />;
      case 'scanner':
        return <ScannerView onScanComplete={() => setCurrentView('recommendations')} />;
      case 'recommendations':
        return <RecommendationsView />;
      case 'stores':
        return <StoreLocator />;
      case 'preferences':
        return <UserPreferences />;
      default:
        return <ScannerView onScanComplete={() => setCurrentView('recommendations')} />;
    }
  };

  if (isFirstTime && currentView === 'onboarding') {
    return (
      <div className="min-h-screen bg-bg">
        {renderCurrentView()}
      </div>
    );
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <AppBar currentView={currentView} onViewChange={setCurrentView} />
        <main className="pt-16 pb-20">
          {renderCurrentView()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;