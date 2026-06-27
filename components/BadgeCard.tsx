'use client';

import { Badge } from '@/lib/types';
import { Lock } from 'lucide-react';

interface BadgeCardProps {
  badge: Badge;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
}

export default function BadgeCard({ badge, size = 'md', showName = true }: BadgeCardProps) {
  const sizes = {
    sm: { container: 'w-12 h-12', icon: 'text-2xl', name: 'text-xs' },
    md: { container: 'w-16 h-16', icon: 'text-3xl', name: 'text-xs' },
    lg: { container: 'w-20 h-20', icon: 'text-4xl', name: 'text-sm' },
  };

  const s = sizes[size];

  return (
    <div className="flex flex-col items-center gap-1 group">
      <div
        className={`${s.container} rounded-2xl flex items-center justify-center relative transition-all duration-300 ${
          badge.unlocked
            ? `${badge.color} shadow-lg badge-glow group-hover:scale-110`
            : 'bg-gray-200 level-locked'
        }`}
        title={badge.description}
      >
        {badge.unlocked ? (
          <span className={s.icon}>{badge.icon}</span>
        ) : (
          <Lock size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} className="text-gray-400" />
        )}
        {badge.unlocked && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
      </div>
      {showName && (
        <span className={`${s.name} font-medium text-center leading-tight max-w-[80px] ${badge.unlocked ? 'text-gray-700' : 'text-gray-400'}`}>
          {badge.name}
        </span>
      )}
    </div>
  );
}

export function BadgeGrid({ badges, maxShow = 12 }: { badges: Badge[]; maxShow?: number }) {
  const shown = badges.slice(0, maxShow);
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {shown.map(badge => (
        <BadgeCard key={badge.id} badge={badge} size="md" showName={true} />
      ))}
    </div>
  );
}
