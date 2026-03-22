'use client';

import { useStories } from '@/hooks/useStories';
import Link from 'next/link';

export default function StoriesPage() {
  const { stories, loading, deleteStory } = useStories();

  const savedStories = stories.filter((s) => s.is_saved);
  const recentStories = stories.filter((s) => !s.is_saved);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Story Library</h1>

      {/* Saved stories */}
      <section>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>⭐</span> Saved Stories
          <span className="text-sm font-normal text-muted">({savedStories.length}/5)</span>
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="glass rounded-2xl p-5 animate-pulse h-28" />
            ))}
          </div>
        ) : savedStories.length === 0 ? (
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-muted text-sm">No saved stories yet. Generate a story and save it!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedStories.map((story) => (
              <div key={story.id} className="glass rounded-2xl p-5 group relative">
                <Link href={`/stories/${story.id}`} className="block">
                  <h3 className="font-bold mb-1 line-clamp-1">{story.title}</h3>
                  <p className="text-sm text-muted">
                    {story.genre} &middot; {story.theme} &middot; {story.duration}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {new Date(story.created_at).toLocaleDateString()}
                  </p>
                </Link>
                <button
                  onClick={() => {
                    if (confirm('Delete this story?')) deleteStory(story.id);
                  }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-danger/20 text-danger flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-sm"
                  aria-label="Delete story"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent (unsaved) stories */}
      {recentStories.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-3">Recent Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentStories.map((story) => (
              <Link
                key={story.id}
                href={`/stories/${story.id}`}
                className="glass rounded-2xl p-5 hover:scale-[1.02] transition-transform block"
              >
                <h3 className="font-bold mb-1 line-clamp-1">{story.title}</h3>
                <p className="text-sm text-muted">
                  {story.theme} &middot; {story.duration}
                </p>
                <p className="text-xs text-muted mt-1">
                  {new Date(story.created_at).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
