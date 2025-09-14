import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Target, Brain, Zap, Users } from 'lucide-react';
import useAppStore from '../stores/useAppStore';
import { generateOnboardingTips } from '../services/aiService';

const OnboardingCarousel = ({ variant = 'steps' }) => {
  const { onboardingStep, setOnboardingStep, setCurrentView, addHabit } = useAppStore();
  const [formData, setFormData] = useState({
    habitType: '',
    habitName: '',
    goal: '',
    frequency: 'daily',
  });
  const [aiTips, setAiTips] = useState([]);
  const [isGeneratingTips, setIsGeneratingTips] = useState(false);

  const habitTypes = [
    { id: 'fitness', name: 'Fitness', icon: '💪', description: 'Exercise, workouts, movement' },
    { id: 'journaling', name: 'Journaling', icon: '📝', description: 'Writing, reflection, gratitude' },
    { id: 'learning', name: 'Learning', icon: '📚', description: 'Languages, skills, reading' },
    { id: 'meditation', name: 'Meditation', icon: '🧘', description: 'Mindfulness, breathing, peace' },
    { id: 'finance', name: 'Finance', icon: '💰', description: 'Saving, budgeting, investing' },
  ];

  const frequencies = [
    { id: 'daily', name: 'Daily', description: 'Every day' },
    { id: 'weekdays', name: 'Weekdays', description: 'Monday to Friday' },
    { id: 'weekly', name: 'Weekly', description: '1-2 times per week' },
    { id: 'custom', name: 'Custom', description: 'Set your own schedule' },
  ];

  const steps = [
    {
      title: "Welcome to HabitFlow AI",
      subtitle: "Your AI companion for building unbreakable habits",
      content: (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto">
            <Target className="w-12 h-12 text-white" />
          </div>
          <div className="space-y-4">
            <p className="text-lg text-text-secondary">
              Transform your life one habit at a time with personalized AI guidance and proven strategies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 rounded-lg bg-surface">
                <Brain className="w-8 h-8 text-primary mx-auto mb-2" />
                <h4 className="font-medium">AI-Powered</h4>
                <p className="text-sm text-text-secondary">Personalized feedback</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-surface">
                <Zap className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium">Proven Methods</h4>
                <p className="text-sm text-text-secondary">Science-backed strategies</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-surface">
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-medium">Community</h4>
                <p className="text-sm text-text-secondary">Support & motivation</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Choose Your Habit Category",
      subtitle: "What area of your life would you like to improve?",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {habitTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setFormData({ ...formData, habitType: type.id })}
              className={`p-6 rounded-lg border-2 text-left transition-all ${
                formData.habitType === type.id
                  ? 'border-primary bg-primary bg-opacity-5'
                  : 'border-gray-200 hover:border-primary hover:border-opacity-50'
              }`}
            >
              <div className="flex items-start space-x-4">
                <span className="text-3xl">{type.icon}</span>
                <div>
                  <h3 className="font-medium text-text-primary">{type.name}</h3>
                  <p className="text-sm text-text-secondary mt-1">{type.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Define Your Habit",
      subtitle: "Let's make it specific and achievable",
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Habit Name
            </label>
            <input
              type="text"
              value={formData.habitName}
              onChange={(e) => setFormData({ ...formData, habitName: e.target.value })}
              placeholder="e.g., Morning workout, Daily journaling"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Your Goal
            </label>
            <textarea
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              placeholder="e.g., Exercise for 30 minutes to improve fitness and energy"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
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
                  onClick={() => setFormData({ ...formData, frequency: freq.id })}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.frequency === freq.id
                      ? 'border-primary bg-primary bg-opacity-5'
                      : 'border-gray-200 hover:border-primary hover:border-opacity-50'
                  }`}
                >
                  <div className="font-medium text-text-primary">{freq.name}</div>
                  <div className="text-sm text-text-secondary">{freq.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: "AI-Generated Tips",
      subtitle: "Personalized advice for your success",
      content: (
        <div className="space-y-6">
          {isGeneratingTips ? (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-text-secondary">Our AI is generating personalized tips for you...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="font-medium text-text-primary">
                Tips for your {formData.habitName} habit:
              </h3>
              {aiTips.map((tip, index) => (
                <div key={index} className="p-4 bg-surface rounded-lg border border-gray-200">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-text-primary">{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )
    },
  ];

  const currentStep = steps[onboardingStep];
  const isLastStep = onboardingStep === steps.length - 1;
  const canProceed = onboardingStep === 0 || 
    (onboardingStep === 1 && formData.habitType) ||
    (onboardingStep === 2 && formData.habitName && formData.goal) ||
    onboardingStep === 3;

  const handleNext = async () => {
    if (onboardingStep === 2 && formData.habitType && formData.habitName) {
      // Generate AI tips
      setIsGeneratingTips(true);
      try {
        const tips = await generateOnboardingTips(formData.habitType, formData.goal);
        setAiTips(tips);
      } catch (error) {
        console.error('Error generating tips:', error);
        setAiTips([
          "Start small and build consistency before increasing intensity.",
          "Set up your environment to make the habit easier to perform.",
          "Track your progress and celebrate small wins along the way."
        ]);
      } finally {
        setIsGeneratingTips(false);
      }
    }

    if (isLastStep) {
      // Create the habit and finish onboarding
      addHabit({
        name: formData.habitName,
        type: formData.habitType,
        goal: formData.goal,
        frequency: formData.frequency,
        aiTips: aiTips,
      });
      setCurrentView('dashboard');
    } else {
      setOnboardingStep(onboardingStep + 1);
    }
  };

  const handlePrevious = () => {
    if (onboardingStep > 0) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  if (variant === 'features') {
    return (
      <div className="card max-w-4xl mx-auto">
        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold text-text-primary">
            Why Choose HabitFlow AI?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold">AI-Powered Insights</h3>
              <p className="text-sm text-text-secondary">
                Get personalized feedback and adaptive strategies based on your progress.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold">Proven Methods</h3>
              <p className="text-sm text-text-secondary">
                Built on science-backed habit formation strategies and behavioral psychology.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold">Smart Tracking</h3>
              <p className="text-sm text-text-secondary">
                Effortless progress tracking with intelligent reminders and insights.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold">Community Support</h3>
              <p className="text-sm text-text-secondary">
                Join a community of habit builders sharing tips and motivation.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="card animate-slide-up">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text-secondary">
                Step {onboardingStep + 1} of {steps.length}
              </span>
              <span className="text-sm text-text-secondary">
                {Math.round(((onboardingStep + 1) / steps.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((onboardingStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Content */}
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-text-primary mb-2">
                {currentStep.title}
              </h1>
              <p className="text-text-secondary">
                {currentStep.subtitle}
              </p>
            </div>

            <div className="min-h-[300px]">
              {currentStep.content}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8">
            <button
              onClick={handlePrevious}
              disabled={onboardingStep === 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                onboardingStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed || isGeneratingTips}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                canProceed && !isGeneratingTips
                  ? 'bg-primary text-white hover:bg-opacity-90'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>{isLastStep ? 'Get Started' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingCarousel;