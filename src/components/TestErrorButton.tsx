'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { trackAPIError } from '../lib/errorTracker';

export default function TestErrorButton() {
  const [isVisible, setIsVisible] = useState(true);

  const testError = () => {
    console.log('🧪 TestErrorButton: Triggering test error');
    trackAPIError('NOTOK: Test error for banner testing', 'test-chain');
  };

  const testMultipleErrors = () => {
    console.log('🧪 TestErrorButton: Triggering multiple test errors');
    trackAPIError('NOTOK: Optimism API error test', 'optimism');
    trackAPIError('NOTOK: Arbitrum API error test', 'arbitrum');
    trackAPIError('NOTOK: Base API error test', 'base');
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 right-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg"
    >
      <div className="flex items-center space-x-2 mb-2">
        <ExclamationTriangleIcon className="w-5 h-5" />
        <span className="text-sm font-semibold">Test Error Banner</span>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={testError}
          className="w-full bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded transition-colors"
        >
          Test Single Error
        </button>
        
        <button
          onClick={testMultipleErrors}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs px-3 py-1 rounded transition-colors"
        >
          Test Multiple Errors
        </button>
        
        <button
          onClick={() => setIsVisible(false)}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white text-xs px-3 py-1 rounded transition-colors"
        >
          Hide Test Panel
        </button>
      </div>
    </motion.div>
  );
}
