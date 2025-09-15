import React from 'react';
import { Scan, MapPin, Settings, Home } from 'lucide-react';

function AppBar({ currentView, onViewChange }) {
  const navItems = [
    { id: 'scanner', icon: Home, label: 'Scan' },
    { id: 'stores', icon: MapPin, label: 'Stores' },
    { id: 'preferences', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 bg-surface shadow-card z-50">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Scan className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-textPrimary">SnackScanr</h1>
            </div>
            <p className="text-sm text-textSecondary hidden sm:block">Find healthier snacks</p>
          </div>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 z-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-around py-2">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                  currentView === id
                    ? 'text-primary bg-primary/10'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

export default AppBar;