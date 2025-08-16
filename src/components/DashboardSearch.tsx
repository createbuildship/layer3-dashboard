'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Layer3User } from '@/types';

interface DashboardSearchProps {
  users: Layer3User[];
  onFilteredUsers: (users: Layer3User[]) => void;
}

const BEHAVIOR_TAGS = [
  'Swap Maxi',
  'Airdrop Receiver', 
  'Spender',
  'Saver',
  'Conservative',
  'Active Trader',
  'DeFi User',
  'High Volume',
  'ETH User',
  'Poly User',
  'BSC User',
  'Arbi User',
  'Opti User',
  'Base User',
  'Ava User',
  'Multi-Chain',
  'New User',
  'Chain Explorer'
];

export default function DashboardSearch({ users, onFilteredUsers }: DashboardSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter users based on search term and selected tags
  const filteredUsers = useMemo(() => {
    let filtered = users;

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(user => 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(user => 
        user.behaviorLabels?.some(label => selectedTags.includes(label))
      );
    }

    return filtered;
  }, [users, searchTerm, selectedTags]);

  // Update parent component with filtered users
  useMemo(() => {
    onFilteredUsers(filteredUsers);
  }, [filteredUsers, onFilteredUsers]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTags([]);
  };

  const getTagColor = (tag: string) => {
    if (tag.includes('Maxi') || tag.includes('High Volume')) {
      return 'bg-gradient-to-r from-purple-600 to-pink-600';
    } else if (tag.includes('Receiver') || tag.includes('Saver')) {
      return 'bg-gradient-to-r from-green-600 to-emerald-600';
    } else if (tag.includes('Spender') || tag.includes('Trader')) {
      return 'bg-gradient-to-r from-orange-600 to-red-600';
    } else if (tag.includes('User') || tag.includes('Chain')) {
      return 'bg-gradient-to-r from-blue-600 to-cyan-600';
    } else if (tag.includes('Conservative') || tag.includes('New')) {
      return 'bg-gradient-to-r from-gray-600 to-slate-600';
    } else {
      return 'bg-gradient-to-r from-indigo-600 to-purple-600';
    }
  };

  return (
    <div className="mb-8">
      {/* Search and Filter Header */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by username or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filter Toggle Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
            showFilters 
              ? 'bg-blue-600 text-white' 
              : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:bg-[#252525]'
          }`}
        >
          <FunnelIcon className="w-5 h-5" />
          <span>Filters</span>
          {selectedTags.length > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {selectedTags.length}
            </span>
          )}
        </button>

        {/* Clear Filters Button */}
        {(searchTerm || selectedTags.length > 0) && (
          <button
            onClick={clearFilters}
            className="px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 rounded-xl font-medium hover:bg-[#252525] transition-all duration-200 flex items-center space-x-2"
          >
            <XMarkIcon className="w-5 h-5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Active Filters Display */}
      {(searchTerm || selectedTags.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl"
        >
          <div className="text-sm text-gray-400 mb-2">Active Filters:</div>
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                Search: "{searchTerm}"
              </span>
            )}
            {selectedTags.map(tag => (
              <span
                key={tag}
                className={`px-3 py-1 text-white text-sm rounded-full cursor-pointer hover:opacity-80 transition-opacity ${getTagColor(tag)}`}
                onClick={() => toggleTag(tag)}
              >
                {tag} ×
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Filter Tags */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
              <h3 className="text-lg font-semibold text-white mb-4">Filter by Behavior</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {BEHAVIOR_TAGS.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? `${getTagColor(tag)} text-white shadow-lg`
                        : 'bg-[#252525] text-gray-300 hover:bg-[#2a2a2a] border border-[#2a2a2a]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      <div className="text-sm text-gray-400 text-center">
        Showing {filteredUsers.length} of {users.length} users
        {searchTerm && ` matching "${searchTerm}"`}
        {selectedTags.length > 0 && ` with selected tags`}
      </div>
    </div>
  );
}
