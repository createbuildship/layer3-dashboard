'use client';

import { Layer3User } from '@/types';
import { motion } from 'framer-motion';
import { TrophyIcon, UserIcon } from '@heroicons/react/24/outline';

interface UserCardProps {
  user: Layer3User;
  onClick: () => void;
}

export default function UserCard({ user, onClick }: UserCardProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-amber-600 to-amber-800';
    return 'from-blue-500 to-blue-700';
  };

  const getRankIcon = (rank: number) => {
    if (rank <= 3) return <TrophyIcon className="w-6 h-6 text-white" />;
    return <UserIcon className="w-6 h-6 text-white" />;
  };

  const getBehaviorLabelColor = (label: string) => {
    if (label.includes('Maxi') || label.includes('High Volume')) {
      return 'bg-gradient-to-r from-purple-600 to-pink-600';
    } else if (label.includes('Receiver') || label.includes('Saver')) {
      return 'bg-gradient-to-r from-green-600 to-emerald-600';
    } else if (label.includes('Spender') || label.includes('Trader')) {
      return 'bg-gradient-to-r from-orange-600 to-red-600';
    } else if (label.includes('User') || label.includes('Chain')) {
      return 'bg-gradient-to-r from-blue-600 to-cyan-600';
    } else if (label.includes('Conservative') || label.includes('New')) {
      return 'bg-gradient-to-r from-gray-600 to-slate-600';
    } else {
      return 'bg-gradient-to-r from-indigo-600 to-purple-600';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl"
      onClick={onClick}
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${getRankColor(user.rank || 0)} flex items-center justify-center shadow-lg`}>
            {getRankIcon(user.rank || 0)}
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">#{user.rank}</div>
            <div className="text-sm text-gray-400">Rank</div>
          </div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white mb-2">{user.username}</h3>
          <p className="text-sm text-gray-400 font-mono">{user.address.slice(0, 6)}...{user.address.slice(-4)}</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-4 text-white shadow-lg mb-4">
          <div className="text-3xl font-bold">{user.xp.toLocaleString()}</div>
          <div className="text-sm opacity-90">XP Points</div>
        </div>

        {/* Behavior Labels */}
        {user.behaviorLabels && user.behaviorLabels.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs text-gray-400 font-medium">Behavior:</div>
            <div className="flex flex-wrap gap-2">
              {user.behaviorLabels.slice(0, 3).map((label, index) => (
                <span
                  key={index}
                  className={`px-2 py-1 text-xs font-medium rounded-lg text-white ${getBehaviorLabelColor(label)}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

