'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BeakerIcon } from '@heroicons/react/24/outline';
import { analyzeUserBehavior } from '../lib/behaviorAnalyzer';
import { Transaction } from '@/types';

export default function TestBehaviorButton() {
  const [testResults, setTestResults] = useState<string>('');

  const runBehaviorTest = () => {
    // Test data - simulate different user behaviors
    const testAddress = '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6';
    
    // Test 1: Swap Maxi
    const swapMaxiTransactions: Transaction[] = [
      {
        hash: '0x123...',
        from: testAddress,
        to: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D', // Uniswap V2
        value: '0.1',
        timestamp: Date.now() - 86400000,
        chainId: 1,
        status: 'success',
        chainName: 'Ethereum'
      },
      {
        hash: '0x456...',
        from: testAddress,
        to: '0xE592427A0AEce92De3Edee1F18E0157C05861564', // Uniswap V3
        value: '0.2',
        timestamp: Date.now() - 172800000,
        chainId: 1,
        status: 'success',
        chainName: 'Ethereum'
      },
      {
        hash: '0x789...',
        from: testAddress,
        to: '0xd9e1cE17f2641f24aE83637ab66a2cca9C378B9F', // SushiSwap
        value: '0.15',
        timestamp: Date.now() - 259200000,
        chainId: 137,
        status: 'success',
        chainName: 'Polygon'
      },
      {
        hash: '0xabc...',
        from: testAddress,
        to: '0x10ED43C718714eb63d5aA57B78B54704E256024E', // PancakeSwap
        value: '0.08',
        timestamp: Date.now() - 345600000,
        chainId: 56,
        status: 'success',
        chainName: 'BSC'
      },
      {
        hash: '0xdef...',
        from: testAddress,
        to: '0x1111111254EEB25477B68fb85Ed929f73A960582', // 1inch
        value: '0.12',
        timestamp: Date.now() - 432000000,
        chainId: 1,
        status: 'success',
        chainName: 'Ethereum'
      }
    ];

    // Test 2: Airdrop Receiver
    const airdropTransactions: Transaction[] = [
      {
        hash: '0x111...',
        from: '0x0000000000000000000000000000000000000000', // Zero address
        to: testAddress,
        value: '0.5',
        timestamp: Date.now() - 86400000,
        chainId: 1,
        status: 'success',
        chainName: 'Ethereum'
      },
      {
        hash: '0x222...',
        from: '0x1111111111111111111111111111111111111111', // Another pattern
        to: testAddress,
        value: '0.3',
        timestamp: Date.now() - 172800000,
        chainId: 137,
        status: 'success',
        chainName: 'Polygon'
      }
    ];

    // Test 3: Conservative Saver
    const saverTransactions: Transaction[] = [
      {
        hash: '0x333...',
        from: '0x9876543210fedcba...',
        to: testAddress,
        value: '1.0',
        timestamp: Date.now() - 86400000,
        chainId: 1,
        status: 'success',
        chainName: 'Ethereum'
      },
      {
        hash: '0x444...',
        from: '0xabcdef1234567890...',
        to: testAddress,
        value: '0.8',
        timestamp: Date.now() - 172800000,
        chainId: 137,
        status: 'success',
        chainName: 'Polygon'
      }
    ];

    const results = [
      '🧪 BEHAVIOR ANALYSIS TEST RESULTS:',
      '',
      '1️⃣ SWAP MAXI TEST:',
      JSON.stringify(analyzeUserBehavior(swapMaxiTransactions, testAddress), null, 2),
      '',
      '2️⃣ AIRDROP RECEIVER TEST:',
      JSON.stringify(analyzeUserBehavior(airdropTransactions, testAddress), null, 2),
      '',
      '3️⃣ CONSERVATIVE SAVER TEST:',
      JSON.stringify(analyzeUserBehavior(saverTransactions, testAddress), null, 2)
    ].join('\n');

    setTestResults(results);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <motion.button
        onClick={runBehaviorTest}
        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-medium shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <BeakerIcon className="w-5 h-5 inline mr-2" />
        Test Behavior
      </motion.button>
      
      {testResults && (
        <div className="mt-4 p-4 bg-black bg-opacity-90 text-green-400 rounded-lg max-w-md text-xs font-mono whitespace-pre-wrap">
          {testResults}
        </div>
      )}
    </div>
  );
}
