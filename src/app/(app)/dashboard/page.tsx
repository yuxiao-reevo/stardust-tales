'use client';

import { useState } from 'react';
import { useChildren } from '@/hooks/useChildren';
import { useStories } from '@/hooks/useStories';
import { ChildCard } from '@/components/children/ChildCard';
import { ChildForm } from '@/components/children/ChildForm';
import Link from 'next/link';
import type { StoryTheme } from '@/types/story';

export default function DashboardPage() {
  const { children, loading: childrenLoading, addChild } = useChildren();
  const { stories, loading: storiesLoading } = useStories();
  const [showAddChild, setShowAddChild] = useState(false);

  const recentStories = stories.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Good Evening!</h1>
        <p className="text-muted">Ready to create a magical bedtime story?</p>
      </div>

      {/* Children Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Your Children</h2>
          <button
            onClick={() => setShowAddChild(!showAddChild)}
            className="text-sm font-medium text-primary-light hover:text-primary transition-colors"
          >
            {showAddChild ? 'Cancel' : '+ Add Child'}
          </button>
        </div>

        {showAddChild && (
          <div className="glass rounded-2xl p-6 mb-4">
            <ChildForm
              onSubmit={async (data) => {
                await addChild(data);
                setShowAddChild(false);
              }}
              onCancel={() => setShowAddChild(false)}
            />
          </div>
        )}

        {childrenLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="glass rounded-2xl p-6 animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-surface-light" />
                  <div className="space-y-2">
                    <div className="h-5 w-24 bg-surface-light rounded" />
                    <div className="h-4 w-16 bg-surface-light rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : children.length === 0 && !showAddChild ? (
          <div className="glass rounded-2xl p-8 text-center">
            <p className="text-4xl mb-3">🌟</p>
            <h3 className="text-lg font-bold mb-1">No children yet</h3>
            <p className="text-muted text-sm mb-4">Add a child to start creating magical stories!</p>
            <button
              onClick={() => setShowAddChild(true)}
              className="rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-6 transition-colors"
            >
              Add Your First Child
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {children.map((child) => (
              <ChildCard key={child.id} child={child} />
            ))}
          </div>
        )}
      </section>

      {/* Recent Stories Section */}
      {recentStories.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Recent Stories</h2>
            <Link href="/stories" className="text-sm font-medium text-primary-light hover:text-primary transition-colors">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentStories.map((story) => (
              <Link
                key={story.id}
                href={`/stories/${story.id}`}
                className="glass rounded-2xl p-5 hover:scale-[1.02] transition-transform block"
              >
                <h3 className="font-bold text-foreground mb-1 line-clamp-1">{story.title}</h3>
                <p className="text-sm text-muted">
                  {story.genre} &middot; {story.theme} &middot; {story.duration}
                </p>
                {story.is_saved && (
                  <span className="inline-block mt-2 text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                    Saved
                  </span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
