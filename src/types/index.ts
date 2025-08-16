export interface Layer3User {
  address: string;
  username: string;
  xp: number;
  rank?: number;
  behaviorLabels?: string[];
}

export interface UserDetails extends Layer3User {
  balance?: {
    ethereum?: string;
    polygon?: string;
    bsc?: string;
    arbitrum?: string;
    optimism?: string;
    base?: string;
    avalanche?: string;
  };
  transactionCounts?: {
    ethereum?: { count: number; displayName: string; maxiTitle: string };
    polygon?: { count: number; displayName: string; maxiTitle: string };
    bsc?: { count: number; displayName: string; maxiTitle: string };
    arbitrum?: { count: number; displayName: string; maxiTitle: string };
    optimism?: { count: number; displayName: string; maxiTitle: string };
    base?: { count: number; displayName: string; maxiTitle: string };
    avalanche?: { count: number; displayName: string; maxiTitle: string };
    chainMaxi?: { title: string; maxTransactions: number };
  };
  transactions?: Transaction[];
  nfts?: NFT[];
  behaviorLabels?: string[];
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  chainId: number;
  status: 'success' | 'failed' | 'pending';
  chainName?: string;
  gasUsed?: string;
  gasPrice?: string;
  blockNumber?: string;
  confirmations?: string;
}

export interface NFT {
  tokenId: string;
  name: string;
  description: string;
  image: string;
  contractAddress: string;
  chainId: number;
}

export interface ChainInfo {
  id: number;
  name: string;
  symbol: string;
  explorer: string;
  rpcUrl: string;
}

