
import React from 'react';
import { PlaybackState, ThemeColor } from '../types';
import { THEME_CONFIGS } from '../constants';

interface EdgeSidebarProps {
  isOpen: boolean;
  playback: PlaybackState;
  themeColor: ThemeColor;
  isDarkMode: boolean;
  isAccessibility: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onSeek: (val: number) => void;
  onVolume: (val: number) => void;
  onTogglePlaylist: () => void;
  onQuickAdd: () => void;
}

const EdgeSidebar: React.FC<EdgeSidebarProps> = ({ 
  isOpen, playback, themeColor, isDarkMode, isAccessibility,
  onTogglePlay, onNext, onPrev, onToggleShuffle, onToggleRepeat, onSeek, onVolume, onTogglePlaylist, onQuickAdd 
}) => {
  const theme = THEME_CONFIGS[themeColor];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = (playback.progress / 100) * playback.currentSong.duration;

  const tintClass = themeColor === ThemeColor.Blue ? 'bg-blue-500/5' :
                    themeColor === ThemeColor.Purple ? 'bg-purple-500/5' :
                    themeColor === ThemeColor.Rose ? 'bg-rose-500/5' :
                    themeColor === ThemeColor.Emerald ? 'bg-emerald-500/5' : 'bg-amber-500/5';

  return (
    <div 
      className={`
        fixed top-0 right-0 h-full w-[80px] z-[60] 
        transform transition-all duration-[600ms] 
        ease-[cubic-bezier(0.34,1.56,0.64,1)] 
        flex shadow-2xl overflow-hidden
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} 
        ${isDarkMode ? 'bg-zinc-950' : 'bg-white'} 
        border-l-0
      `}
      role="complementary"
      aria-label="Music Controls Sidebar"
    >
      <div className={`absolute inset-0 ${tintClass} pointer-events-none transition-colors duration-500`}></div>

      <div className="relative flex flex-col w-full h-full items-center py-6 z-10">
        
        {/* TOP: Playlist Toggle */}
        <div className={`flex flex-col gap-2 mb-6 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} transition-all duration-500 delay-[100ms]`}>
          <button 
            onClick={onTogglePlaylist}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 bg-zinc-800 text-white shadow-lg`}
            aria-label="Open Library"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </button>
          
          <button 
            onClick={onQuickAdd}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${theme.bg} text-white shadow-lg shadow-black/40`}
            aria-label="Add Track"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* CENTER: Playback Controls */}
        <div className={`
          flex flex-col items-center gap-4 my-4 transition-all duration-500
          ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          delay-[200ms]
        `}>
          <button 
            onClick={onToggleShuffle} 
            className={`p-2 transition-all hover:scale-110 ${playback.isShuffle ? theme.text : 'opacity-40'}`}
            aria-label="Toggle Shuffle"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 3 21 3 21 8"></polyline>
              <line x1="4" y1="20" x2="21" y2="3"></line>
              <polyline points="21 16 21 21 16 21"></polyline>
              <line x1="15" y1="15" x2="21" y2="21"></line>
              <line x1="4" y1="4" x2="9" y2="9"></line>
            </svg>
          </button>

          <button 
            onClick={onPrev} 
            className={`p-2 transition-all hover:scale-125 ${theme.text} opacity-60 hover:opacity-100`} 
            aria-label="Previous Track"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63A1 1 0 0017 14V6a1 1 0 00-1.555-.832L10 8.798V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z" />
            </svg>
          </button>

          <button 
            onClick={onTogglePlay} 
            className={`
              w-14 h-14 rounded-full flex items-center justify-center 
              transition-all duration-300 hover:scale-110 active:scale-90
              ${isAccessibility ? 'scale-125' : ''} 
              ${theme.bg} shadow-lg text-white
            `}
            aria-label={playback.isPlaying ? "Pause" : "Play"}
          >
            {playback.isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 translate-x-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          <button 
            onClick={onNext} 
            className={`p-2 transition-all hover:scale-125 ${theme.text} opacity-60 hover:opacity-100`} 
            aria-label="Next Track"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798L4.555 5.168z" />
            </svg>
          </button>

          <button 
            onClick={onToggleRepeat} 
            className={`p-2 transition-all hover:scale-110 relative ${playback.repeatMode !== 'off' ? theme.text : 'opacity-40'}`}
            aria-label={`Toggle Repeat`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 1 21 5 17 9"></polyline>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
              <polyline points="7 23 3 19 7 15"></polyline>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
            </svg>
            {playback.repeatMode === 'one' && (
              <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-black pointer-events-none mt-0.5`}>1</span>
            )}
          </button>
        </div>

        {/* VERTICAL SONG INFO */}
        <div className={`
          flex flex-col items-center flex-1 justify-center w-full px-1 overflow-hidden transition-all duration-700
          ${isOpen ? 'opacity-100' : 'opacity-0'}
          delay-[150ms]
        `}>
          <div className="flex flex-col items-center gap-10 whitespace-nowrap">
            <h3 
              className={`text-sm font-black tracking-widest uppercase origin-center rotate-180 transition-all duration-500 ${theme.text} max-h-[200px] overflow-hidden`}
              style={{ writingMode: 'vertical-rl' }}
            >
              {playback.currentSong.title}
            </h3>
            <p 
              className="text-[10px] font-medium opacity-40 uppercase tracking-[0.3em] origin-center rotate-180"
              style={{ writingMode: 'vertical-rl' }}
            >
              {playback.currentSong.artist}
            </p>
          </div>
        </div>

        {/* VERTICAL PROGRESS */}
        <div className={`
          flex flex-col items-center py-4 w-full group transition-all duration-500 h-40
          ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          delay-[300ms]
        `}>
          <span className={`text-[10px] font-mono mb-2 ${theme.text} font-bold`}>{formatTime(currentTime)}</span>
          <div className="relative flex-1 flex flex-col items-center">
             <input 
              type="range"
              min="0"
              max="100"
              value={playback.progress}
              onChange={(e) => onSeek(Number(e.target.value))}
              className={`vertical-slider h-full cursor-pointer transition-all duration-300 ${theme.text}`}
              style={{ 
                appearance: 'slider-vertical' as any, 
                width: isAccessibility ? '16px' : '4px' 
              } as any}
              aria-label="Seek track"
             />
          </div>
          <span className={`text-[10px] font-mono mt-2 opacity-60 ${theme.text}`}>{formatTime(playback.currentSong.duration)}</span>
        </div>

        {/* BOTTOM: Vertical Volume */}
        <div className={`
          flex flex-col items-center mt-6 gap-2 w-full px-2 transition-all duration-500
          ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
          delay-[400ms]
        `}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${theme.text}`} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217z" clipRule="evenodd" />
          </svg>
          <div className={`h-24 w-1 rounded-full relative overflow-hidden ${isDarkMode ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
            <input 
              type="range"
              min="0"
              max="100"
              value={playback.volume}
              onChange={(e) => onVolume(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              style={{ appearance: 'slider-vertical' as any } as any}
              aria-label="Volume Control"
            />
            <div 
              className={`absolute bottom-0 left-0 w-full transition-all duration-300 rounded-full ${theme.bg}`}
              style={{ height: `${playback.volume}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EdgeSidebar;
