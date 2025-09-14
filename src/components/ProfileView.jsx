import React from 'react';
import { User, Crown, Award, Calendar, TrendingUp, Settings } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import useAppStore from '../stores/useAppStore';

const ProfileView = () => {
  const { habits, isSubscribed, subscriptionTier, setShowUpgradeModal } = useAppStore();

  const calculateProfileStats = () => {
    const totalHabits = habits.length;
    const totalCompletions = habits.reduce((sum, habit) => sum + habit.completions.length, 0);
    const totalStreaks = habits.reduce((sum, habit) => sum + habit.currentStreak, 0);
    const bestStreak = Math.max(...habits.map(h => h.bestStreak), 0);
    const avgStreak = totalHabits > 0 ? (totalStreaks / totalHabits).toFixed(1) : 0;
    
    // Calculate total days active (rough estimate)
    const oldestHabit = habits.reduce((oldest, habit) => {
      const habitDate = new Date(habit.createdAt || Date.now());
      const oldestDate = new Date(oldest || Date.now());
      return habitDate < oldestDate ? habit.createdAt : oldest;
    }, null);
    
    const daysActive = oldestHabit 
      ? Math.ceil((Date.now() - new Date(oldestHabit)) / (1000 * 60 * 60 * 24))
      : 0;

    return {
      totalHabits,
      totalCompletions,
      bestStreak,
      avgStreak,
      daysActive,
    };
  };

  const stats = calculateProfileStats();

  const achievements = [
    {
      id: 'first-habit',
      name: 'First Step',
      description: 'Created your first habit',
      icon: '🎯',
      earned: habits.length > 0,
    },
    {
      id: 'week-streak',
      name: 'Week Warrior',
      description: 'Completed a 7-day streak',
      icon: '🔥',
      earned: stats.bestStreak >= 7,
    },
    {
      id: 'month-streak',
      name: 'Monthly Master',
      description: 'Completed a 30-day streak',
      icon: '👑',
      earned: stats.bestStreak >= 30,
    },
    {
      id: 'habit-collector',
      name: 'Habit Collector',
      description: 'Track 5 different habits',
      icon: '📚',
      earned: habits.length >= 5,
    },
    {
      id: 'century-club',
      name: 'Century Club',
      description: '100 total habit completions',
      icon: '💯',
      earned: stats.totalCompletions >= 100,
    },
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const availableAchievements = achievements.filter(a => !a.earned);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Your Profile</h1>
              <div className="flex items-center space-x-2 mt-1">
                {isSubscribed ? (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium Member
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    Free Plan
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <ConnectButton />
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">{stats.totalHabits}</div>
          <div className="text-sm text-text-secondary">Total Habits</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">{stats.totalCompletions}</div>
          <div className="text-sm text-text-secondary">Completions</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">{stats.bestStreak}</div>
          <div className="text-sm text-text-secondary">Best Streak</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">{stats.avgStreak}</div>
          <div className="text-sm text-text-secondary">Avg Streak</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-text-primary">{stats.daysActive}</div>
          <div className="text-sm text-text-secondary">Days Active</div>
        </div>
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text-primary">Achievements</h2>
        
        {earnedAchievements.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">Earned ({earnedAchievements.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {earnedAchievements.map((achievement) => (
                <div key={achievement.id} className="card bg-green-50 border-green-200">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <h4 className="font-medium text-green-800">{achievement.name}</h4>
                      <p className="text-sm text-green-600">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {availableAchievements.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">Available ({availableAchievements.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableAchievements.map((achievement) => (
                <div key={achievement.id} className="card bg-gray-50 border-gray-200">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl opacity-50">{achievement.icon}</span>
                    <div>
                      <h4 className="font-medium text-gray-700">{achievement.name}</h4>
                      <p className="text-sm text-gray-500">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subscription Management */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Subscription</h3>
            <p className="text-text-secondary">
              {isSubscribed 
                ? 'You have access to all premium features'
                : 'Upgrade to unlock advanced AI features and unlimited habits'
              }
            </p>
          </div>
          
          {!isSubscribed && (
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Crown className="w-4 h-4" />
              <span>Upgrade to Premium</span>
            </button>
          )}
        </div>

        {isSubscribed && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2 text-yellow-800">
              <Crown className="w-4 h-4" />
              <span className="font-medium">Premium Features Active</span>
            </div>
            <ul className="mt-2 text-sm text-yellow-700 space-y-1">
              <li>• Unlimited habit tracking</li>
              <li>• Advanced AI insights and feedback</li>
              <li>• Detailed progress analytics</li>
              <li>• Priority customer support</li>
            </ul>
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="card">
        <div className="flex items-center space-x-3">
          <Settings className="w-5 h-5 text-text-secondary" />
          <div>
            <h3 className="font-medium text-text-primary">App Settings</h3>
            <p className="text-sm text-text-secondary">
              Customize your HabitFlow AI experience
            </p>
          </div>
        </div>
        
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-primary">Daily Reminders</span>
            <button className="w-10 h-6 bg-accent rounded-full relative">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all"></div>
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-primary">AI Feedback</span>
            <button className="w-10 h-6 bg-accent rounded-full relative">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all"></div>
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-primary">Weekly Reports</span>
            <button className="w-10 h-6 bg-gray-300 rounded-full relative">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-all"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;