import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Calendar, Target, ArrowLeft } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import HabitCard from './HabitCard';

const HabitsView = () => {
  const { 
    habits, 
    addHabit, 
    updateHabit, 
    deleteHabit, 
    setCurrentView, 
    isSubscribed, 
    setShowUpgradeModal 
  } = useAppStore();
  
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'fitness',
    goal: '',
    frequency: 'daily',
  });

  const habitTypes = [
    { id: 'fitness', name: 'Fitness', icon: '💪' },
    { id: 'journaling', name: 'Journaling', icon: '📝' },
    { id: 'learning', name: 'Learning', icon: '📚' },
    { id: 'meditation', name: 'Meditation', icon: '🧘' },
    { id: 'finance', name: 'Finance', icon: '💰' },
  ];

  const frequencies = [
    { id: 'daily', name: 'Daily' },
    { id: 'weekdays', name: 'Weekdays' },
    { id: 'weekly', name: 'Weekly' },
    { id: 'custom', name: 'Custom' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isSubscribed && habits.length >= 3 && !editingHabit) {
      setShowUpgradeModal(true);
      return;
    }

    if (editingHabit) {
      updateHabit(editingHabit.id, formData);
    } else {
      addHabit(formData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'fitness',
      goal: '',
      frequency: 'daily',
    });
    setShowForm(false);
    setEditingHabit(null);
  };

  const handleEdit = (habit) => {
    setFormData({
      name: habit.name,
      type: habit.type,
      goal: habit.goal,
      frequency: habit.frequency,
    });
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleDelete = (habitId) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      deleteHabit(habitId);
    }
  };

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={resetForm}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">
            {editingHabit ? 'Edit Habit' : 'Create New Habit'}
          </h1>
        </div>

        <div className="card max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Habit Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Morning workout, Daily journaling"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Category
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {habitTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, type: type.id })}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      formData.type === type.id
                        ? 'border-primary bg-primary bg-opacity-5'
                        : 'border-gray-200 hover:border-primary hover:border-opacity-50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{type.icon}</div>
                    <div className="text-xs font-medium">{type.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Goal Description
              </label>
              <textarea
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                placeholder="e.g., Exercise for 30 minutes to improve fitness and energy"
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Frequency
              </label>
              <div className="grid grid-cols-2 gap-3">
                {frequencies.map((freq) => (
                  <button
                    key={freq.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, frequency: freq.id })}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      formData.frequency === freq.id
                        ? 'border-primary bg-primary bg-opacity-5'
                        : 'border-gray-200 hover:border-primary hover:border-opacity-50'
                    }`}
                  >
                    <div className="font-medium text-text-primary">{freq.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                {editingHabit ? 'Update Habit' : 'Create Habit'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Your Habits</h1>
        <button
          onClick={() => {
            if (!isSubscribed && habits.length >= 3) {
              setShowUpgradeModal(true);
              return;
            }
            setShowForm(true);
          }}
          className="btn-primary flex items-center space-x-2"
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
            Create your first habit and start building a better you with AI guidance.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            Create Your First Habit
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {habits.map((habit) => (
            <div key={habit.id} className="card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <HabitCard habit={habit} variant="active" />
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleEdit(habit)}
                    className="p-2 text-text-secondary hover:text-primary transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(habit.id)}
                    className="p-2 text-text-secondary hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {habit.aiTips && habit.aiTips.length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">AI Tips for Success:</h4>
                  <ul className="space-y-1 text-sm text-blue-800">
                    {habit.aiTips.slice(0, 2).map((tip, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-blue-600">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Free User Limitation Notice */}
      {!isSubscribed && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-medium text-yellow-800">Free Plan Limits</h3>
              <p className="text-sm text-yellow-700">
                You can track up to 3 habits on the free plan. 
                Upgrade to premium for unlimited habits and advanced AI features.
              </p>
              <button
                onClick={() => setShowUpgradeModal(true)}
                className="mt-2 text-sm text-yellow-800 font-medium underline hover:no-underline"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitsView;