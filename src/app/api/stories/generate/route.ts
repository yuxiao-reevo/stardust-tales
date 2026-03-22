import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateStory } from '@/lib/anthropic/client';
import { DAILY_STORY_LIMIT } from '@/lib/utils/constants';
import type { StoryDuration, StoryGenre, StoryTheme } from '@/types/story';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { childId, theme, genre, duration, customPrompt } = body as {
      childId: string;
      theme: StoryTheme;
      genre: StoryGenre;
      duration: StoryDuration;
      customPrompt?: string;
    };

    // Fetch child
    const { data: child, error: childError } = await supabase
      .from('children')
      .select('*')
      .eq('id', childId)
      .eq('parent_id', user.id)
      .single();

    if (childError || !child) {
      return NextResponse.json({ error: 'Child not found' }, { status: 404 });
    }

    // Check daily usage
    const today = new Date().toISOString().split('T')[0];
    const { data: usage } = await supabase
      .from('daily_usage')
      .select('stories_generated')
      .eq('parent_id', user.id)
      .eq('usage_date', today)
      .single();

    if (usage && usage.stories_generated >= DAILY_STORY_LIMIT) {
      return NextResponse.json(
        { error: 'Daily story limit reached. Come back tomorrow!' },
        { status: 429 }
      );
    }

    // Generate story via Claude API
    const generated = await generateStory({
      childName: child.name,
      childAge: child.age,
      theme,
      genre,
      duration,
      customPrompt,
    });

    // Insert story
    const { data: story, error: storyError } = await supabase
      .from('stories')
      .insert({
        parent_id: user.id,
        child_id: childId,
        title: generated.title,
        theme,
        genre,
        duration,
        target_age: child.age,
      })
      .select()
      .single();

    if (storyError || !story) {
      return NextResponse.json({ error: 'Failed to save story' }, { status: 500 });
    }

    // Insert pages
    const pages = generated.pages.map((page) => ({
      story_id: story.id,
      page_number: page.pageNumber,
      text_content: page.text,
      illustration_key: page.illustrationKey,
      illustration_mood: page.illustrationMood,
    }));

    const { error: pagesError } = await supabase.from('story_pages').insert(pages);

    if (pagesError) {
      return NextResponse.json({ error: 'Failed to save story pages' }, { status: 500 });
    }

    // Update daily usage
    await supabase
      .from('daily_usage')
      .upsert(
        {
          parent_id: user.id,
          usage_date: today,
          stories_generated: (usage?.stories_generated ?? 0) + 1,
        },
        { onConflict: 'parent_id,usage_date' }
      );

    // Fetch pages back
    const { data: savedPages } = await supabase
      .from('story_pages')
      .select('*')
      .eq('story_id', story.id)
      .order('page_number');

    return NextResponse.json({ story, pages: savedPages });
  } catch (error) {
    console.error('Story generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate story. Please try again.' },
      { status: 500 }
    );
  }
}
