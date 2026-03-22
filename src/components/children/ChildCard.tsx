'use client';

import Link from 'next/link';
import { AVATAR_OPTIONS } from '@/types/child';
import type { Child } from '@/types/child';

interface ChildCardProps {
  child: Child;
}

export function ChildCard({ child }: ChildCardProps) {
  const avatar = AVATAR_OPTIONS.find((a) => a.key === child.avatar_key);

  return (
    <Link
      href={`/children/${child.id}`}
      className="glass rounded-2xl p-6 hover:scale-[1.02] transition-transform block"
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl">
          {avatar?.emoji ?? '⭐'}
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">{child.name}</h3>
          <p className="text-sm text-muted">Age {child.age}</p>
          {child.favorite_themes.length > 0 && (
            <div className="flex gap-1 mt-1">
              {child.favorite_themes.slice(0, 3).map((theme) => {
                const opt = { adventure: '🗺️', fantasy: '🧙', animals: '🦊', space: '🚀', underwater: '🐠', 'fairy-tale': '👑', dinosaurs: '🦕', pirates: '🏴‍☠️' }[theme];
                return <span key={theme} className="text-sm">{opt}</span>;
              })}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
