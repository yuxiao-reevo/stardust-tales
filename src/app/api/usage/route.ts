import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { DAILY_STORY_LIMIT, MAX_SAVED_STORIES } from '@/lib/utils/constants';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const today = new Date().toISOString().split('T')[0];

  const [usageResult, savedCountResult] = await Promise.all([
    supabase
      .from('daily_usage')
      .select('stories_generated')
      .eq('parent_id', user.id)
      .eq('usage_date', today)
      .single(),
    supabase
      .from('stories')
      .select('*', { count: 'exact', head: true })
      .eq('parent_id', user.id)
      .eq('is_saved', true),
  ]);

  return NextResponse.json({
    storiesGeneratedToday: usageResult.data?.stories_generated ?? 0,
    dailyLimit: DAILY_STORY_LIMIT,
    savedStoryCount: savedCountResult.count ?? 0,
    savedStoryLimit: MAX_SAVED_STORIES,
  });
}
