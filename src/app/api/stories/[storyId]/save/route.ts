import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { MAX_SAVED_STORIES } from '@/lib/utils/constants';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ storyId: string }> }
) {
  const { storyId } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Check saved count
  const { count } = await supabase
    .from('stories')
    .select('*', { count: 'exact', head: true })
    .eq('parent_id', user.id)
    .eq('is_saved', true);

  if (count !== null && count >= MAX_SAVED_STORIES) {
    return NextResponse.json(
      { error: `You can only save up to ${MAX_SAVED_STORIES} stories. Delete a saved story to save a new one.` },
      { status: 403 }
    );
  }

  const { data, error } = await supabase
    .from('stories')
    .update({ is_saved: true })
    .eq('id', storyId)
    .eq('parent_id', user.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: 'Failed to save story' }, { status: 500 });
  }

  return NextResponse.json({ story: data });
}
