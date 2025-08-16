'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeftIcon, 
  TrophyIcon, 
  UserIcon, 
  FireIcon 
} from '@heroicons/react/24/outline';
import { fetchUserDetails } from '@/lib/api';
import { UserDetails } from '@/types';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import BalanceCard from '@/components/BalanceCard';
import TransactionsList from '@/components/TransactionsList';
import NFTsGrid from '@/components/NFTsGrid';
import RefreshButton from '@/components/RefreshButton';
import SuspiciousTransactions from '@/components/SuspiciousTransactions';

export default function UserDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const address = params.address as string;
  
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUserDetails = async () => {
      try {
        setLoading(true);
        const userDetails = await fetchUserDetails(address);
        if (userDetails) {
          setUser(userDetails);
        } else {
          setError('User not found');
        }
      } catch {
        setError('Failed to load user details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (address) {
      loadUserDetails();
    }
  }, [address]);

  const handleBackClick = () => {
    router.push('/');
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const userDetails = await fetchUserDetails(address, true); // Force refresh
      if (userDetails) {
        setUser(userDetails);
      }
    } catch (error) {
      console.error('Error refreshing user details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-white text-lg">Loading user details...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <FireIcon className="w-16 h-16 mx-auto" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Oops!</h2>
          <p className="text-gray-300 mb-4">{error || 'User not found'}</p>
          <button
            onClick={handleBackClick}
            className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition-colors font-medium"
          >
            Back to Leaderboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackClick}
                className="p-3 rounded-xl hover:bg-[#252525] transition-colors"
              >
                <ArrowLeftIcon className="w-6 h-6 text-white" />
              </button>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrophyIcon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">User Profile</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1a1a1a] rounded-2xl shadow-2xl p-10 border border-[#2a2a2a] mb-8"
        >
          <div className="flex items-center space-x-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <UserIcon className="w-12 h-12 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-3">
                <h2 className="text-4xl font-bold text-white">{user.username}</h2>
                <div className="flex items-center space-x-2">
                  {user.transactionCounts?.chainMaxi && (
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 rounded-xl text-white text-sm font-bold">
                      🏆 {user.transactionCounts.chainMaxi.title}
                    </div>
                  )}
                  {!user.transactionCounts?.chainMaxi && (
                    <div className="bg-gradient-to-r from-gray-600 to-gray-700 px-4 py-2 rounded-xl text-white text-sm font-bold">
                      🏆 Chain Explorer
                    </div>
                  )}
                  {user.behaviorLabels && user.behaviorLabels.length > 0 && (
                    user.behaviorLabels.map((label, index) => (
                      <div 
                        key={index}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 px-3 py-2 rounded-xl text-white text-xs font-bold"
                      >
                        {label}
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="mb-4">
                <p className="text-xl text-gray-300 font-mono">
                  {user.address.slice(0, 8)}...{user.address.slice(-6)}
                </p>
                <p className="text-sm text-gray-500 font-mono mt-1">
                  {user.address}
                </p>
              </div>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">{user.rank || 'N/A'}</div>
                  <div className="text-sm text-gray-400 font-medium">Rank</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">{user.xp.toLocaleString()}</div>
                  <div className="text-sm text-gray-400 font-medium">XP Points</div>
                </div>
              </div>
              
              {/* Refresh Button */}
              <div className="ml-auto">
                <RefreshButton 
                  address={user.address} 
                  onRefresh={handleRefresh}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            {/* Balances */}
            {user.balance && Object.keys(user.balance).length > 0 && (
              <BalanceCard 
                balances={user.balance} 
                transactionCounts={user.transactionCounts}
                chainMaxi={user.transactionCounts?.chainMaxi}
              />
            )}

            {/* Transactions */}
            <TransactionsList 
              transactions={user.transactions || []} 
              userAddress={user.address} 
            />
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* NFTs */}
            {user.nfts && user.nfts.length > 0 && (
              <NFTsGrid nfts={user.nfts} />
            )}

            {/* Additional Info */}
            <div className="bg-[#1a1a1a] rounded-2xl shadow-lg p-8 border border-[#2a2a2a]">
              <h3 className="text-2xl font-semibold text-white mb-8">Profile Information</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center py-4 border-b border-[#2a2a2a]">
                  <span className="text-gray-300 font-medium text-lg">Username</span>
                  <span className="text-white font-bold text-xl">{user.username}</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-[#2a2a2a]">
                  <span className="text-gray-300 font-medium text-lg">Address</span>
                  <div className="text-right">
                    <span className="font-mono text-white font-semibold text-base">
                      {user.address.slice(0, 8)}...{user.address.slice(-6)}
                    </span>
                    <div className="text-xs text-gray-500 mt-1">
                      {user.address}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-[#2a2a2a]">
                  <span className="text-gray-300 font-medium text-lg">Total XP</span>
                  <span className="text-purple-400 font-bold text-2xl">{user.xp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-4">
                  <span className="text-gray-300 font-medium text-lg">Leaderboard Rank</span>
                  <span className="text-blue-400 font-bold text-2xl">#{user.rank || 'N/A'}</span>
                </div>
              </div>
            </div>

            {/* Suspicious Transactions */}
            <SuspiciousTransactions />
          </motion.div>
        </div>

        {/* Empty States */}
        {(!user.balance || Object.keys(user.balance).length === 0) && 
         (!user.transactions || user.transactions.length === 0) && 
         (!user.nfts || user.nfts.length === 0) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 mb-4">
              <UserIcon className="w-24 h-24 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Additional Data</h3>
            <p className="text-gray-600">
              This user doesn&apos;t have any on-chain activity or NFTs to display yet.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
