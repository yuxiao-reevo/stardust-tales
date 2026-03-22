'use client';

import { useState } from 'react';
import { AvatarPicker } from './AvatarPicker';
import { THEME_OPTIONS, type StoryTheme } from '@/types/story';
import type { AvatarKey } from '@/types/child';

interface ChildFormProps {
  initialValues?: {
    name: string;
    age: number;
    avatar_key: string;
    favorite_themes: StoryTheme[];
  };
  onSubmit: (data: {
    name: string;
    age: number;
    avatar_key: string;
    favorite_themes: StoryTheme[];
  }) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function ChildForm({ initialValues, onSubmit, onCancel, submitLabel = 'Add Child' }: ChildFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [age, setAge] = useState(initialValues?.age ?? 5);
  const [avatarKey, setAvatarKey] = useState<string>(initialValues?.avatar_key ?? 'bear');
  const [themes, setThemes] = useState<StoryTheme[]>(initialValues?.favorite_themes ?? []);
  const [loading, setLoading] = useState(false);

  function toggleTheme(theme: StoryTheme) {
    setThemes((prev) =>
      prev.includes(theme) ? prev.filter((t) => t !== theme) : [...prev, theme]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ name, age, avatar_key: avatarKey, favorite_themes: themes });
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="childName" className="block text-sm font-medium text-foreground/80 mb-1.5">
          Child&apos;s Name
        </label>
        <input
          id="childName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-xl bg-surface-light border border-primary/20 px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder="e.g., Luna"
        />
      </div>

      <div>
        <label htmlFor="childAge" className="block text-sm font-medium text-foreground/80 mb-1.5">
          Age
        </label>
        <input
          id="childAge"
          type="number"
          min={1}
          max={12}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          required
          className="w-full rounded-xl bg-surface-light border border-primary/20 px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground/80 mb-2">
          Choose an Avatar
        </label>
        <AvatarPicker selected={avatarKey} onChange={(key: AvatarKey) => setAvatarKey(key)} />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground/80 mb-2">
          Favorite Themes (optional)
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {THEME_OPTIONS.map((theme) => (
            <button
              key={theme.value}
              type="button"
              onClick={() => toggleTheme(theme.value)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                themes.includes(theme.value)
                  ? 'bg-primary/20 text-primary-light ring-1 ring-primary'
                  : 'bg-surface-light text-muted hover:text-foreground'
              }`}
            >
              <span>{theme.emoji}</span>
              <span>{theme.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl bg-surface-light text-muted font-semibold py-3 px-4 hover:text-foreground transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
