'use client';

import { motion } from 'framer-motion';
import { 
  CurrencyDollarIcon, 
  FireIcon, 
  SparklesIcon, 
  BoltIcon 
} from '@heroicons/react/24/outline';
import { cache, CACHE_KEYS } from '../lib/cache';

interface BalanceCardProps {
  balances: {
    ethereum?: string;
    polygon?: string;
    arbitrum?: string;
    optimism?: string;
    bsc?: string;
    base?: string;
    avalanche?: string;
  };
  transactionCounts?: any;
  chainMaxi?: {
    title: string;
    maxTransactions: number;
  };
}

const chainConfigs = {
  ethereum: { name: 'Ethereum', icon: FireIcon, color: 'from-blue-500 to-blue-600' },
  polygon: { name: 'Polygon', icon: SparklesIcon, color: 'from-purple-500 to-purple-600' },
  bsc: { name: 'BSC', icon: SparklesIcon, color: 'from-yellow-500 to-yellow-600' },
  arbitrum: { name: 'Arbitrum', icon: BoltIcon, color: 'from-blue-600 to-blue-700' },
  optimism: { name: 'Optimism', icon: CurrencyDollarIcon, color: 'from-red-500 to-red-600' },
  base: { name: 'Base', icon: CurrencyDollarIcon, color: 'from-blue-500 to-blue-700' },
  avalanche: { name: 'Avalanche', icon: FireIcon, color: 'from-red-600 to-red-700' }
};

export default function BalanceCard({ balances, transactionCounts, chainMaxi }: BalanceCardProps) {
  // Get cache status for display
  const getCacheIndicator = () => {
    // This is a simplified version - the main cache status is shown in the RefreshButton
    return '💾'; // Simple cache icon
  };

  return (
    <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-6 border border-[#2a2a2a]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h3 className="text-xl font-semibold text-white">Multi-Chain Balances</h3>
          <span className="text-sm text-gray-400">{getCacheIndicator()}</span>
        </div>
        {chainMaxi && (
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 rounded-xl text-white text-sm font-bold">
            🏆 {chainMaxi.title}
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {Object.entries(chainConfigs).map(([chain, config]) => {
          const Icon = config.icon;
          const balance = balances[chain as keyof typeof balances] || '0.0000';
          const txCount = transactionCounts?.[chain]?.count || 0;
          
          return (
            <motion.div
              key={chain}
              whileHover={{ scale: 1.02 }}
              className={`bg-gradient-to-r ${config.color} rounded-lg p-4 text-white`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <Icon className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">{config.name}</span>
                </div>
                <span className="text-xs bg-black bg-opacity-30 text-white px-2 py-1 rounded-full font-medium">
                  {txCount} tx
                </span>
              </div>
              <div className="text-2xl font-bold">{balance}</div>
              <div className="text-xs opacity-90">ETH</div>
            </motion.div>
          );
        })}
      </div>
      
      {chainMaxi && (
        <div className="mt-4 p-3 bg-[#252525] rounded-lg border border-[#3a3a3a]">
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Most Active Chain</div>
            <div className="text-lg font-bold text-white">{chainMaxi.title}</div>
            <div className="text-sm text-gray-300">{chainMaxi.maxTransactions} transactions</div>
          </div>
        </div>
      )}
    </div>
  );
}

