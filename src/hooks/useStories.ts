'use client';

import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Story, StoryWithPages } from '@/types/story';

export function useStories(childId?: string) {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchStories = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('stories')
      .select('*')
      .order('created_at', { ascending: false });

    if (childId) {
      query = query.eq('child_id', childId);
    }

    const { data, error } = await query;
    if (!error && data) {
      setStories(data as Story[]);
    }
    setLoading(false);
  }, [supabase, childId]);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  async function fetchStoryWithPages(storyId: string): Promise<StoryWithPages | null> {
    const [storyResult, pagesResult] = await Promise.all([
      supabase.from('stories').select('*').eq('id', storyId).single(),
      supabase.from('story_pages').select('*').eq('story_id', storyId).order('page_number'),
    ]);

    if (storyResult.error || pagesResult.error) return null;

    return {
      ...(storyResult.data as Story),
      pages: pagesResult.data as StoryWithPages['pages'],
    };
  }

  async function saveStory(storyId: string) {
    const { error } = await supabase
      .from('stories')
      .update({ is_saved: true })
      .eq('id', storyId);

    if (!error) {
      setStories((prev) =>
        prev.map((s) => (s.id === storyId ? { ...s, is_saved: true } : s))
      );
      return true;
    }
    return false;
  }

  async function deleteStory(storyId: string) {
    const { error } = await supabase.from('stories').delete().eq('id', storyId);
    if (!error) {
      setStories((prev) => prev.filter((s) => s.id !== storyId));
      return true;
    }
    return false;
  }

  return { stories, loading, fetchStoryWithPages, saveStory, deleteStory, refetch: fetchStories };
}
