import React, { useEffect } from 'react';
import AppShell from './components/AppShell';
import OnboardingCarousel from './components/OnboardingCarousel';
import Dashboard from './components/Dashboard';
import HabitsView from './components/HabitsView';
import ProfileView from './components/ProfileView';
import UpgradeModal from './components/UpgradeModal';
import useAppStore from './stores/useAppStore';

function App() {
  const { currentView, habits } = useAppStore();

  // Show onboarding if no habits exist
  const shouldShowOnboarding = habits.length === 0 && currentView === 'dashboard';

  if (shouldShowOnboarding) {
    return <OnboardingCarousel variant="steps" />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'habits':
        return <HabitsView />;
      case 'profile':
        return <ProfileView />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <AppShell variant="dashboard">
        {renderCurrentView()}
      </AppShell>
      <UpgradeModal />
    </>
  );
}

export default App;