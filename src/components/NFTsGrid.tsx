'use client';

import { NFT } from '@/types';
import { motion } from 'framer-motion';
import { 
  FireIcon, 
  SparklesIcon, 
  BoltIcon, 
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

interface NFTsGridProps {
  nfts: NFT[];
}

const chainConfigs = {
  1: { name: 'Ethereum', icon: FireIcon, color: 'from-blue-500 to-blue-600' },
  137: { name: 'Polygon', icon: SparklesIcon, color: 'from-purple-500 to-purple-600' },
  56: { name: 'BSC', icon: SparklesIcon, color: 'from-yellow-500 to-yellow-600' },
  42161: { name: 'Arbitrum', icon: BoltIcon, color: 'from-blue-600 to-blue-700' },
  10: { name: 'Optimism', icon: CurrencyDollarIcon, color: 'from-red-500 to-red-600' },
  8453: { name: 'Base', icon: CurrencyDollarIcon, color: 'from-blue-500 to-blue-700' },
  43114: { name: 'Avalanche', icon: FireIcon, color: 'from-red-600 to-red-700' }
};

export default function NFTsGrid({ nfts }: NFTsGridProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">NFT Collection</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {nfts.map((nft, index) => {
          const chainConfig = chainConfigs[nft.chainId as keyof typeof chainConfigs];
          const Icon = chainConfig?.icon || CurrencyDollarIcon;
          
          return (
            <motion.div
              key={`${nft.contractAddress}-${nft.tokenId}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-200">
                <div className="relative">
                  <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-gray-600 text-sm font-medium">NFT Image</p>
                      <p className="text-gray-500 text-xs">{nft.name}</p>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <div className={`bg-gradient-to-r ${chainConfig?.color || 'from-gray-500 to-gray-600'} text-white px-2 py-1 rounded-full text-xs font-medium flex items-center`}>
                      <Icon className="w-3 h-3 mr-1" />
                      {chainConfig?.name || 'Unknown'}
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {nft.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {nft.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="font-mono">
                      #{nft.tokenId}
                    </span>
                    <span className="font-mono">
                      {nft.contractAddress.slice(0, 6)}...{nft.contractAddress.slice(-4)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {nfts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <CurrencyDollarIcon className="w-16 h-16 mx-auto" />
          </div>
          <p className="text-gray-500">No NFTs found for this user</p>
        </div>
      )}
    </div>
  );
}

