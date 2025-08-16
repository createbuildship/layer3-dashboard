'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  XCircleIcon 
} from '@heroicons/react/24/outline';
import { errorTracker } from '../lib/errorTracker';

export default function StatusBar() {
  const [status, setStatus] = useState<'live' | 'issues' | 'offline'>('live');
  const [errorCount, setErrorCount] = useState(0);

  useEffect(() => {
    // Subscribe to error updates
    const unsubscribe = errorTracker.addListener((apiErrors) => {
      const recentErrors = apiErrors.filter(error => {
        // Only count errors from last 2 minutes
        const twoMinutesAgo = Date.now() - (2 * 60 * 1000);
        return error.timestamp > twoMinutesAgo;
      });

      setErrorCount(recentErrors.length);
      
      // Determine status based on errors
      if (recentErrors.length === 0) {
        setStatus('live');
      } else if (recentErrors.length <= 3) {
        setStatus('issues');
      } else {
        setStatus('offline');
      }
    });

    // Cleanup subscription
    return unsubscribe;
  }, []);

  const getStatusConfig = () => {
    switch (status) {
      case 'live':
        return {
          icon: CheckCircleIcon,
          color: 'text-green-400',
          bgColor: 'bg-green-900 bg-opacity-20',
          borderColor: 'border-green-500',
          text: 'Live'
        };
      case 'issues':
        return {
          icon: ExclamationTriangleIcon,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-900 bg-opacity-20',
          borderColor: 'border-yellow-500',
          text: 'Issues'
        };
      case 'offline':
        return {
          icon: XCircleIcon,
          color: 'text-red-400',
          bgColor: 'bg-red-900 bg-opacity-20',
          borderColor: 'border-red-500',
          text: 'Offline'
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed bottom-4 right-4 z-50 ${config.bgColor} ${config.borderColor} border rounded-lg px-3 py-2 text-xs font-mono backdrop-blur-sm`}
    >
      <div className="flex items-center space-x-2">
        <Icon className={`w-3 h-3 ${config.color}`} />
        <span className="text-white">
          backend: <span className={config.color}>{config.text}</span>
          {errorCount > 0 && (
            <span className="text-gray-400 ml-1">| {errorCount} error{errorCount > 1 ? 's' : ''}</span>
          )}
        </span>
      </div>
    </motion.div>
  );
}
