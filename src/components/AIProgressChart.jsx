import React from 'react';
import { TrendingUp, Calendar, Target, Award } from 'lucide-react';
import useAppStore from '../stores/useAppStore';

const AIProgressChart = ({ variant = 'daily' }) => {
  const { habits, isSubscribed } = useAppStore();

  const calculateStats = () => {
    const totalHabits = habits.length;
    const today = new Date().toISOString().split('T')[0];
    const completedToday = habits.filter(habit => 
      habit.completions.includes(today)
    ).length;
    
    const totalStreaks = habits.reduce((sum, habit) => sum + habit.currentStreak, 0);
    const avgStreak = totalHabits > 0 ? (totalStreaks / totalHabits).toFixed(1) : 0;
    
    const bestStreak = Math.max(...habits.map(h => h.bestStreak), 0);

    return {
      totalHabits,
      completedToday,
      completionRate: totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0,
      avgStreak,
      bestStreak,
    };
  };

  const stats = calculateStats();

  const generateWeeklyData = () => {
    const weekData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const completions = habits.reduce((count, habit) => {
        return count + (habit.completions.includes(dateStr) ? 1 : 0);
      }, 0);
      
      weekData.push({
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        completions,
        total: habits.length,
        rate: habits.length > 0 ? Math.round((completions / habits.length) * 100) : 0,
      });
    }
    return weekData;
  };

  if (variant === 'weekly') {
    const weekData = generateWeeklyData();
    
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Weekly Progress</h3>
          {!isSubscribed && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Premium Feature</span>
          )}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {weekData.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs text-text-secondary mb-1">{day.day}</div>
              <div 
                className={`w-full h-12 rounded-md flex items-center justify-center text-white text-sm font-medium ${
                  day.rate >= 80 ? 'bg-green-500' :
                  day.rate >= 60 ? 'bg-yellow-500' :
                  day.rate >= 40 ? 'bg-orange-500' :
                  day.rate > 0 ? 'bg-red-400' : 'bg-gray-200'
                }`}
              >
                {day.rate > 0 ? `${day.rate}%` : '-'}
              </div>
              <div className="text-xs text-text-secondary mt-1">
                {day.completions}/{day.total}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Today's Progress</h3>
        <TrendingUp className="w-5 h-5 text-accent" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-2">
            <Target className="w-8 h-8 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{stats.completedToday}</div>
          <div className="text-sm text-text-secondary">Completed</div>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-accent bg-opacity-10 rounded-full flex items-center justify-center mb-2">
            <Calendar className="w-8 h-8 text-accent" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{stats.completionRate}%</div>
          <div className="text-sm text-text-secondary">Success Rate</div>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-2">
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{stats.avgStreak}</div>
          <div className="text-sm text-text-secondary">Avg Streak</div>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-2">
            <Award className="w-8 h-8 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-text-primary">{stats.bestStreak}</div>
          <div className="text-sm text-text-secondary">Best Streak</div>
        </div>
      </div>

      {stats.completionRate >= 80 && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            🎉 Excellent work! You're crushing your habits today.
          </p>
        </div>
      )}
    </div>
  );
};

export default AIProgressChart;