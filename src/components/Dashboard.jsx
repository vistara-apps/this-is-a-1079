import React, { useState, useEffect } from 'react';
import { Plus, Target, TrendingUp, Calendar, Flame } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import HabitCard from './HabitCard';
import AIProgressChart from './AIProgressChart';
import NotificationBanner from './NotificationBanner';
import { generateHabitFeedback } from '../services/aiService';

const Dashboard = () => {
  const { habits, isSubscribed, setCurrentView, setShowUpgradeModal } = useAppStore();
  const [aiFeedback, setAiFeedback] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);

  const todayHabits = habits.filter(habit => {
    const today = new Date().toISOString().split('T')[0];
    return !habit.completions.includes(today);
  });

  const completedHabits = habits.filter(habit => {
    const today = new Date().toISOString().split('T')[0];
    return habit.completions.includes(today);
  });

  const bestStreakHabit = habits.reduce((best, habit) => 
    habit.currentStreak > (best?.currentStreak || 0) ? habit : best, null
  );

  useEffect(() => {
    const generateDailyFeedback = async () => {
      if (habits.length > 0 && completedHabits.length > 0) {
        const totalHabits = habits.length;
        const completedToday = completedHabits.length;
        const completionRate = Math.round((completedToday / totalHabits) * 100);
        
        try {
          const feedback = await generateHabitFeedback(
            { name: 'Daily Progress', currentStreak: completedToday, bestStreak: totalHabits },
            `Completed ${completedToday} out of ${totalHabits} habits today (${completionRate}%)`
          );
          setAiFeedback(feedback);
        } catch (error) {
          console.error('Error generating feedback:', error);
        }
      }
    };

    generateDailyFeedback();
  }, [habits, completedHabits.length]);

  const handleAddHabit = () => {
    if (!isSubscribed && habits.length >= 3) {
      setShowUpgradeModal(true);
      return;
    }
    setCurrentView('habits');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      {showWelcome && habits.length === 0 && (
        <NotificationBanner
          variant="info"
          title="Welcome to HabitFlow AI! 🎉"
          message="Start building your first habit to unlock the power of AI-guided habit formation."
          action="Create Your First Habit"
          onAction={handleAddHabit}
          onClose={() => setShowWelcome(false)}
        />
      )}

      {/* AI Daily Insight */}
      {aiFeedback && completedHabits.length > 0 && (
        <div className="card bg-gradient-to-r from-accent to-primary text-white">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Today's AI Insight</h3>
              <p className="text-white text-opacity-90">{aiFeedback}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{habits.length}</div>
          <div className="text-sm text-text-secondary">Active Habits</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{completedHabits.length}</div>
          <div className="text-sm text-text-secondary">Completed Today</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Flame className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {bestStreakHabit?.currentStreak || 0}
          </div>
          <div className="text-sm text-text-secondary">Best Streak</div>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">
            {habits.length > 0 ? Math.round((completedHabits.length / habits.length) * 100) : 0}%
          </div>
          <div className="text-sm text-text-secondary">Success Rate</div>
        </div>
      </div>

      {/* Progress Chart */}
      <AIProgressChart variant="daily" />

      {/* Weekly Progress (Premium Feature) */}
      <AIProgressChart variant="weekly" />

      {/* Current Streak Highlight */}
      {bestStreakHabit && bestStreakHabit.currentStreak > 0 && (
        <HabitCard habit={bestStreakHabit} variant="streak" />
      )}

      {/* Today's Habits */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">Today's Habits</h2>
          <button
            onClick={handleAddHabit}
            className="flex items-center space-x-2 text-primary hover:text-opacity-80 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Habit</span>
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="card text-center py-12">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No habits yet</h3>
            <p className="text-text-secondary mb-6">
              Start your journey by creating your first habit. Our AI will guide you every step of the way.
            </p>
            <button
              onClick={handleAddHabit}
              className="btn-primary"
            >
              Create Your First Habit
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {todayHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} variant="active" />
            ))}
            {completedHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} variant="completed" />
            ))}
          </div>
        )}
      </div>

      {/* Free User Limitations */}
      {!isSubscribed && habits.length >= 3 && (
        <NotificationBanner
          variant="warning"
          title="Habit Limit Reached"
          message="You've reached the free plan limit of 3 habits. Upgrade to premium for unlimited habit tracking and AI insights."
          action="Upgrade Now"
          onAction={() => setShowUpgradeModal(true)}
        />
      )}
    </div>
  );
};

export default Dashboard;