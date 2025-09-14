import React, { useState } from 'react';
import { X, Crown, Check, Zap, TrendingUp, Brain } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import useAppStore from '../stores/useAppStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

const UpgradeModal = () => {
  const { showUpgradeModal, setShowUpgradeModal, isSubscribed } = useAppStore();
  const { createSession } = usePaymentContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  if (!showUpgradeModal) return null;

  const features = [
    {
      icon: Brain,
      title: 'Unlimited AI Feedback',
      description: 'Get personalized insights for all your habits without limits',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Detailed progress tracking, trends, and predictive insights',
    },
    {
      icon: Zap,
      title: 'Unlimited Habit Tracking',
      description: 'Track as many habits as you want with no restrictions',
    },
    {
      icon: Crown,
      title: 'Priority Support',
      description: 'Get help faster with premium customer support',
    },
  ];

  const handleUpgrade = async () => {
    setIsProcessing(true);
    setError('');
    
    try {
      await createSession();
      // Payment handled in usePaymentContext
    } catch (error) {
      console.error('Payment error:', error);
      setError(error.message || 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="w-full max-w-md bg-surface rounded-xl shadow-modal animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h2 className="text-xl font-semibold text-text-primary">Upgrade to Premium</h2>
          </div>
          <button
            onClick={() => setShowUpgradeModal(false)}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Pricing */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-accent to-primary text-white rounded-lg p-6 mb-4">
              <div className="text-3xl font-bold">$5<span className="text-lg font-normal">/week</span></div>
              <div className="text-white text-opacity-90">or $22/month</div>
              <div className="text-sm text-white text-opacity-75 mt-1">
                7-day free trial • Cancel anytime
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-accent bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{feature.title}</h3>
                  <p className="text-sm text-text-secondary">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Wallet Connection */}
          <div className="space-y-3">
            <p className="text-sm text-text-secondary text-center">
              Connect your wallet to upgrade to premium:
            </p>
            <div className="flex justify-center">
              <ConnectButton />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleUpgrade}
              disabled={isProcessing}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                isProcessing
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-opacity-90'
              }`}
            >
              {isProcessing ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                'Upgrade Now'
              )}
            </button>
            
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="w-full py-3 px-4 border border-gray-300 rounded-lg font-medium text-text-secondary hover:text-text-primary hover:border-primary transition-all"
            >
              Continue with Free
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-4 text-xs text-text-secondary">
              <div className="flex items-center space-x-1">
                <Check className="w-3 h-3 text-green-500" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-1">
                <Check className="w-3 h-3 text-green-500" />
                <span>Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;