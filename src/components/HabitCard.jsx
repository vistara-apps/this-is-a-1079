import React from 'react';
import { CheckCircle, Circle, Flame, Calendar, TrendingUp } from 'lucide-react';
import useAppStore from '../stores/useAppStore';

const HabitCard = ({ habit, variant = 'active' }) => {
  const { completeHabit, isHabitCompletedToday, isSubscribed, setShowUpgradeModal } = useAppStore();
  const isCompleted = isHabitCompletedToday(habit.id);

  const handleComplete = () => {
    if (!isSubscribed && habit.currentStreak >= 3) {
      setShowUpgradeModal(true);
      return;
    }
    completeHabit(habit.id);
  };

  const getStreakColor = (streak) => {
    if (streak >= 30) return 'text-purple-600';
    if (streak >= 14) return 'text-blue-600';
    if (streak >= 7) return 'text-green-600';
    if (streak >= 3) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (variant === 'completed') {
    return (
      <div className="card bg-green-50 border-2 border-green-200 animate-fade-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <h3 className="font-medium text-text-primary">{habit.name}</h3>
              <p className="text-sm text-green-600">Completed today!</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-green-600">
            <Flame className="w-4 h-4" />
            <span className="font-medium">{habit.currentStreak}</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'streak') {
    return (
      <div className="card bg-gradient-to-r from-accent to-primary text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">{habit.name}</h3>
            <p className="text-white text-opacity-90">Current streak</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 text-2xl font-bold">
              <Flame className="w-6 h-6" />
              <span>{habit.currentStreak}</span>
            </div>
            <p className="text-white text-opacity-75 text-sm">Best: {habit.bestStreak}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`card hover:shadow-lg transition-all duration-200 ${isCompleted ? 'bg-green-50 border-green-200' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleComplete}
            className={`transition-colors ${
              isCompleted 
                ? 'text-green-600 hover:text-green-700' 
                : 'text-gray-400 hover:text-accent'
            }`}
          >
            {isCompleted ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>
          
          <div className="flex-1">
            <h3 className="font-medium text-text-primary">{habit.name}</h3>
            <p className="text-sm text-text-secondary">{habit.goal}</p>
            <div className="flex items-center space-x-4 mt-1">
              <div className="flex items-center space-x-1 text-sm">
                <Calendar className="w-3 h-3" />
                <span className="text-text-secondary">{habit.frequency}</span>
              </div>
              {habit.currentStreak > 0 && (
                <div className="flex items-center space-x-1 text-sm">
                  <Flame className={`w-3 h-3 ${getStreakColor(habit.currentStreak)}`} />
                  <span className={getStreakColor(habit.currentStreak)}>
                    {habit.currentStreak} day{habit.currentStreak !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center space-x-1 text-sm text-text-secondary">
            <TrendingUp className="w-3 h-3" />
            <span>Best: {habit.bestStreak}</span>
          </div>
        </div>
      </div>

      {!isSubscribed && habit.currentStreak >= 3 && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            🎉 Great streak! Upgrade to premium for unlimited tracking and AI insights.
          </p>
        </div>
      )}
    </div>
  );
};

export default HabitCard;