import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isSubscribed: false,
      subscriptionTier: 'free', // free, premium
      
      // Habits state
      habits: [],
      
      // UI state
      currentView: 'dashboard', // onboarding, dashboard, habits, profile
      onboardingStep: 0,
      showUpgradeModal: false,
      
      // Actions
      setUser: (user) => set({ user }),
      setSubscription: (isSubscribed, tier = 'premium') => 
        set({ isSubscribed, subscriptionTier: tier }),
      
      setCurrentView: (view) => set({ currentView: view }),
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      setShowUpgradeModal: (show) => set({ showUpgradeModal: show }),
      
      // Habit actions
      addHabit: (habit) => {
        const newHabit = {
          ...habit,
          id: Date.now().toString(),
          currentStreak: 0,
          bestStreak: 0,
          completions: [],
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ habits: [...state.habits, newHabit] }));
      },
      
      completeHabit: (habitId) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id === habitId) {
              const lastCompletion = habit.completions[habit.completions.length - 1];
              const yesterday = new Date();
              yesterday.setDate(yesterday.getDate() - 1);
              const yesterdayStr = yesterday.toISOString().split('T')[0];
              
              let newStreak = habit.currentStreak;
              if (!lastCompletion || lastCompletion === yesterdayStr) {
                newStreak = habit.currentStreak + 1;
              } else if (lastCompletion !== today) {
                newStreak = 1;
              }
              
              const newBestStreak = Math.max(habit.bestStreak, newStreak);
              
              return {
                ...habit,
                completions: habit.completions.includes(today) 
                  ? habit.completions 
                  : [...habit.completions, today],
                currentStreak: newStreak,
                bestStreak: newBestStreak,
                lastCompleted: today,
              };
            }
            return habit;
          }),
        }));
      },
      
      updateHabit: (habitId, updates) => {
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === habitId ? { ...habit, ...updates } : habit
          ),
        }));
      },
      
      deleteHabit: (habitId) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== habitId),
        }));
      },
      
      // Check if habit completed today
      isHabitCompletedToday: (habitId) => {
        const habit = get().habits.find(h => h.id === habitId);
        const today = new Date().toISOString().split('T')[0];
        return habit?.completions.includes(today) || false;
      },
    }),
    {
      name: 'habitflow-storage',
    }
  )
);

export default useAppStore;