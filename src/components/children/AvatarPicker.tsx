'use client';

import { AVATAR_OPTIONS, type AvatarKey } from '@/types/child';

interface AvatarPickerProps {
  selected: string;
  onChange: (key: AvatarKey) => void;
}

export function AvatarPicker({ selected, onChange }: AvatarPickerProps) {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
      {AVATAR_OPTIONS.map((avatar) => (
        <button
          key={avatar.key}
          type="button"
          onClick={() => onChange(avatar.key)}
          className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all min-h-[64px] ${
            selected === avatar.key
              ? 'bg-primary/20 ring-2 ring-primary scale-105'
              : 'bg-surface-light hover:bg-surface-light/80'
          }`}
        >
          <span className="text-2xl">{avatar.emoji}</span>
          <span className="text-xs text-muted">{avatar.label}</span>
        </button>
      ))}
    </div>
  );
}
