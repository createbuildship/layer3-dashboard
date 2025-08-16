'use client';

import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon, 
  ShieldExclamationIcon,
  ClockIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

interface SuspiciousTransaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  chainName: string;
  riskLevel: 'high' | 'medium' | 'low';
  riskType: string;
  description: string;
}

const mockSuspiciousTransactions: SuspiciousTransaction[] = [
  {
    hash: '0x7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
    from: '0x1234567890abcdef1234567890abcdef12345678',
    to: '0x9876543210fedcba9876543210fedcba98765432',
    value: '2.5',
    timestamp: Date.now() - 3600000, // 1 hour ago
    chainName: 'Ethereum',
    riskLevel: 'high',
    riskType: 'Large Unusual Transfer',
    description: 'Unusually large transfer to unknown address with no prior interaction history'
  },
  {
    hash: '0x9f8e7d6c5b4a3928f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6d5c4b3a2918f7e6d',
    from: '0xabcdef1234567890abcdef1234567890abcdef12',
    to: '0x1234567890abcdef1234567890abcdef12345678',
    value: '0.8',
    timestamp: Date.now() - 7200000, // 2 hours ago
    chainName: 'Polygon',
    riskLevel: 'medium',
    riskType: 'Contract Interaction Risk',
    description: 'Interaction with newly deployed contract (less than 24h old) with high gas usage'
  },
  {
    hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    from: '0x1234567890abcdef1234567890abcdef12345678',
    to: '0x0000000000000000000000000000000000000000',
    value: '0.0',
    timestamp: Date.now() - 10800000, // 3 hours ago
    chainName: 'BSC',
    riskLevel: 'low',
    riskType: 'Zero Value Contract Call',
    description: 'Contract call with zero value - potential approval or permission change'
  },
  {
    hash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
    from: '0x9876543210fedcba9876543210fedcba98765432',
    to: '0x1234567890abcdef1234567890abcdef12345678',
    value: '1.2',
    timestamp: Date.now() - 14400000, // 4 hours ago
    chainName: 'Arbitrum',
    riskLevel: 'high',
    riskType: 'Suspicious Token Transfer',
    description: 'Transfer from address flagged by community for potential scam activities'
  }
];

export default function SuspiciousTransactions() {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return 'text-red-400 bg-red-900 bg-opacity-30 border-red-500';
      case 'medium':
        return 'text-yellow-400 bg-yellow-900 bg-opacity-30 border-yellow-500';
      case 'low':
        return 'text-blue-400 bg-blue-900 bg-opacity-30 border-blue-500';
      default:
        return 'text-gray-400 bg-gray-900 bg-opacity-30 border-gray-500';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return <ShieldExclamationIcon className="w-5 h-5 text-red-400" />;
      case 'medium':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
      case 'low':
        return <ClockIcon className="w-5 h-5 text-blue-400" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatValue = (value: string) => {
    if (parseFloat(value) === 0) return '0.0';
    return parseFloat(value).toFixed(4);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-[#1a1a1a] rounded-2xl shadow-2xl p-8 border border-[#2a2a2a]"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
            <ShieldExclamationIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Suspicious Transactions</h3>
            <p className="text-gray-400 text-sm">Potential risk transactions detected</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-400">{mockSuspiciousTransactions.length}</div>
          <div className="text-sm text-gray-400">Risk TXs</div>
        </div>
      </div>

      {/* Risk Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-red-900 bg-opacity-20 border border-red-500 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ShieldExclamationIcon className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-semibold">High Risk</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {mockSuspiciousTransactions.filter(tx => tx.riskLevel === 'high').length}
          </div>
          <div className="text-sm text-red-300">Transactions</div>
        </div>
        
        <div className="bg-yellow-900 bg-opacity-20 border border-yellow-500 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 font-semibold">Medium Risk</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {mockSuspiciousTransactions.filter(tx => tx.riskLevel === 'medium').length}
          </div>
          <div className="text-sm text-yellow-300">Transactions</div>
        </div>
        
        <div className="bg-blue-900 bg-opacity-20 border border-blue-500 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <ClockIcon className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">Low Risk</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {mockSuspiciousTransactions.filter(tx => tx.riskLevel === 'low').length}
          </div>
          <div className="text-sm text-blue-300">Transactions</div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {mockSuspiciousTransactions.map((tx, index) => (
          <motion.div
            key={tx.hash}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="border border-[#2a2a2a] rounded-xl p-4 hover:bg-[#252525] transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                {getRiskIcon(tx.riskLevel)}
                <div>
                  <div className="font-semibold text-white">{tx.riskType}</div>
                  <div className="text-sm text-gray-400">{tx.chainName}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(tx.riskLevel)}`}>
                  {tx.riskLevel.toUpperCase()} RISK
                </div>
                <div className="text-sm text-gray-400 mt-1">{formatDate(tx.timestamp)}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm mb-3">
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
                <span className="ml-2 font-semibold text-white flex items-center space-x-1">
                  <CurrencyDollarIcon className="w-4 h-4" />
                  <span>{formatValue(tx.value)} ETH</span>
                </span>
              </div>
              <div>
                <span className="text-gray-400">Chain:</span>
                <span className="ml-2 text-white">{tx.chainName}</span>
              </div>
            </div>
            
            <div className="bg-[#252525] rounded-lg p-3">
              <div className="text-sm text-gray-300">{tx.description}</div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-[#2a2a2a]">
              <span className="text-xs text-gray-400 font-mono">
                {tx.hash}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-yellow-900 bg-opacity-20 border border-yellow-500 rounded-xl">
        <div className="flex items-start space-x-3">
          <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400 mt-0.5" />
          <div className="text-sm text-yellow-200">
            <strong>Disclaimer:</strong> This analysis is based on automated risk detection algorithms. 
            Not all flagged transactions are necessarily malicious. Always conduct your own research 
            and due diligence before making any decisions.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
