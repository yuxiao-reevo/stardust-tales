'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { StoryReader } from '@/components/reader/StoryReader';
import type { StoryWithPages } from '@/types/story';

export default function StoryViewPage() {
  const params = useParams();
  const router = useRouter();
  const storyId = params.storyId as string;
  const [story, setStory] = useState<StoryWithPages | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStory() {
      try {
        const res = await fetch(`/api/stories/${storyId}`);
        if (!res.ok) throw new Error('Story not found');
        const data = await res.json();
        setStory({ ...data.story, pages: data.pages });
      } catch {
        setError('Could not load story');
      }
      setLoading(false);
    }
    fetchStory();
  }, [storyId]);

  async function handleSave() {
    const res = await fetch(`/api/stories/${storyId}/save`, { method: 'POST' });
    if (res.ok) {
      setStory((prev) => prev ? { ...prev, is_saved: true } : prev);
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-bounce text-6xl mb-4">📖</div>
          <p className="text-muted">Opening your story...</p>
        </div>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="text-danger">{error || 'Story not found'}</p>
        <button
          onClick={() => router.push('/dashboard')}
          className="mt-4 rounded-xl bg-primary text-white font-semibold py-2 px-4"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <StoryReader
      story={story}
      onClose={() => router.push('/dashboard')}
      onSave={handleSave}
    />
  );
}
