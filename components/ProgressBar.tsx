'use client';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'yellow' | 'green' | 'blue' | 'orange' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const colorMap = {
  yellow: 'from-amber-400 to-yellow-500',
  green: 'from-emerald-400 to-green-500',
  blue: 'from-blue-500 to-indigo-600',
  orange: 'from-orange-400 to-red-500',
  purple: 'from-purple-500 to-violet-600',
};

const sizeMap = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-5',
};

export default function ProgressBar({ value, max = 100, color = 'yellow', size = 'md', showLabel = true, label, animated = true }: ProgressBarProps) {
  const percent = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs font-medium text-gray-600">{label}</span>}
          {showLabel && <span className="text-xs font-bold text-gray-700">{percent}%</span>}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeMap[size]}`}>
        <div
          className={`${sizeMap[size]} bg-gradient-to-r ${colorMap[color]} rounded-full ${animated ? 'progress-bar-animated' : ''} relative overflow-hidden`}
          style={{ width: `${percent}%` }}
        >
          {size === 'lg' && (
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}

export function CircularProgress({ value, size = 80, color = '#f59e0b', label }: { value: number; size?: number; color?: string; label?: string }) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-lg font-bold text-gray-800">{value}%</span>
        {label && <p className="text-xs text-gray-500">{label}</p>}
      </div>
    </div>
  );
}
