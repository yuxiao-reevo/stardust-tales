'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useStories } from '@/hooks/useStories';
import { AVATAR_OPTIONS, type Child } from '@/types/child';

export default function ChildDetailPage() {
  const params = useParams();
  const childId = params.childId as string;
  const [child, setChild] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);
  const { stories, loading: storiesLoading } = useStories(childId);
  const supabase = createClient();

  useEffect(() => {
    async function fetchChild() {
      const { data } = await supabase
        .from('children')
        .select('*')
        .eq('id', childId)
        .single();

      if (data) setChild(data as Child);
      setLoading(false);
    }
    fetchChild();
  }, [childId, supabase]);

  if (loading) {
    return <div className="glass rounded-2xl p-8 animate-pulse h-48" />;
  }

  if (!child) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="text-muted">Child not found.</p>
      </div>
    );
  }

  const avatar = AVATAR_OPTIONS.find((a) => a.key === child.avatar_key);

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-4xl">
            {avatar?.emoji ?? '⭐'}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{child.name}</h1>
            <p className="text-muted">Age {child.age}</p>
          </div>
        </div>
        <Link
          href={`/children/${childId}/new-story`}
          className="inline-block rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 transition-colors"
        >
          Create a Story for {child.name}
        </Link>
      </div>

      <section>
        <h2 className="text-xl font-bold mb-4">{child.name}&apos;s Stories</h2>
        {storiesLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="glass rounded-2xl p-5 animate-pulse h-20" />
            ))}
          </div>
        ) : stories.length === 0 ? (
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-muted text-sm">No stories yet. Create one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stories.map((story) => (
              <Link
                key={story.id}
                href={`/stories/${story.id}`}
                className="glass rounded-2xl p-5 hover:scale-[1.02] transition-transform block"
              >
                <h3 className="font-bold mb-1 line-clamp-1">{story.title}</h3>
                <p className="text-sm text-muted">
                  {story.genre} &middot; {story.theme} &middot; {story.duration}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
