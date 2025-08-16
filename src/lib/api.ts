import axios from 'axios';
import { Layer3User, UserDetails, Transaction, NFT } from '@/types';
import { cache, CACHE_KEYS, CACHE_TTL } from './cache';
import { analyzeUserBehavior } from './behaviorAnalyzer';

const LAYER3_API_BASE = 'https://layer3.xyz/api/assignment';

// Note: API keys are now handled server-side in /api/balances route

export async function fetchTopUsers(): Promise<Layer3User[]> {
  try {
    const response = await axios.get(`${LAYER3_API_BASE}/users`);
    console.log('API Response:', response.data);
    
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      const users = response.data.map((user: Layer3User, index: number) => ({
        ...user,
        rank: index + 1
      }));
      return users.sort((a: Layer3User, b: Layer3User) => b.xp - a.xp);
    } else {
      console.log('API returned empty or invalid data, using mock data');
      return getMockUsers();
    }
  } catch (error) {
    console.error('Error fetching top users:', error);
    console.log('Falling back to mock data');
    return getMockUsers();
  }
}

// Mock data for development and demo purposes
function getMockUsers(): Layer3User[] {
  return [
    {
      address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
      username: 'CryptoWhale',
      xp: 15420,
      rank: 1,
      behaviorLabels: ['Swap Maxi', 'High Volume', 'DeFi User']
    },
    {
      address: '0x8ba1f109551bD432803012645Hac136c772c37c5',
      username: 'DeFiMaster',
      xp: 12850,
      rank: 2,
      behaviorLabels: ['Swap Maxi', 'Spender', 'ETH User']
    },
    {
      address: '0x1234567890123456789012345678901234567890',
      username: 'NFTCollector',
      xp: 11230,
      rank: 3,
      behaviorLabels: ['Airdrop Receiver', 'Saver', 'Conservative']
    },
    {
      address: '0xabcdef1234567890abcdef1234567890abcdef12',
      username: 'Layer3Legend',
      xp: 9870,
      rank: 4,
      behaviorLabels: ['Active Trader', 'Moderate Spender', 'Multi-Chain']
    },
    {
      address: '0x9876543210987654321098765432109876543210',
      username: 'Web3Warrior',
      xp: 8450,
      rank: 5,
      behaviorLabels: ['DeFi User', 'Spender', 'Poly User']
    },
    {
      address: '0xfedcba0987654321fedcba0987654321fedcba09',
      username: 'BlockchainBoss',
      xp: 7230,
      rank: 6,
      behaviorLabels: ['New User', 'Chain Explorer']
    }
  ];
}

export async function fetchUserDetails(address: string, forceRefresh: boolean = false): Promise<UserDetails | null> {
  try {
    // Try to fetch from API first
    const response = await axios.get(`${LAYER3_API_BASE}/users`);
    console.log('🔍 API Response type:', typeof response.data);
    console.log('🔍 API Response is array:', Array.isArray(response.data));
    console.log('🔍 API Response data:', response.data);
    
    // Check if response.data is an array before calling .find()
    let user: Layer3User | undefined;
    if (response.data && Array.isArray(response.data)) {
      user = response.data.find((u: Layer3User) => 
        u.address.toLowerCase() === address.toLowerCase()
      );
    }
    
    // If no user found in API, check mock data
    if (!user) {
      console.log('No user found in API response, falling back to mock data');
      const mockUsers = getMockUsers();
      user = mockUsers.find((u: Layer3User) => 
        u.address.toLowerCase() === address.toLowerCase()
      );
    }
    
    if (!user) {
      console.log('User not found in mock data either');
      return null;
    }

    // Fetch blockchain data in parallel
    const [balance, transactionCounts, transactions, nfts] = await Promise.all([
      fetchUserBalances(address, forceRefresh),
      fetchTransactionCounts(address, forceRefresh),
      fetchUserTransactions(address),
      fetchUserNFTs(address)
    ]);

    // Analyze user behavior based on transactions
    console.log('🔍 Analyzing user behavior for address:', address);
    console.log('🔍 Transactions to analyze:', transactions);
    const behaviorAnalysis = analyzeUserBehavior(transactions, address);
    console.log('✅ Behavior analysis result:', behaviorAnalysis);

    return {
      ...user,
      balance,
      transactionCounts,
      transactions,
      nfts,
      behaviorLabels: behaviorAnalysis.labels
    };
  } catch (error) {
    console.error('Error fetching user details:', error);
    console.log('Falling back to mock data due to API error');
    
    // Fallback to mock data
    const mockUsers = getMockUsers();
    const user = mockUsers.find((u: Layer3User) => 
      u.address.toLowerCase() === address.toLowerCase()
    );
    
    if (!user) {
      console.log('User not found in mock data either');
      return null;
    }

    // Return mock data with blockchain info
    const [balance, transactionCounts, transactions, nfts] = await Promise.all([
      fetchUserBalances(address, forceRefresh),
      fetchTransactionCounts(address, forceRefresh),
      fetchUserTransactions(address),
      fetchUserNFTs(address)
    ]);

    // Analyze user behavior based on transactions
    console.log('🔍 Analyzing user behavior for address (fallback):', address);
    console.log('🔍 Transactions to analyze (fallback):', transactions);
    const behaviorAnalysis = analyzeUserBehavior(transactions, address);
    console.log('✅ Behavior analysis result (fallback):', behaviorAnalysis);

    return {
      ...user,
      balance,
      transactionCounts,
      transactions,
      nfts,
      behaviorLabels: behaviorAnalysis.labels
    };
  }
}

