'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { cache, CACHE_KEYS } from '../lib/cache';

interface RefreshButtonProps {
  address: string;
  onRefresh: () => void;
  className?: string;
}

export default function RefreshButton({ address, onRefresh, className = '' }: RefreshButtonProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const getCacheStatus = () => {
    const balanceStatus = cache.getStatus(CACHE_KEYS.BALANCES(address));
    const txStatus = cache.getStatus(CACHE_KEYS.TRANSACTION_COUNTS(address));
    
    if (!balanceStatus && !txStatus) {
      return { status: 'no-cache', message: 'No cached data' };
    }
    
    if (balanceStatus && txStatus) {
      const oldestAge = Math.max(balanceStatus.age, txStatus.age);
      const oldestAgeSeconds = Math.max(balanceStatus.ageSeconds, txStatus.ageSeconds);
      const oldestExpiresIn = Math.min(balanceStatus.expiresIn, txStatus.expiresIn);
      
      if (oldestExpiresIn <= 0) {
        return { status: 'expired', message: 'Data expired' };
      }
      
      // More precise time display
      if (oldestAgeSeconds < 10) {
        return { status: 'fresh', message: 'Just now' };
      } else if (oldestAgeSeconds < 30) {
        return { status: 'fresh', message: 'Recent' };
      } else if (oldestAgeSeconds < 60) {
        return { status: 'fresh', message: `${oldestAgeSeconds}s ago` };
      } else if (oldestAge < 2) {
        return { status: 'cached', message: `${oldestAgeSeconds}s ago (expires in ${oldestExpiresIn}m)` };
      } else {
        return { 
          status: 'cached', 
          message: `${oldestAge}m ago (expires in ${oldestExpiresIn}m)` 
        };
      }
    }
    
    return { status: 'partial', message: 'Partial cache' };
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    try {
      // Clear cache for this address
      cache.delete(CACHE_KEYS.BALANCES(address));
      cache.delete(CACHE_KEYS.TRANSACTION_COUNTS(address));
      
      // Trigger refresh in parent component
      onRefresh();
      
      setLastRefresh(new Date());
      
      // Show success feedback
      setTimeout(() => {
        setIsRefreshing(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error refreshing data:', error);
      setIsRefreshing(false);
    }
  };

  const cacheStatus = getCacheStatus();
  
  const getStatusColor = () => {
    switch (cacheStatus.status) {
      case 'fresh': return 'text-green-400';
      case 'cached': return 'text-blue-400';
      case 'expired': return 'text-yellow-400';
      case 'partial': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = () => {
    switch (cacheStatus.status) {
      case 'fresh': return '🟢';
      case 'cached': return '🔵';
      case 'expired': return '🟡';
      case 'partial': return '🟠';
      default: return '⚪';
    }
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Cache Status */}
      <div className="flex items-center space-x-2 text-sm">
        <span className={getStatusColor()}>{getStatusIcon()}</span>
        <span className={`text-xs ${getStatusColor()}`}>
          {cacheStatus.message}
        </span>
      </div>
      
      {/* Last Refresh Time */}
      {lastRefresh && (
        <div className="text-xs text-gray-400">
          Last: {lastRefresh.toLocaleTimeString()}
        </div>
      )}
      
      {/* Refresh Button */}
      <motion.button
        onClick={handleRefresh}
        disabled={isRefreshing}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
          isRefreshing
            ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg'
        }`}
        whileHover={!isRefreshing ? { scale: 1.05 } : {}}
        whileTap={!isRefreshing ? { scale: 0.95 } : {}}
      >
        <motion.div
          animate={isRefreshing ? { rotate: 360 } : {}}
          transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0, ease: "linear" }}
        >
          <ArrowPathIcon className="w-4 h-4" />
        </motion.div>
        <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
      </motion.button>
    </div>
  );
}
