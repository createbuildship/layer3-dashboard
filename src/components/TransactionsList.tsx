'use client';

import { useState } from 'react';
import { Transaction } from '@/types';
import { motion } from 'framer-motion';
import { 
  ArrowUpIcon, 
  ArrowDownIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ClockIcon,
  ChevronDownIcon 
} from '@heroicons/react/24/outline';

interface TransactionsListProps {
  transactions: Transaction[];
  userAddress: string;
}

const chainNames = {
  1: 'Ethereum',
  137: 'Polygon',
  56: 'BSC',
  42161: 'Arbitrum',
  10: 'Optimism',
  8453: 'Base',
  43114: 'Avalanche'
};

export default function TransactionsList({ transactions, userAddress }: TransactionsListProps) {
  const [showAll, setShowAll] = useState(false);
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <ClockIcon className="w-5 h-5 text-yellow-500" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-400 bg-green-900 bg-opacity-30';
      case 'failed':
        return 'text-red-400 bg-red-900 bg-opacity-30';
      case 'pending':
        return 'text-yellow-400 bg-yellow-900 bg-opacity-30';
      default:
        return 'text-gray-400 bg-gray-900 bg-opacity-30';
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Show only first 3 transactions initially, or all if showAll is true
  const displayedTransactions = showAll ? transactions : transactions.slice(0, 3);
  const hasMore = transactions.length > 3;

  return (
    <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-6 border border-[#2a2a2a]">
      <h3 className="text-xl font-semibold text-white mb-4">Recent Transactions</h3>
      
      {transactions.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 mb-4">
            <ClockIcon className="w-16 h-16 mx-auto" />
          </div>
          <h4 className="text-lg font-semibold text-gray-300 mb-2">No Transactions Found</h4>
          <p className="text-gray-500 text-sm">
            This address doesn't have any recent transactions on supported chains.
          </p>
        </div>
      ) : (
        <>
          <div className="max-h-96 overflow-y-auto pr-2 space-y-3">
            {displayedTransactions.map((tx, index) => {
            const isIncoming = tx.to.toLowerCase() === userAddress.toLowerCase();
            
            return (
              <motion.div
                key={tx.hash}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border border-[#2a2a2a] rounded-lg p-4 hover:bg-[#252525] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {isIncoming ? (
                      <ArrowDownIcon className="w-5 h-5 text-green-500" />
                    ) : (
                      <ArrowUpIcon className="w-5 h-5 text-red-500" />
                    )}
                    <div>
                      <div className="font-medium text-white">
                        {isIncoming ? 'Received' : 'Sent'}
                      </div>
                      <div className="text-sm text-gray-400">
                        {formatDate(tx.timestamp)}
                      </div>
                      {tx.chainName && (
                        <div className="text-xs text-blue-400 font-medium">
                          {tx.chainName}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(tx.status)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">From:</span>
                    <span className="ml-2 font-mono text-white">{formatAddress(tx.from)}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">To:</span>
                    <span className="ml-2 font-mono text-white">{formatAddress(tx.to)}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Amount:</span>
                    <span className="ml-2 font-semibold text-white">{tx.value} ETH</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Chain:</span>
                    <span className="ml-2 text-white">{tx.chainName || chainNames[tx.chainId as keyof typeof chainNames] || 'Unknown'}</span>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-[#2a2a2a]">
                  <span className="text-xs text-gray-400 font-mono">
                    {tx.hash}
                  </span>
                </div>
              </motion.div>
            );
          })}
          </div>
          
          {/* Load More Button */}
          {hasMore && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
              >
                <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} />
                <span>{showAll ? 'Show Less' : `Load More (${transactions.length - 3} more)`}</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

