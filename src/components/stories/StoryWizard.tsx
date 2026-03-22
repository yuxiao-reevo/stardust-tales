'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  THEME_OPTIONS, GENRE_OPTIONS, DURATION_OPTIONS,
  type StoryTheme, type StoryGenre, type StoryDuration,
} from '@/types/story';
import type { Child } from '@/types/child';

interface StoryWizardProps {
  child: Child;
}

const TOTAL_STEPS = 4;

export function StoryWizard({ child }: StoryWizardProps) {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState<StoryTheme | null>(null);
  const [genre, setGenre] = useState<StoryGenre | null>(null);
  const [duration, setDuration] = useState<StoryDuration>('medium');
  const [customPrompt, setCustomPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleGenerate() {
    if (!theme || !genre) return;
    setGenerating(true);
    setError('');

    try {
      const res = await fetch('/api/stories/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: child.id,
          theme,
          genre,
          duration,
          customPrompt: customPrompt.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to generate story');
      }

      const data = await res.json();
      router.push(`/stories/${data.story.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setGenerating(false);
    }
  }

  if (generating) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <div className="animate-bounce text-6xl mb-4">🌙</div>
        <h2 className="text-2xl font-bold mb-2">Creating a magical story...</h2>
        <p className="text-muted">
          Weaving stardust into a tale for {child.name}
        </p>
        <div className="mt-6 flex justify-center">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-primary-light animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-2 justify-center">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((s) => (
          <div
            key={s}
            className={`h-2 rounded-full transition-all ${
              s === step ? 'w-8 bg-primary' : s < step ? 'w-8 bg-primary/40' : 'w-2 bg-surface-light'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Theme */}
      {step === 1 && (
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-1">Choose a Theme</h2>
          <p className="text-sm text-muted mb-4">What kind of world should {child.name} explore?</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {THEME_OPTIONS.map((t) => (
              <button
                key={t.value}
                onClick={() => setTheme(t.value)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all min-h-[80px] ${
                  theme === t.value
                    ? 'bg-primary/20 ring-2 ring-primary scale-105'
                    : 'bg-surface-light hover:bg-surface-light/80'
                }`}
              >
                <span className="text-3xl">{t.emoji}</span>
                <span className="text-sm font-medium">{t.label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(2)}
            disabled={!theme}
            className="w-full mt-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 transition-colors disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Step 2: Genre */}
      {step === 2 && (
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-1">Pick a Genre</h2>
          <p className="text-sm text-muted mb-4">What style of story should it be?</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GENRE_OPTIONS.map((g) => (
              <button
                key={g.value}
                onClick={() => setGenre(g.value)}
                className={`flex flex-col items-center gap-1.5 p-4 rounded-xl transition-all min-h-[90px] ${
                  genre === g.value
                    ? 'bg-primary/20 ring-2 ring-primary scale-105'
                    : 'bg-surface-light hover:bg-surface-light/80'
                }`}
              >
                <span className="text-3xl">{g.emoji}</span>
                <span className="text-sm font-bold">{g.label}</span>
                <span className="text-xs text-muted text-center leading-tight">{g.description}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 rounded-xl bg-surface-light text-muted font-semibold py-3 px-4 hover:text-foreground transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!genre}
              className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 transition-colors disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Duration */}
      {step === 3 && (
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-1">Story Length</h2>
          <p className="text-sm text-muted mb-4">How long should the story be?</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DURATION_OPTIONS.map((d) => (
              <button
                key={d.value}
                onClick={() => setDuration(d.value)}
                className={`flex flex-col items-center gap-1 p-5 rounded-xl transition-all ${
                  duration === d.value
                    ? 'bg-primary/20 ring-2 ring-primary scale-105'
                    : 'bg-surface-light hover:bg-surface-light/80'
                }`}
              >
                <span className="text-lg font-bold">{d.label}</span>
                <span className="text-sm text-muted">{d.description}</span>
                <span className="text-xs text-muted">{d.pages}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setStep(2)}
              className="flex-1 rounded-xl bg-surface-light text-muted font-semibold py-3 px-4 hover:text-foreground transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Custom prompt + Generate */}
      {step === 4 && (
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-1">Any Special Requests?</h2>
          <p className="text-sm text-muted mb-4">Add extra details to make the story unique (optional)</p>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g., Include a friendly dragon named Sparky..."
            rows={3}
            className="w-full rounded-xl bg-surface-light border border-primary/20 px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />

          <div className="glass rounded-xl p-4 mt-4">
            <h3 className="text-sm font-medium text-muted mb-2">Story Summary</h3>
            <p className="text-sm">
              A <strong>{duration}</strong>, <strong>{genre}</strong>{' '}
              <strong>{theme}</strong> story for{' '}
              <strong>{child.name}</strong> (age {child.age})
            </p>
          </div>

          {error && (
            <p className="text-danger text-sm bg-danger/10 rounded-lg px-3 py-2 mt-3">{error}</p>
          )}

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setStep(3)}
              className="flex-1 rounded-xl bg-surface-light text-muted font-semibold py-3 px-4 hover:text-foreground transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleGenerate}
              className="flex-1 rounded-xl bg-accent hover:bg-accent/80 text-background font-bold py-3 px-4 transition-colors glow"
            >
              Create Story ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
