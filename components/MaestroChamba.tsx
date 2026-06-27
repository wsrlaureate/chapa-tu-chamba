'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface MaestroChambaProps {
  message: string;
  position?: 'bottom-right' | 'bottom-left' | 'inline';
  size?: 'sm' | 'md' | 'lg';
  showClose?: boolean;
  onClose?: () => void;
  animate?: boolean;
}

export function MaestroAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'text-3xl w-12 h-12', md: 'text-5xl w-20 h-20', lg: 'text-7xl w-28 h-28' };
  return (
    <div className={`${sizes[size]} rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg border-4 border-white relative overflow-hidden`}>
      {/* Maestro Chamba character */}
      <div className="relative flex flex-col items-center justify-center w-full h-full">
        {/* Face */}
        <div className="text-center leading-none select-none">
          <span className={size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-4xl' : 'text-6xl'}>🧙‍♂️</span>
        </div>
      </div>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-600/20 to-transparent rounded-full" />
    </div>
  );
}

export default function MaestroChamba({ message, position = 'bottom-right', size = 'md', showClose = true, onClose, animate = true }: MaestroChambaProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  if (position === 'inline') {
    return (
      <div className={`flex items-start gap-3 bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 ${animate ? 'animate-slide-up' : ''}`}>
        <div className={`flex-shrink-0 ${animate ? 'animate-float' : ''}`}>
          <MaestroAvatar size="sm" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-amber-700 text-sm">Maestro Chamba</span>
            <span className="text-xs bg-amber-200 text-amber-700 px-2 py-0.5 rounded-full">Mentor</span>
          </div>
          <p className="text-amber-800 text-sm leading-relaxed">{message}</p>
        </div>
        {showClose && (
          <button onClick={handleClose} className="text-amber-400 hover:text-amber-600 transition-colors flex-shrink-0">
            <X size={16} />
          </button>
        )}
      </div>
    );
  }

  const positionClasses = {
    'bottom-right': 'fixed bottom-6 right-6 z-50',
    'bottom-left': 'fixed bottom-6 left-6 z-50',
  };

  return (
    <div className={`${positionClasses[position]} max-w-xs`}>
      <div className={`flex items-end gap-3 ${animate ? 'animate-slide-up' : ''}`}>
        <div className={`flex-shrink-0 ${animate ? 'animate-float' : ''}`}>
          <MaestroAvatar size={size} />
        </div>
        <div className="relative bg-amber-50 border-2 border-amber-200 rounded-2xl rounded-bl-none p-4 shadow-xl max-w-[220px]">
          {showClose && (
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 text-amber-400 hover:text-amber-600 transition-colors"
            >
              <X size={14} />
            </button>
          )}
          <p className="text-amber-800 text-sm leading-relaxed pr-4">{message}</p>
          {/* Bubble tail */}
          <div className="absolute -bottom-3 left-0 w-0 h-0 border-l-[12px] border-l-amber-200 border-t-[12px] border-t-transparent" />
          <div className="absolute -bottom-2 left-[2px] w-0 h-0 border-l-[10px] border-l-amber-50 border-t-[10px] border-t-transparent" />
        </div>
      </div>
    </div>
  );
}

export function MaestroInlineCard({ message, title }: { message: string; title?: string }) {
  return (
    <div className="flex items-start gap-4 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-5 shadow-sm">
      <div className="animate-float flex-shrink-0">
        <MaestroAvatar size="sm" />
      </div>
      <div>
        {title && <p className="font-bold text-amber-700 mb-1 text-sm">{title}</p>}
        <p className="text-amber-800 text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
