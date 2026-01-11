
import { Song, ThemeColor } from './types';

export const SAMPLE_SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'Synthwave Echo',
    cover: 'https://picsum.photos/seed/music1/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 372
  },
  {
    id: '2',
    title: 'Midnight Drive',
    artist: 'Lofi Girl',
    cover: 'https://picsum.photos/seed/music2/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 425
  },
  {
    id: '3',
    title: 'Cyberpunk Soul',
    artist: 'Android Dreams',
    cover: 'https://picsum.photos/seed/music3/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 315
  },
  {
    id: '4',
    title: 'Ocean Breeze',
    artist: 'Nature Chill',
    cover: 'https://picsum.photos/seed/music4/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 280
  },
  {
    id: '5',
    title: 'Starlight Waltz',
    artist: 'Cosmic Piano',
    cover: 'https://picsum.photos/seed/music5/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 410
  }
];

export const THEME_CONFIGS = {
  [ThemeColor.Blue]: { bg: 'bg-blue-600', text: 'text-blue-600', border: 'border-blue-600', shadow: 'shadow-blue-500/50' },
  [ThemeColor.Purple]: { bg: 'bg-purple-600', text: 'text-purple-600', border: 'border-purple-600', shadow: 'shadow-purple-500/50' },
  [ThemeColor.Rose]: { bg: 'bg-rose-600', text: 'text-rose-600', border: 'border-rose-600', shadow: 'shadow-rose-500/50' },
  [ThemeColor.Emerald]: { bg: 'bg-emerald-600', text: 'text-emerald-600', border: 'border-emerald-600', shadow: 'shadow-emerald-500/50' },
  [ThemeColor.Amber]: { bg: 'bg-amber-600', text: 'text-amber-600', border: 'border-amber-600', shadow: 'shadow-amber-500/50' },
};
