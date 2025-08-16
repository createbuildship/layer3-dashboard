import { Transaction } from '@/types';

export interface BehaviorAnalysis {
  labels: string[];
  swapCount: number;
  spendingAmount: number;
  savingAmount: number;
  airdropCount: number;
  totalVolume: number;
}

// Known DEX addresses for swap detection
const KNOWN_DEX_ADDRESSES = {
  // Uniswap V2 & V3
  '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D': 'Uniswap V2 Router',
  '0xE592427A0AEce92De3Edee1F18E0157C05861564': 'Uniswap V3 Router',
  '0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45': 'Uniswap V3 Router',
  
  // SushiSwap
  '0xd9e1cE17f2641f24aE83637ab66a2cca9C378B9F': 'SushiSwap Router',
  
  // PancakeSwap
  '0x10ED43C718714eb63d5aA57B78B54704E256024E': 'PancakeSwap Router',
  
  // 1inch
  '0x1111111254EEB25477B68fb85Ed929f73A960582': '1inch Router',
  
  // Balancer
  '0xBA12222222228d8Ba445958a75a0704d566BF2C8': 'Balancer Vault',
  
  // Curve
  '0x99a58482BD75cbab83b27EC03CA68eF489f58202': 'Curve Router',
  
  // GMX
  '0xaBBc5F99639c9B6bCb58544ddf04EFA6802F4064': 'GMX Router',
  
  // Perpetual Protocol
  '0xE592427A0AEce92De3Edee1F18E0157C05861564': 'Perpetual Router'
};

// Known airdrop contract patterns
const AIRDROP_PATTERNS = [
  '0x0000000000000000000000000000000000000000', // Zero address (common in airdrops)
  '0x1111111111111111111111111111111111111111', // Another common pattern
];

// Known airdrop contracts
const KNOWN_AIRDROP_CONTRACTS = [
  '0x4D7C363DED4B3b4e1F954494d2Bc3955eA4575c1', // Example airdrop contract
  '0x8B396ddF906D552b2Fc4d8C182F42B275Ff95577', // Example airdrop contract
];

export function analyzeUserBehavior(transactions: Transaction[], userAddress: string): BehaviorAnalysis {
  let swapCount = 0;
  let spendingAmount = 0;
  let savingAmount = 0;
  let airdropCount = 0;
  let totalVolume = 0;
  
  const labels: string[] = [];
  
  // Early return for empty transactions
  if (!transactions || transactions.length === 0) {
    return {
      labels: ['New User'],
      swapCount: 0,
      spendingAmount: 0,
      savingAmount: 0,
      airdropCount: 0,
      totalVolume: 0
    };
  }
  
  transactions.forEach(tx => {
    const value = parseFloat(tx.value) || 0;
    totalVolume += value;
    
    // Check if transaction is a swap (interaction with known DEX)
    if (KNOWN_DEX_ADDRESSES[tx.to as keyof typeof KNOWN_DEX_ADDRESSES] || 
        KNOWN_DEX_ADDRESSES[tx.from as keyof typeof KNOWN_DEX_ADDRESSES]) {
      swapCount++;
    }
    
    // Check if user is spending (sending out)
    if (tx.from.toLowerCase() === userAddress.toLowerCase()) {
      spendingAmount += value;
    }
    
    // Check if user is receiving (saving/incoming)
    if (tx.to.toLowerCase() === userAddress.toLowerCase()) {
      savingAmount += value;
      
      // Check for potential airdrops
      if (value > 0 && (
        AIRDROP_PATTERNS.includes(tx.from) ||
        KNOWN_AIRDROP_CONTRACTS.includes(tx.from) ||
        (value > 0.1 && tx.from !== userAddress) // Large incoming from unknown address
      )) {
        airdropCount++;
      }
    }
  });
  
  // Determine behavior labels based on patterns
  
  // Swap Maxi: High number of swaps (lowered threshold)
  if (swapCount >= 3) {
    labels.push('Swap Maxi');
  } else if (swapCount >= 1) {
    labels.push('Active Trader');
  }
  
  // Spender: High outgoing volume (lowered threshold)
  if (spendingAmount > 0.3) {
    labels.push('Spender');
  } else if (spendingAmount > 0.1) {
    labels.push('Moderate Spender');
  }
  
  // Saver: High incoming volume or low spending (lowered threshold)
  if (savingAmount > spendingAmount * 1.2 && savingAmount > 0.2) {
    labels.push('Saver');
  } else if (spendingAmount < 0.05 && savingAmount > 0.05) {
    labels.push('Conservative');
  }
  
  // Airdrop Receiver: Multiple airdrops (lowered threshold)
  if (airdropCount >= 1) {
    labels.push('Airdrop Receiver');
  }
  
  // High Volume Trader (lowered threshold)
  if (totalVolume > 1.0) {
    labels.push('High Volume');
  }
  
  // DeFi User (lowered threshold)
  if (swapCount > 0 || spendingAmount > 0.1) {
    labels.push('DeFi User');
  }
  
  // Chain Specific User
  if (transactions.length > 0) {
    const chainCounts: { [key: number]: number } = {};
    transactions.forEach(tx => {
      chainCounts[tx.chainId] = (chainCounts[tx.chainId] || 0) + 1;
    });
    
    const mostActiveChain = Object.entries(chainCounts).sort(([,a], [,b]) => b - a)[0];
    if (mostActiveChain && mostActiveChain[1] >= 2) {
      const chainNames: { [key: number]: string } = {
        1: 'ETH User',
        137: 'Poly User', 
        56: 'BSC User',
        42161: 'Arbi User',
        10: 'Opti User',
        8453: 'Base User',
        43114: 'Ava User'
      };
      labels.push(chainNames[mostActiveChain[0] as keyof typeof chainNames] || 'Multi-Chain');
    }
  }
  
  // New User
  if (transactions.length <= 2 && totalVolume < 0.05) {
    labels.push('New User');
  }
  
  // If no specific labels, add a general one
  if (labels.length === 0) {
    if (totalVolume > 0) {
      labels.push('Active User');
    } else {
      labels.push('Chain Explorer');
    }
  }
  
  return {
    labels: labels.slice(0, 3), // Limit to top 3 labels
    swapCount,
    spendingAmount,
    savingAmount,
    airdropCount,
    totalVolume
  };
}
