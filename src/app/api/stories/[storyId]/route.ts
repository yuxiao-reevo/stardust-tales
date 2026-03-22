import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ storyId: string }> }
) {
  const { storyId } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const [storyResult, pagesResult] = await Promise.all([
    supabase.from('stories').select('*').eq('id', storyId).eq('parent_id', user.id).single(),
    supabase.from('story_pages').select('*').eq('story_id', storyId).order('page_number'),
  ]);

  if (storyResult.error) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 });
  }

  return NextResponse.json({ story: storyResult.data, pages: pagesResult.data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ storyId: string }> }
) {
  const { storyId } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { error } = await supabase
    .from('stories')
    .delete()
    .eq('id', storyId)
    .eq('parent_id', user.id);

  if (error) {
    return NextResponse.json({ error: 'Failed to delete story' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
