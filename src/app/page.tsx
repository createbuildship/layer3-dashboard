'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { TrophyIcon, FireIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { fetchTopUsers } from '@/lib/api';
import { Layer3User } from '@/types';
import UserCard from '@/components/UserCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import DashboardSearch from '@/components/DashboardSearch';

export default function LeaderboardPage() {
  const [users, setUsers] = useState<Layer3User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<Layer3User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const topUsers = await fetchTopUsers();
        setUsers(topUsers);
        setFilteredUsers(topUsers);
      } catch {
        setError('Failed to load users. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleUserClick = (user: Layer3User) => {
    router.push(`/user/${user.address}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Loading Layer3 Leaderboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <FireIcon className="w-16 h-16 mx-auto" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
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
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrophyIcon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">Layer3 Leaderboard</h1>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm text-white">
                <SparklesIcon className="w-4 h-4" />
                <span>Powered by Web3</span>
              </div>
              <a
                href="/test-api"
                className="text-sm text-blue-300 hover:text-blue-200 transition-colors font-medium"
              >
                Debug API
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6 drop-shadow-lg">
            Top Layer3 Users
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed font-medium">
            Discover the most active users on Layer3. Click on any user to explore their on-chain activity, 
            balances across multiple chains, and NFT collections.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <DashboardSearch 
            users={users} 
            onFilteredUsers={setFilteredUsers}
          />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-8 text-center hover:border-[#3a3a3a] transition-all duration-300">
            <div className="text-4xl font-bold text-blue-400 mb-3">{users.length}</div>
            <div className="text-white text-lg font-medium">Total Users</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-8 text-center hover:border-[#3a3a3a] transition-all duration-300">
            <div className="text-4xl font-bold text-purple-400 mb-3">
              {users.length > 0 ? users[0].username : 'N/A'}
            </div>
            <div className="text-white text-lg font-medium">Top User</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-8 text-center hover:border-[#3a3a3a] transition-all duration-300">
            <div className="text-4xl font-bold text-green-400 mb-3">
              {users.length > 0 ? users[0].xp.toLocaleString() : 'N/A'}
            </div>
            <div className="text-white text-lg font-medium">Highest XP</div>
          </div>
        </motion.div>

        {/* Leaderboard Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredUsers.map((user) => (
            <UserCard
              key={user.address}
              user={user}
              onClick={() => handleUserClick(user)}
            />
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredUsers.length === 0 && users.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 mb-4">
              <TrophyIcon className="w-24 h-24 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No Users Match Filters</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria.</p>
          </motion.div>
                )}
      </div>
    </div>
  );
}
