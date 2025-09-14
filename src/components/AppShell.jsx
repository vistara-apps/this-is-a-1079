import React from 'react';
import { Home, Target, User, Settings, Menu } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import useAppStore from '../stores/useAppStore';

const AppShell = ({ children, variant = 'default' }) => {
  const { currentView, setCurrentView, user } = useAppStore();

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'habits', icon: Target, label: 'Habits' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  if (variant === 'dashboard') {
    return (
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="bg-surface shadow-card border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-text-primary">HabitFlow AI</h1>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-primary bg-primary bg-opacity-10'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <ConnectButton />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 shadow-card">
          <div className="flex justify-around py-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center py-2 px-4 ${
                  currentView === item.id ? 'text-primary' : 'text-text-secondary'
                }`}
              >
                <item.icon className="w-5 h-5 mb-1" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {children}
    </div>
  );
};

export default AppShell;