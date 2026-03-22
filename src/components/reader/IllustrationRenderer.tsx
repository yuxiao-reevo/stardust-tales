'use client';

import { motion } from 'framer-motion';
import type { IllustrationKey, IllustrationMood } from '@/types/story';

interface IllustrationRendererProps {
  illustrationKey: IllustrationKey;
  mood: IllustrationMood;
}

const SCENE_CONFIGS: Record<IllustrationKey, { gradient: string; emoji: string; elements: string[] }> = {
  forest_day: { gradient: 'from-green-900 to-emerald-800', emoji: '🌲', elements: ['🌳', '🦋', '🌸'] },
  forest_night: { gradient: 'from-indigo-950 to-green-900', emoji: '🌲', elements: ['🌙', '🦉', '✨'] },
  castle: { gradient: 'from-purple-900 to-indigo-800', emoji: '🏰', elements: ['👑', '🏴', '⚔️'] },
  space: { gradient: 'from-slate-950 to-indigo-950', emoji: '🚀', elements: ['⭐', '🪐', '🌍'] },
  underwater: { gradient: 'from-cyan-900 to-blue-950', emoji: '🐠', elements: ['🐚', '🪸', '🫧'] },
  meadow: { gradient: 'from-green-800 to-lime-900', emoji: '🌻', elements: ['🦋', '🌈', '🌺'] },
  mountain: { gradient: 'from-slate-800 to-stone-700', emoji: '🏔️', elements: ['🦅', '☁️', '🌄'] },
  village: { gradient: 'from-amber-900 to-orange-800', emoji: '🏡', elements: ['🌾', '🐓', '🏠'] },
  cave: { gradient: 'from-stone-900 to-slate-900', emoji: '🕳️', elements: ['💎', '🦇', '🔥'] },
  sky_clouds: { gradient: 'from-sky-800 to-indigo-700', emoji: '☁️', elements: ['🌤️', '🕊️', '🌈'] },
  bedroom: { gradient: 'from-indigo-900 to-purple-900', emoji: '🛏️', elements: ['🧸', '🌙', '💤'] },
  garden: { gradient: 'from-green-800 to-emerald-700', emoji: '🌷', elements: ['🐝', '🦋', '🌻'] },
  beach: { gradient: 'from-amber-700 to-cyan-800', emoji: '🏖️', elements: ['🐚', '🌊', '🦀'] },
  snow_landscape: { gradient: 'from-slate-300 to-blue-200', emoji: '❄️', elements: ['⛄', '🌨️', '🦌'] },
  treehouse: { gradient: 'from-green-900 to-amber-800', emoji: '🌳', elements: ['🪜', '🐿️', '🍃'] },
};

const MOOD_COLORS: Record<IllustrationMood, string> = {
  calm: 'rgba(100, 120, 200, 0.3)',
  exciting: 'rgba(255, 180, 50, 0.2)',
  mysterious: 'rgba(80, 40, 120, 0.4)',
  happy: 'rgba(255, 220, 100, 0.2)',
  sleepy: 'rgba(30, 20, 80, 0.5)',
  magical: 'rgba(180, 100, 255, 0.25)',
};

export function IllustrationRenderer({ illustrationKey, mood }: IllustrationRendererProps) {
  const scene = SCENE_CONFIGS[illustrationKey];
  const moodOverlay = MOOD_COLORS[mood];

  return (
    <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-gradient-to-b ${scene.gradient}`}>
      {/* Mood overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{ backgroundColor: moodOverlay }}
      />

      {/* Main scene emoji */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <motion.span
          className="text-8xl sm:text-9xl opacity-80"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {scene.emoji}
        </motion.span>
      </div>

      {/* Floating elements */}
      {scene.elements.map((element, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl sm:text-4xl opacity-60 z-20"
          style={{
            left: `${20 + i * 25}%`,
            top: `${15 + i * 20}%`,
          }}
          animate={{
            y: [0, -15 - i * 5, 0],
            x: [0, 5 + i * 3, 0],
            rotate: [0, i % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          {element}
        </motion.span>
      ))}

      {/* Stars (for night/magical scenes) */}
      {(mood === 'magical' || mood === 'sleepy' || mood === 'mysterious') && (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full z-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
              }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
