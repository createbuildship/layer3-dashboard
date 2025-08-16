'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExclamationTriangleIcon, 
  XMarkIcon,
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

interface ErrorBannerProps {
  errors: string[];
  onDismiss?: () => void;
}

export default function ErrorBanner({ errors, onDismiss }: ErrorBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  // Add debugging
  console.log('🔍 ErrorBanner: Component rendered with errors:', errors);
  console.log('🔍 ErrorBanner: isVisible:', isVisible);

  // Auto-hide after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  if (!isVisible || errors.length === 0) {
    return null;
  }

  const hasCriticalErrors = errors.some(error => 
    error.includes('NOTOK') || 
    error.includes('rate limit') || 
    error.includes('API key')
  );

  const getBannerType = () => {
    if (hasCriticalErrors) {
      return {
        bgColor: 'bg-red-600',
        borderColor: 'border-red-500',
        icon: ExclamationTriangleIcon,
        iconColor: 'text-red-200',
        title: 'Server Technical Issues',
        description: 'Some data may not be showing due to API errors'
      };
    }
    
    return {
      bgColor: 'bg-yellow-600',
      borderColor: 'border-yellow-500',
      icon: InformationCircleIcon,
      iconColor: 'text-yellow-200',
      title: 'Partial Data Available',
      description: 'Some features may be limited due to API issues'
    };
  };

  const bannerType = getBannerType();
  const Icon = bannerType.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed bottom-4 left-4 right-4 z-50 ${bannerType.bgColor} ${bannerType.borderColor} border-2 rounded-xl shadow-2xl backdrop-blur-sm`}
      >
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <Icon className={`w-6 h-6 mt-0.5 ${bannerType.iconColor}`} />
              <div className="flex-1">
                <h3 className="text-white font-semibold text-sm">
                  {bannerType.title}
                </h3>
                <p className="text-white text-xs opacity-90 mt-1">
                  {bannerType.description}
                </p>
                
                {/* Error Details (Expandable) */}
                {errors.length > 0 && (
                  <div className="mt-3">
                    <button
                      onClick={handleExpand}
                      className="text-white text-xs opacity-80 hover:opacity-100 underline"
                    >
                      {isExpanded ? 'Hide Details' : `Show ${errors.length} Error${errors.length > 1 ? 's' : ''}`}
                    </button>
                    
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-2 overflow-hidden"
                        >
                          <div className="bg-black bg-opacity-20 rounded-lg p-3 space-y-2">
                            {errors.map((error, index) => (
                              <div key={index} className="text-white text-xs opacity-80 font-mono">
                                <span className="text-red-300">❌</span> {error}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
            
            <button
              onClick={handleDismiss}
              className="text-white opacity-70 hover:opacity-100 transition-opacity ml-2"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
