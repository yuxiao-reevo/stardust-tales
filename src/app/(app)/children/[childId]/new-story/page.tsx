'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { StoryWizard } from '@/components/stories/StoryWizard';
import type { Child } from '@/types/child';

export default function NewStoryPage() {
  const params = useParams();
  const childId = params.childId as string;
  const [child, setChild] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);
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

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">New Story for {child.name}</h1>
        <p className="text-muted text-sm">Let&apos;s create something magical!</p>
      </div>
      <StoryWizard child={child} />
    </div>
  );
}
