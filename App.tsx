
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ThemeColor, AppState, PlaybackState, Song, RepeatMode } from './types';
import { SAMPLE_SONGS, THEME_CONFIGS } from './constants';
import ShutterButton from './components/ShutterButton';
import EdgeSidebar from './components/EdgeSidebar';
import SettingsPanel from './components/SettingsPanel';
import PlaylistPanel from './components/PlaylistPanel';
import AudioVisualizer from './components/AudioVisualizer';
import { getSmartMoodDescription } from './services/geminiService';

const App: React.FC = () => {
  // App Config State
  const [appState, setAppState] = useState<AppState>({
    themeColor: ThemeColor.Blue,
    isDarkMode: true,
    shutterSize: 80, 
    isSidebarOpen: false,
    isPlaylistOpen: false,
    isSettingsOpen: false,
    isAccessibilityEnabled: false,
    isFileAccessAllowed: false,
    isOverrideAllowed: false,
    shutterPosition: { x: window.innerWidth - 100, y: window.innerHeight - 150 },
  });

  // Dynamic Songs State
  const [songs, setSongs] = useState<Song[]>(SAMPLE_SONGS);
  
  // Track if we should auto-open the "Add Song" form
  const [forceAddForm, setForceAddForm] = useState(false);

  // AI Mood State
  const [moodDescription, setMoodDescription] = useState<string>('');
  const [isAnalyzingMood, setIsAnalyzingMood] = useState<boolean>(false);

  // Playback State
  const [playback, setPlayback] = useState<PlaybackState>({
    isPlaying: false,
    currentSong: SAMPLE_SONGS[0],
    progress: 0,
    volume: 80,
    isShuffle: false,
    repeatMode: 'off',
  });

  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Synchronize Audio Element with State
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = playback.volume / 100;

    if (playback.isPlaying) {
      // Force load for Blob URLs/Local files which can be finicky on mobile
      if (audio.src !== playback.currentSong.url) {
        audio.src = playback.currentSong.url;
        audio.load();
      }
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Playback blocked or failed:", error);
          setPlayback(prev => ({ ...prev, isPlaying: false }));
          if (error.name === 'NotAllowedError') {
             setPlaybackError("Tap to unlock audio");
          }
        });
      }
    } else {
      audio.pause();
    }
  }, [playback.isPlaying, playback.volume, playback.currentSong.url]);

  const togglePlay = useCallback(() => {
    setPlaybackError(null);
    setPlayback(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const changeSong = useCallback((direction: 'next' | 'prev', isAutoFinish: boolean = false) => {
    setPlaybackError(null);
    const currentIndex = songs.findIndex(s => s.id === playback.currentSong.id);
    let nextIndex: number;

    if (playback.isShuffle && direction === 'next') {
      if (songs.length <= 1) {
        nextIndex = 0;
      } else {
        do {
          nextIndex = Math.floor(Math.random() * songs.length);
        } while (nextIndex === currentIndex);
      }
    } else {
      nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
      
      if (nextIndex >= songs.length) {
        if (playback.repeatMode === 'all' || !isAutoFinish) {
          nextIndex = 0;
        } else {
          setPlayback(prev => ({ ...prev, isPlaying: false, progress: 100 }));
          return;
        }
      }
      
      if (nextIndex < 0) {
        nextIndex = songs.length - 1;
      }
    }
    
    const nextSong = songs[nextIndex];
    setPlayback(prev => ({
      ...prev,
      currentSong: nextSong,
      isPlaying: true,
      progress: 0
    }));
  }, [playback.currentSong, playback.isShuffle, playback.repeatMode, songs]);

  const handleSeek = (newProgress: number) => {
    if (audioRef.current) {
      const seekTime = (newProgress / 100) * (audioRef.current.duration || 0);
      audioRef.current.currentTime = seekTime;
      setPlayback(prev => ({ ...prev, progress: newProgress }));
    }
  };

  const handleVolume = (newVolume: number) => {
    setPlayback(prev => ({ ...prev, volume: newVolume }));
  };

  const toggleShuffle = () => setPlayback(prev => ({ ...prev, isShuffle: !prev.isShuffle }));
  
  const toggleRepeat = () => {
    setPlayback(prev => {
      const nextMode: RepeatMode = 
        prev.repeatMode === 'off' ? 'all' : 
        prev.repeatMode === 'all' ? 'one' : 'off';
      return { ...prev, repeatMode: nextMode };
    });
  };

  const toggleSidebar = () => setAppState(prev => ({ ...prev, isSidebarOpen: !prev.isSidebarOpen, isPlaylistOpen: false }));
  
  const openPlaylistToAdd = () => {
    setAppState(prev => ({ ...prev, isPlaylistOpen: true, isSidebarOpen: false }));
    setForceAddForm(true);
  };

  const togglePlaylist = () => {
    setAppState(prev => ({ ...prev, isPlaylistOpen: !prev.isPlaylistOpen }));
    setForceAddForm(false);
  };

  const openSettings = () => setAppState(prev => ({ ...prev, isSettingsOpen: true }));
  const closeAll = () => setAppState(prev => ({ ...prev, isSidebarOpen: false, isPlaylistOpen: false, isSettingsOpen: false }));
  const toggleAccessibility = () => setAppState(prev => ({ ...prev, isAccessibilityEnabled: !prev.isAccessibilityEnabled }));

  const addSong = (newSong: Omit<Song, 'id' | 'duration'>) => {
    const songWithId: Song = {
      ...newSong,
      id: Math.random().toString(36).substr(2, 9),
      duration: 0, // Will update on load
    };
    setSongs(prev => [songWithId, ...prev]);
    // Immediately play the added song
    setPlayback(prev => ({ ...prev, currentSong: songWithId, isPlaying: true }));
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          changeSong('next');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          changeSong('prev');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, changeSong]);

  // AI Mood Analysis
  useEffect(() => {
    let isMounted = true;
    const fetchMood = async () => {
      setMoodDescription('');
      setIsAnalyzingMood(true);
      try {
        const mood = await getSmartMoodDescription(playback.currentSong.title, playback.currentSong.artist);
        if (isMounted) {
          setMoodDescription(mood);
        }
      } catch (err) {
        console.error("Mood analysis failed", err);
      } finally {
        if (isMounted) {
          setIsAnalyzingMood(false);
        }
      }
    };

    fetchMood();
    return () => { isMounted = false; };
  }, [playback.currentSong.id]);

  // Audio Event Listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setPlayback(prev => ({ ...prev, progress: (audio.currentTime / audio.duration) * 100 || 0 }));
    };

    const onEnded = () => {
      if (playback.repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        changeSong('next', true);
      }
    };

    const onError = () => {
      setPlaybackError("Audio failed to load. Try another file.");
      setPlayback(prev => ({ ...prev, isPlaying: false }));
    };

    const onLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setSongs(prev => prev.map(s => s.id === playback.currentSong.id ? { ...s, duration: audio.duration } : s));
        setPlayback(prev => ({
          ...prev,
          currentSong: { ...prev.currentSong, duration: audio.duration }
        }));
      }
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
    };
  }, [changeSong, playback.repeatMode, playback.currentSong.id]);

  return (
    <div className={`fixed inset-0 overflow-hidden transition-colors duration-500 ${appState.isDarkMode ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900'}`} onClick={() => { if (playbackError) setPlaybackError(null); }}>
      
      {/* Invisible Audio Engine */}
      <audio 
        ref={audioRef} 
        preload="auto"
        className="hidden"
      />

      {/* Main Viewport */}
      <main className={`relative z-10 w-full h-full flex flex-col items-center justify-center transition-all duration-700 ${appState.isSidebarOpen ? 'pr-[80px] scale-95' : 'scale-100'}`}>
        
        {/* Error Notification */}
        {playbackError && (
          <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 animate-bounce pointer-events-none">
            <div className={`px-4 py-2 rounded-full bg-rose-500 text-white text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {playbackError}
            </div>
          </div>
        )}

        {/* Centered Artwork & Visualizer */}
        <div className="flex flex-col items-center max-w-lg w-full px-8 animate-in fade-in zoom-in duration-1000">
          <div className="relative mb-12 group">
            <div 
              className={`absolute -inset-4 rounded-[40px] opacity-20 blur-2xl transition-all duration-1000 ${THEME_CONFIGS[appState.themeColor].bg} ${playback.isPlaying ? 'scale-110 animate-pulse' : 'scale-100'}`}
              style={{ filter: playback.isPlaying ? 'blur(40px)' : 'blur(20px)' }}
            ></div>
            <img 
              src={playback.currentSong.cover} 
              alt={playback.currentSong.title} 
              className={`w-64 h-64 rounded-[32px] shadow-2xl relative z-10 object-cover transition-all duration-700 ${playback.isPlaying ? 'scale-100 rotate-0' : 'scale-90 -rotate-3 grayscale opacity-60'}`}
            />
          </div>

          <div className="text-center mb-10 z-10 w-full">
            <h1 className="text-4xl font-black italic tracking-tighter mb-2 uppercase truncate">{playback.currentSong.title}</h1>
            <p className="text-sm font-bold opacity-40 uppercase tracking-[0.4em] mb-4 truncate">{playback.currentSong.artist}</p>
            
            {/* AI Mood Text Display */}
            <div className="h-12 flex items-center justify-center">
              {isAnalyzingMood ? (
                <div className="flex gap-1">
                  <div className={`w-1 h-1 rounded-full animate-bounce ${THEME_CONFIGS[appState.themeColor].bg}`}></div>
                  <div className={`w-1 h-1 rounded-full animate-bounce delay-150 ${THEME_CONFIGS[appState.themeColor].bg}`}></div>
                  <div className={`w-1 h-1 rounded-full animate-bounce delay-300 ${THEME_CONFIGS[appState.themeColor].bg}`}></div>
                </div>
              ) : moodDescription && (
                <p className="text-[11px] italic opacity-60 font-medium max-w-xs mx-auto animate-in fade-in slide-in-from-bottom-2 duration-1000 leading-relaxed">
                  "{moodDescription}"
                </p>
              )}
            </div>
          </div>

          <AudioVisualizer isPlaying={playback.isPlaying} themeColor={appState.themeColor} />
        </div>
      </main>

      {(appState.isSidebarOpen || appState.isPlaylistOpen || appState.isSettingsOpen) && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-all duration-500" onClick={closeAll}></div>
      )}

      <EdgeSidebar 
        isOpen={appState.isSidebarOpen} 
        playback={playback}
        themeColor={appState.themeColor}
        isDarkMode={appState.isDarkMode}
        isAccessibility={appState.isAccessibilityEnabled}
        onTogglePlay={togglePlay}
        onNext={() => changeSong('next')}
        onPrev={() => changeSong('prev')}
        onToggleShuffle={toggleShuffle}
        onToggleRepeat={toggleRepeat}
        onSeek={handleSeek}
        onVolume={handleVolume}
        onTogglePlaylist={togglePlaylist}
        onQuickAdd={openPlaylistToAdd}
      />

      <PlaylistPanel 
        isOpen={appState.isPlaylistOpen} 
        songs={songs}
        currentSongId={playback.currentSong.id}
        themeColor={appState.themeColor}
        onSelect={(song) => {
          setPlayback(prev => ({ ...prev, currentSong: song, isPlaying: true }));
          setAppState(prev => ({ ...prev, isPlaylistOpen: false }));
        }}
        onAddSong={addSong}
        initialAddingState={forceAddForm}
      />

      <SettingsPanel 
        isOpen={appState.isSettingsOpen}
        onClose={() => setAppState(prev => ({ ...prev, isSettingsOpen: false }))}
        state={appState}
        onUpdateState={(updates) => setAppState(prev => ({ ...prev, ...updates }))}
      />

      <ShutterButton 
        size={appState.shutterSize} 
        themeColor={appState.themeColor}
        position={appState.shutterPosition}
        onPositionChange={(pos) => setAppState(prev => ({ ...prev, shutterPosition: pos }))}
        onClick={toggleSidebar}
        onLongPress={openSettings}
        onAccessibilityToggle={toggleAccessibility}
        isAccessibilityActive={appState.isAccessibilityEnabled}
        isPlaying={playback.isPlaying}
        isSidebarOpen={appState.isSidebarOpen}
      />
    </div>
  );
};

export default App;
