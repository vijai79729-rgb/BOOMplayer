
import React, { useState, useRef } from 'react';
import { ThemeColor } from '../types';
import { THEME_CONFIGS } from '../constants';

interface ShutterButtonProps {
  size: number;
  themeColor: ThemeColor;
  position: { x: number; y: number };
  onPositionChange: (pos: { x: number; y: number }) => void;
  onClick: () => void;
  onLongPress: () => void;
  onAccessibilityToggle: () => void;
  isAccessibilityActive: boolean;
  isPlaying: boolean;
  isSidebarOpen: boolean;
}

const ShutterButton: React.FC<ShutterButtonProps> = ({ 
  size, themeColor, position, onPositionChange, onClick, onLongPress, isPlaying, isSidebarOpen
}) => {
  const theme = THEME_CONFIGS[themeColor];
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef({ isDragging: false, startX: 0, startY: 0, initialX: 0, initialY: 0 });
  const [isPressing, setIsPressing] = useState(false);

  const buttonBg = "bg-zinc-950"; 

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsPressing(true);
    dragRef.current = {
      isDragging: false,
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    };

    timerRef.current = setTimeout(() => {
      if (!dragRef.current.isDragging) {
        onLongPress();
        setIsPressing(false);
      }
    }, 800);

    (e.target as HTMLButtonElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPressing) return;

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;

    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      dragRef.current.isDragging = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      
      const newX = dragRef.current.initialX + dx;
      const newY = dragRef.current.initialY + dy;
      
      const boundedX = Math.max(10, Math.min(window.innerWidth - size - 10, newX));
      const boundedY = Math.max(10, Math.min(window.innerHeight - size - 10, newY));
      
      onPositionChange({ x: boundedX, y: boundedY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsPressing(false);
    if (timerRef.current) clearTimeout(timerRef.current);

    if (!dragRef.current.isDragging) {
      onClick();
    }
    
    (e.target as HTMLButtonElement).releasePointerCapture(e.pointerId);
  };

  const iconSize = Math.max(16, size * 0.45);
  const pulseScale = isSidebarOpen ? 1.5 : 1.0;

  return (
    <div 
      className="fixed z-[100] touch-none flex flex-col items-center"
      style={{ left: position.x, top: position.y }}
    >
      <div className="relative group" style={{ width: size, height: size }}>
        {/* Pulse Effect follows theme color */}
        <div 
          className={`absolute inset-0 rounded-full animate-ping opacity-30 pointer-events-none ${theme.bg} ${isPlaying ? 'duration-1000' : 'duration-2000'}`}
        ></div>
        <div 
          className={`absolute -inset-2 rounded-full opacity-10 blur-md pointer-events-none transition-all duration-700 ${theme.bg}`}
          style={{ transform: `scale(${pulseScale})`, opacity: isSidebarOpen ? 0.2 : 0.1 }}
        ></div>
        
        <button
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{ width: size, height: size }}
          className={`
            rounded-full flex items-center justify-center 
            transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            transform shadow-2xl border-0
            ${isPressing ? 'scale-90 brightness-110' : 'scale-100'} 
            ${isSidebarOpen ? 'rotate-[135deg]' : ''}
            ${buttonBg} ${theme.shadow} cursor-move
          `}
          aria-label="Floating Control Center"
        >
          {isPlaying ? (
             <div className="flex gap-1 items-end pointer-events-none" style={{ height: size * 0.4 }}>
               <div className={`w-1 ${theme.bg} animate-[bounce_0.6s_infinite_0ms]`} style={{ minWidth: '2px' }}></div>
               <div className={`w-1 ${theme.bg} animate-[bounce_0.6s_infinite_150ms]`} style={{ minWidth: '2px' }}></div>
               <div className={`w-1 ${theme.bg} animate-[bounce_0.6s_infinite_300ms]`} style={{ minWidth: '2px' }}></div>
               <div className={`w-1 ${theme.bg} animate-[bounce_0.6s_infinite_450ms]`} style={{ minWidth: '2px' }}></div>
             </div>
          ) : (
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              style={{ width: iconSize, height: iconSize }}
              className={`${theme.text} pointer-events-none transition-transform duration-500 ${isSidebarOpen ? 'scale-125' : 'scale-100'}`} 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default ShutterButton;