async function fetchUserBalances(address: string, forceRefresh: boolean = false) {
  const cacheKey = CACHE_KEYS.BALANCES(address);
  
  // Check cache first (unless force refresh)
  if (!forceRefresh) {
    const cachedData = cache.get(cacheKey);
    if (cachedData) {
      console.log('💾 Using cached balances for address:', address);
      return cachedData;
    }
  }
  
  try {
    console.log('🔍 Fetching fresh balances for address:', address);
    
    // Use our server-side API route instead of direct blockchain API calls
    const response = await axios.get(`/api/balances?address=${address}`);
    console.log('✅ Balances fetched from server:', response.data);
    
    // Cache the fresh data
    cache.set(cacheKey, response.data, CACHE_TTL.BALANCES);
    
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching balances:', error);
    
    // Try to return cached data even if expired
    const expiredData = cache.get(cacheKey);
    if (expiredData) {
      console.log('⚠️ Returning expired cached balances due to API error');
      return expiredData;
    }
    
    // Fallback to mock data if no cache available
    return {
      ethereum: '0.0000',
      polygon: '0.0000',
      bsc: '0.0000',
      arbitrum: '0.0000',
      optimism: '0.0000',
      base: '0.0000',
      avalanche: '0.0000'
    };
  }
}

async function fetchTransactionCounts(address: string, forceRefresh: boolean = false) {
  const cacheKey = CACHE_KEYS.TRANSACTION_COUNTS(address);
  
  // Check cache first (unless force refresh)
  if (!forceRefresh) {
    const cachedData = cache.get(cacheKey);
    if (cachedData) {
      console.log('💾 Using cached transaction counts for address:', address);
      return cachedData;
    }
  }
  
  try {
    console.log('🔍 Fetching fresh transaction counts for address:', address);
    
    // Use our server-side API route for transaction counts
    const response = await axios.get(`/api/transactions?address=${address}`);
    console.log('✅ Transaction counts fetched from server:', response.data);
    
    // Cache the fresh data
    cache.set(cacheKey, response.data, CACHE_TTL.TRANSACTION_COUNTS);
    
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching transaction counts:', error);
    
    // Try to return cached data even if expired
    const expiredData = cache.get(cacheKey);
    if (expiredData) {
      console.log('⚠️ Returning expired cached transaction counts due to API error');
      return expiredData;
    }
    
    // Fallback to mock data if server route fails
    return {
      ethereum: { count: 0, displayName: 'Ethereum', maxiTitle: 'ETH Maxi' },
      bsc: { count: 0, displayName: 'BSC', maxiTitle: 'BSC Maxi' },
      arbitrum: { count: 0, displayName: 'Arbitrum', maxiTitle: 'Arbi Maxi' },
      optimism: { count: 0, displayName: 'Optimism', maxiTitle: 'Opti Maxi' },
      base: { count: 0, displayName: 'Base', maxiTitle: 'Base Maxi' },
      avalanche: { count: 0, displayName: 'Avalanche', maxiTitle: 'Ava Maxi' },
      chainMaxi: { title: 'Chain Explorer', maxTransactions: 0 }
    };
  }
}

