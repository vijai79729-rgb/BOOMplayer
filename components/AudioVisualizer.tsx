
import React, { useMemo } from 'react';
import { ThemeColor } from '../types';
import { THEME_CONFIGS } from '../constants';

interface AudioVisualizerProps {
  isPlaying: boolean;
  themeColor: ThemeColor;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying, themeColor }) => {
  const theme = THEME_CONFIGS[themeColor];
  
  // Generate a set of bars with randomized animation properties
  const bars = useMemo(() => {
    return Array.from({ length: 48 }).map((_, i) => ({
      id: i,
      // Create a bell-curve like distribution for bar heights
      baseHeight: 20 + Math.sin((i / 48) * Math.PI) * 60,
      delay: Math.random() * 2,
      duration: 0.5 + Math.random() * 0.7,
    }));
  }, []);

  return (
    <div className="flex items-end justify-center gap-[3px] h-64 w-full max-w-2xl px-4 pointer-events-none">
      {bars.map((bar) => (
        <div
          key={bar.id}
          className={`w-1.5 rounded-full transition-all duration-500 opacity-80 ${theme.bg} ${theme.shadow} blur-[1px]`}
          style={{
            height: isPlaying ? `${bar.baseHeight}%` : '4px',
            animation: isPlaying 
              ? `visualizer-pulse ${bar.duration}s ease-in-out ${bar.delay}s infinite alternate` 
              : 'none',
            opacity: isPlaying ? 0.8 : 0.2,
          }}
        />
      ))}
      <style>{`
        @keyframes visualizer-pulse {
          0% { transform: scaleY(0.4); opacity: 0.5; }
          100% { transform: scaleY(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AudioVisualizer;
