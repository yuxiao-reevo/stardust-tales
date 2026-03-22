'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IllustrationRenderer } from './IllustrationRenderer';
import { AudioPlayer } from './AudioPlayer';
import type { StoryWithPages, IllustrationKey, IllustrationMood } from '@/types/story';

interface StoryReaderProps {
  story: StoryWithPages;
  onClose: () => void;
  onSave?: () => void;
}

const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-50%' : '50%',
    opacity: 0,
    transition: { duration: 0.4 },
  }),
};

export function StoryReader({ story, onClose, onSave }: StoryReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [generatingAudio, setGeneratingAudio] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const pages = story.pages;
  const page = pages[currentPage];
  const isLastPage = currentPage === pages.length - 1;

  function goToPage(index: number) {
    if (index < 0 || index >= pages.length) {
      if (index >= pages.length) setShowEnd(true);
      return;
    }
    setDirection(index > currentPage ? 1 : -1);
    setCurrentPage(index);
    setShowEnd(false);
  }

  const handleTimeUpdate = useCallback(
    (timeMs: number) => {
      // Auto-advance based on audio timestamps
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        if (
          p.audio_start_ms !== null &&
          p.audio_end_ms !== null &&
          timeMs >= p.audio_start_ms &&
          timeMs < p.audio_end_ms &&
          i !== currentPage
        ) {
          setDirection(i > currentPage ? 1 : -1);
          setCurrentPage(i);
          break;
        }
      }
    },
    [pages, currentPage]
  );

  async function handleGenerateAudio() {
    setGeneratingAudio(true);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storyId: story.id }),
      });
      if (res.ok) {
        const data = await res.json();
        setAudioUrl(data.audioUrl);
      }
    } catch {
      // ignore
    }
    setGeneratingAudio(false);
  }

  if (showEnd) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🌙
          </motion.div>
          <h2 className="text-3xl font-bold text-gradient mb-2">The End</h2>
          <p className="text-muted mb-8">Sweet dreams!</p>
          <div className="flex gap-3 justify-center">
            {onSave && !story.is_saved && (
              <button
                onClick={onSave}
                className="rounded-xl bg-accent hover:bg-accent/80 text-background font-semibold py-3 px-6 transition-colors"
              >
                Save Story ⭐
              </button>
            )}
            <button
              onClick={() => { setShowEnd(false); setCurrentPage(0); setDirection(-1); }}
              className="rounded-xl bg-surface-light text-foreground font-semibold py-3 px-6 hover:bg-surface-light/80 transition-colors"
            >
              Read Again
            </button>
            <button
              onClick={onClose}
              className="rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 shrink-0">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center text-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          ✕
        </button>
        <h1 className="text-sm font-bold text-muted line-clamp-1 mx-4">{story.title}</h1>
        <span className="text-xs text-muted">
          {currentPage + 1} / {pages.length}
        </span>
      </div>

      {/* Page content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex flex-col p-4 gap-4 lg:flex-row"
          >
            {/* Illustration */}
            <div className="h-[45%] lg:h-full lg:w-1/2 shrink-0">
              <IllustrationRenderer
                illustrationKey={page.illustration_key as IllustrationKey}
                mood={page.illustration_mood as IllustrationMood}
              />
            </div>

            {/* Text */}
            <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
              <p className="text-xl sm:text-2xl lg:text-3xl leading-relaxed font-medium text-center lg:text-left">
                {page.text_content}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tap zones for navigation */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          className="absolute left-0 top-0 bottom-0 w-[15%] z-30 opacity-0"
          aria-label="Previous page"
          disabled={currentPage === 0}
        />
        <button
          onClick={() => goToPage(currentPage + 1)}
          className="absolute right-0 top-0 bottom-0 w-[15%] z-30 opacity-0"
          aria-label="Next page"
        />
      </div>

      {/* Page dots */}
      <div className="flex justify-center gap-1.5 py-2 shrink-0">
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => goToPage(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentPage ? 'w-6 bg-primary' : 'w-2 bg-surface-light'
            }`}
            aria-label={`Go to page ${i + 1}`}
          />
        ))}
      </div>

      {/* Audio player */}
      <div className="shrink-0 glass border-t border-primary/10">
        <AudioPlayer
          audioUrl={audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onGenerateAudio={handleGenerateAudio}
          generating={generatingAudio}
        />
      </div>
    </div>
  );
}