async function fetchUserTransactions(address: string, forceRefresh: boolean = false): Promise<Transaction[]> {
  const cacheKey = CACHE_KEYS.USER_DETAILS(address) + ':transactions';
  
  // Check cache first (unless force refresh)
  if (!forceRefresh) {
    const cachedData = cache.get<Transaction[]>(cacheKey);
    if (cachedData) {
      console.log('💾 Using cached transactions for address:', address);
      return cachedData;
    }
  }
  
  try {
    console.log('🔍 Fetching fresh transactions for address:', address);
    
    // Use our new server-side API route for real transaction data
    const response = await axios.get(`/api/transactions-list?address=${address}&limit=20`);
    console.log('✅ Real transactions fetched from server:', response.data);
    
    // Transform the response to match our Transaction interface
    const transactions = response.data.map((tx: any) => ({
      hash: tx.hash,
      from: tx.from,
      to: tx.to,
      value: tx.value,
      timestamp: tx.timestamp,
      chainId: tx.chainId,
      status: tx.status,
      chainName: tx.chainName,
      gasUsed: tx.gasUsed,
      gasPrice: tx.gasPrice,
      blockNumber: tx.blockNumber,
      confirmations: tx.confirmations
    }));
    
    console.log('✅ Transformed transactions:', transactions);
    console.log('📊 Transaction count:', transactions.length);
    
    // Cache the fresh data (shorter TTL for transactions as they change frequently)
    cache.set(cacheKey, transactions, 2); // 2 minutes cache
    
    return transactions;
  } catch (error) {
    console.error('❌ Error fetching real transactions:', error);
    
    // Try to return cached data even if expired
    const expiredData = cache.get<Transaction[]>(cacheKey);
    if (expiredData) {
      console.log('⚠️ Returning expired cached transactions due to API error');
      return expiredData;
    }
    
    // Fallback to mock data if no cache available
    console.log('💡 Falling back to mock transaction data');
    const mockTransactions = [
      // Swap Maxi behavior - multiple DEX interactions
      {
        hash: '0x1234567890abcdef...',
        from: address,
        to: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D', // Uniswap V2 Router
        value: '0.1',
        timestamp: Date.now() - 86400000, // 1 day ago
        chainId: 1,
        status: 'success' as const,
        chainName: 'Ethereum'
      },
      {
        hash: '0xabcdef1234567890...',
        from: '0x9876543210fedcba...',
        to: address,
        value: '0.05',
        timestamp: Date.now() - 172800000, // 2 days ago
        chainId: 137,
        status: 'success' as const,
        chainName: 'Polygon'
      },
      {
        hash: '0x9876543210fedcba...',
        from: address,
        to: '0xE592427A0AEce92De3Edee1F18E0157C05861564', // Uniswap V3 Router
        value: '0.2',
        timestamp: Date.now() - 259200000, // 3 days ago
        chainId: 1,
        status: 'success' as const,
        chainName: 'Ethereum'
      },
      // Airdrop behavior - incoming from zero address
      {
        hash: '0xfedcba0987654321...',
        from: '0x0000000000000000000000000000000000000000', // Zero address (potential airdrop)
        to: address,
        value: '0.15',
        timestamp: Date.now() - 345600000, // 4 days ago
        chainId: 1,
        status: 'success' as const,
        chainName: 'Ethereum'
      },
      // More DEX interactions to trigger Swap Maxi
      {
        hash: '0x1234567890abcdef...',
        from: address,
        to: '0xd9e1cE17f2641f24aE83637ab66a2cca9C378B9F', // SushiSwap Router
        value: '0.08',
        timestamp: Date.now() - 432000000, // 5 days ago
        chainId: 137,
        status: 'success' as const,
        chainName: 'Polygon'
      },
      // Additional spending to trigger Spender label
      {
        hash: '0xabcdef1234567890...',
        from: address,
        to: '0x1111111254EEB25477B68fb85Ed929f73A960582', // 1inch Router
        value: '0.12',
        timestamp: Date.now() - 518400000, // 6 days ago
        chainId: 1,
        status: 'success' as const,
        chainName: 'Ethereum'
      }
    ];
    
    console.log('🎲 Mock transactions fallback:', mockTransactions);
    return mockTransactions;
  }
}

async function fetchUserNFTs(address: string): Promise<NFT[]> {
  try {
    // For demo purposes, return mock data
    // In production, you would fetch real NFT data from various chain APIs
    return [
      {
        tokenId: '1234',
        name: 'Cool NFT #1234',
        description: 'A really cool NFT from the collection',
        image: '',
        contractAddress: '0x1234567890abcdef...',
        chainId: 1
      },
      {
        tokenId: '5678',
        name: 'Awesome NFT #5678',
        description: 'Another awesome NFT',
        image: '',
        contractAddress: '0xabcdef1234567890...',
        chainId: 137
      }
    ];
  } catch (error) {
    console.error('Error fetching NFTs:', error);
    return [];
  }
}
