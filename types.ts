
export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
  duration: number;
}

export enum ThemeColor {
  Blue = 'blue',
  Purple = 'purple',
  Rose = 'rose',
  Emerald = 'emerald',
  Amber = 'amber'
}

export type RepeatMode = 'off' | 'one' | 'all';

export interface AppState {
  themeColor: ThemeColor;
  isDarkMode: boolean;
  shutterSize: number;
  isSidebarOpen: boolean;
  isPlaylistOpen: boolean;
  isSettingsOpen: boolean;
  isAccessibilityEnabled: boolean;
  isFileAccessAllowed: boolean;
  isOverrideAllowed: boolean;
  shutterPosition: { x: number; y: number };
}

export interface PlaybackState {
  isPlaying: boolean;
  currentSong: Song;
  progress: number;
  volume: number;
  isShuffle: boolean;
  repeatMode: RepeatMode;
}
