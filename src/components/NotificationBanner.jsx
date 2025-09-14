import React from 'react';
import { X, Info, AlertTriangle, CheckCircle, Zap } from 'lucide-react';

const NotificationBanner = ({ 
  variant = 'info', 
  title, 
  message, 
  action, 
  onClose, 
  onAction 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          container: 'bg-green-50 border-green-200 text-green-800',
          icon: CheckCircle,
          iconColor: 'text-green-600',
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
          icon: AlertTriangle,
          iconColor: 'text-yellow-600',
        };
      case 'info':
      default:
        return {
          container: 'bg-blue-50 border-blue-200 text-blue-800',
          icon: Info,
          iconColor: 'text-blue-600',
        };
    }
  };

  const styles = getVariantStyles();
  const IconComponent = styles.icon;

  return (
    <div className={`border rounded-lg p-4 ${styles.container} animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <IconComponent className={`w-5 h-5 mt-0.5 ${styles.iconColor}`} />
          <div className="flex-1">
            {title && (
              <h4 className="font-medium mb-1">{title}</h4>
            )}
            <p className="text-sm">{message}</p>
            {action && (
              <button
                onClick={onAction}
                className="mt-2 text-sm font-medium underline hover:no-underline"
              >
                {action}
              </button>
            )}
          </div>
        </div>
        
        {onClose && (
          <button
            onClick={onClose}
            className={`${styles.iconColor} hover:opacity-70 transition-opacity`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationBanner;