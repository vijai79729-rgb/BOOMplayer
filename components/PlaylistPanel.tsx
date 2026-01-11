
import React, { useState, useRef, useEffect } from 'react';
import { Song, ThemeColor } from '../types';
import { THEME_CONFIGS } from '../constants';

interface PlaylistPanelProps {
  isOpen: boolean;
  songs: Song[];
  currentSongId: string;
  themeColor: ThemeColor;
  onSelect: (song: Song) => void;
  onAddSong: (song: Omit<Song, 'id' | 'duration'>) => void;
  initialAddingState?: boolean;
}

const PlaylistPanel: React.FC<PlaylistPanelProps> = ({ 
  isOpen, songs, currentSongId, themeColor, onSelect, onAddSong, initialAddingState = false
}) => {
  const theme = THEME_CONFIGS[themeColor];
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(initialAddingState);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  
  useEffect(() => {
    if (initialAddingState) setIsAdding(true);
  }, [initialAddingState]);

  // New Song Form State
  const [newSong, setNewSong] = useState({
    title: '',
    artist: '',
    url: '',
    cover: 'https://picsum.photos/seed/new/400/400'
  });

  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
      
      setSelectedFileName(file.name);
      setNewSong(prev => ({
        ...prev,
        title: cleanTitle,
        artist: 'My Music',
        url: localUrl,
        cover: `https://picsum.photos/seed/${Math.random().toString(36).substring(7)}/400/400`
      }));
    }
  };

  const clearFileSelection = () => {
    setSelectedFileName(null);
    setNewSong(prev => ({ ...prev, url: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSong.title || !newSong.url) return;
    
    onAddSong(newSong);
    // Reset form
    setNewSong({ title: '', artist: '', url: '', cover: `https://picsum.photos/seed/${Math.random().toString(36).substring(7)}/400/400` });
    setSelectedFileName(null);
    setIsAdding(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div 
      className={`fixed top-0 right-0 h-full w-96 z-50 transform transition-transform duration-500 ease-in-out bg-zinc-950 border-l border-white/10 shadow-2xl flex flex-col p-8 overflow-hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black tracking-tighter italic">MY LIBRARY</h2>
          <div className={`w-8 h-1 rounded-full ${theme.bg}`}></div>
        </div>
        
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isAdding ? 'rotate-45 bg-zinc-800' : `${theme.bg} shadow-lg shadow-white/5`} text-white`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Add Song Form Expansion */}
      <div className={`transition-all duration-500 overflow-y-auto ${isAdding ? 'max-h-[600px] opacity-100 mb-8 pb-4' : 'max-h-0 opacity-0 mb-0'}`}>
        <form onSubmit={handleAddSubmit} className="space-y-4 p-5 rounded-3xl bg-white/5 border border-white/10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Select your audio file</p>
          
          <div className="flex flex-col gap-4">
            <div className="relative">
              <input 
                type="file" 
                accept="audio/*"
                onChange={handleFileChange}
                ref={fileInputRef}
                className="hidden"
                id="local-audio-upload"
              />
              
              {!selectedFileName ? (
                <label 
                  htmlFor="local-audio-upload"
                  className={`group relative w-full flex flex-col items-center justify-center gap-3 py-10 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-white/30 transition-all active:scale-[0.98]`}
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl ${theme.bg}`}></div>
                  <div className={`p-4 rounded-full bg-white/5 mb-1 group-hover:scale-110 transition-transform ${theme.text}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <span className="text-sm font-black uppercase tracking-widest text-white">Choose File</span>
                  <span className="text-[9px] opacity-40 uppercase font-bold">Tap to browse your device</span>
                </label>
              ) : (
                <div className="w-full flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 animate-in fade-in zoom-in duration-300">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-tighter">File Selected</p>
                    <p className="text-xs font-bold text-white truncate">{selectedFileName}</p>
                  </div>
                  <button 
                    type="button"
                    onClick={clearFileSelection}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-500 hover:text-white"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {selectedFileName && (
              <div className="space-y-3 animate-in slide-in-from-top-4 duration-300">
                <input 
                  type="text" 
                  placeholder="Song Title" 
                  value={newSong.title}
                  onChange={e => setNewSong(prev => ({ ...prev, title: e.target.value }))}
                  className={`w-full bg-black/60 border border-white/10 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:ring-1 ${theme.border.replace('border-', 'focus:ring-')} transition-all text-white font-bold`}
                  required
                />
                <input 
                  type="text" 
                  placeholder="Artist" 
                  value={newSong.artist}
                  onChange={e => setNewSong(prev => ({ ...prev, artist: e.target.value }))}
                  className={`w-full bg-black/60 border border-white/10 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:ring-1 ${theme.border.replace('border-', 'focus:ring-')} transition-all text-white`}
                />
              </div>
            )}

            {!selectedFileName && (
               <div className="text-center py-2 opacity-20">
                 <p className="text-[10px] font-black uppercase italic tracking-widest">— OR USE URL —</p>
                 <input 
                    type="url" 
                    placeholder="https://example.com/audio.mp3" 
                    value={newSong.url}
                    onChange={e => setNewSong(prev => ({ ...prev, url: e.target.value }))}
                    className={`w-full mt-3 bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-xs focus:outline-none focus:ring-1 ${theme.border.replace('border-', 'focus:ring-')} transition-all placeholder:opacity-40`}
                  />
               </div>
            )}
          </div>

          <button 
            type="submit"
            disabled={!newSong.title || !newSong.url}
            className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] ${theme.bg} text-white transition-all active:scale-95 shadow-xl disabled:opacity-20 disabled:grayscale disabled:pointer-events-none mt-2`}
          >
            Add to Library & Play
          </button>
        </form>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none opacity-40 group-focus-within:opacity-100 transition-opacity">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text" 
          placeholder="Filter library..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`
            w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 
            text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-950
            transition-all duration-300
            ${theme.border.replace('border-', 'focus:ring-')}
          `}
        />
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
        {filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
            <button
              key={song.id}
              onClick={() => onSelect(song)}
              className={`w-full flex items-center p-4 rounded-2xl transition-all duration-200 group ${song.id === currentSongId ? `bg-white/10 border border-white/20` : 'hover:bg-white/5'}`}
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden mr-4 shrink-0 shadow-lg bg-zinc-800">
                <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
                {song.id === currentSongId && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                     <div className="flex gap-1 items-end h-4">
                       <div className={`w-1 h-2 ${theme.bg} animate-[bounce_0.6s_infinite_0ms]`}></div>
                       <div className={`w-1 h-3 ${theme.bg} animate-[bounce_0.6s_infinite_150ms]`}></div>
                       <div className={`w-1 h-2 ${theme.bg} animate-[bounce_0.6s_infinite_300ms]`}></div>
                     </div>
                  </div>
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className={`font-black truncate text-sm uppercase italic tracking-tighter ${song.id === currentSongId ? theme.text : 'text-white'}`}>{song.title}</p>
                <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest truncate">{song.artist}</p>
              </div>
              <div className="opacity-0 group-hover:opacity-40 transition-opacity">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                 </svg>
              </div>
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <p className="text-sm font-black italic uppercase">Nothing found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistPanel;
