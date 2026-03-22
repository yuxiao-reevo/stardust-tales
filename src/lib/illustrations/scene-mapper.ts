import type { IllustrationKey, IllustrationMood } from '@/types/story';

interface SceneConfig {
  gradient: string;
  elements: string[];
  particleColor: string;
}

const SCENE_CONFIGS: Record<IllustrationKey, SceneConfig> = {
  forest_day: {
    gradient: 'from-green-900 via-emerald-800 to-green-700',
    elements: ['🌳', '🌿', '🦋', '🌸'],
    particleColor: 'rgba(34, 197, 94, 0.6)',
  },
  forest_night: {
    gradient: 'from-indigo-950 via-purple-900 to-green-900',
    elements: ['🌲', '🌙', '🦉', '✨'],
    particleColor: 'rgba(167, 139, 250, 0.6)',
  },
  castle: {
    gradient: 'from-purple-900 via-indigo-800 to-slate-700',
    elements: ['🏰', '👑', '⚔️', '🛡️'],
    particleColor: 'rgba(196, 181, 253, 0.6)',
  },
  space: {
    gradient: 'from-slate-950 via-indigo-950 to-purple-950',
    elements: ['🚀', '⭐', '🌍', '🛸'],
    particleColor: 'rgba(99, 102, 241, 0.6)',
  },
  underwater: {
    gradient: 'from-blue-950 via-cyan-900 to-teal-800',
    elements: ['🐠', '🐙', '🐚', '🫧'],
    particleColor: 'rgba(34, 211, 238, 0.4)',
  },
  meadow: {
    gradient: 'from-green-800 via-lime-700 to-yellow-600',
    elements: ['🌻', '🐝', '🦋', '🌾'],
    particleColor: 'rgba(250, 204, 21, 0.5)',
  },
  mountain: {
    gradient: 'from-slate-800 via-stone-700 to-amber-700',
    elements: ['🏔️', '🦅', '☁️', '🌄'],
    particleColor: 'rgba(245, 158, 11, 0.5)',
  },
  village: {
    gradient: 'from-amber-900 via-orange-800 to-red-700',
    elements: ['🏘️', '🏠', '🌳', '💡'],
    particleColor: 'rgba(251, 146, 60, 0.5)',
  },
  cave: {
    gradient: 'from-stone-950 via-stone-800 to-amber-900',
    elements: ['💎', '🕯️', '🦇', '⛏️'],
    particleColor: 'rgba(245, 158, 11, 0.4)',
  },
  sky_clouds: {
    gradient: 'from-sky-400 via-blue-300 to-indigo-200',
    elements: ['☁️', '🌤️', '🐦', '🌈'],
    particleColor: 'rgba(255, 255, 255, 0.6)',
  },
  bedroom: {
    gradient: 'from-indigo-900 via-purple-800 to-blue-900',
    elements: ['🛏️', '🧸', '🌙', '💫'],
    particleColor: 'rgba(167, 139, 250, 0.4)',
  },
  garden: {
    gradient: 'from-green-700 via-emerald-600 to-teal-500',
    elements: ['🌹', '🌷', '🐛', '🦋'],
    particleColor: 'rgba(52, 211, 153, 0.5)',
  },
  beach: {
    gradient: 'from-amber-400 via-orange-300 to-blue-400',
    elements: ['🏖️', '🐚', '🦀', '🌊'],
    particleColor: 'rgba(251, 191, 36, 0.5)',
  },
  snow_landscape: {
    gradient: 'from-blue-200 via-slate-300 to-white',
    elements: ['❄️', '⛄', '🌨️', '🦌'],
    particleColor: 'rgba(255, 255, 255, 0.8)',
  },
  treehouse: {
    gradient: 'from-green-800 via-amber-700 to-green-600',
    elements: ['🌳', '🏡', '🪵', '🐿️'],
    particleColor: 'rgba(180, 83, 9, 0.5)',
  },
};

const MOOD_OVERLAYS: Record<IllustrationMood, { opacity: number; hue: string; animation: string }> = {
  calm: { opacity: 0.2, hue: 'from-blue-500/10 to-purple-500/10', animation: 'animate-pulse' },
  exciting: { opacity: 0.15, hue: 'from-amber-500/15 to-red-500/10', animation: '' },
  mysterious: { opacity: 0.3, hue: 'from-indigo-500/20 to-purple-900/20', animation: 'animate-pulse' },
  happy: { opacity: 0.1, hue: 'from-yellow-500/10 to-pink-500/10', animation: '' },
  sleepy: { opacity: 0.35, hue: 'from-indigo-900/30 to-blue-950/30', animation: 'animate-pulse' },
  magical: { opacity: 0.2, hue: 'from-violet-500/15 to-fuchsia-500/15', animation: '' },
};

export function getSceneConfig(key: IllustrationKey) {
  return SCENE_CONFIGS[key] ?? SCENE_CONFIGS.bedroom;
}

export function getMoodOverlay(mood: IllustrationMood) {
  return MOOD_OVERLAYS[mood] ?? MOOD_OVERLAYS.calm;
}
