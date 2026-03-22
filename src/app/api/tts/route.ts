import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateSpeech } from '@/lib/elevenlabs/client';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { storyId, voiceId } = await request.json();

    // Fetch story pages
    const { data: pages, error } = await supabase
      .from('story_pages')
      .select('*')
      .eq('story_id', storyId)
      .order('page_number');

    if (error || !pages || pages.length === 0) {
      return NextResponse.json({ error: 'Story pages not found' }, { status: 404 });
    }

    // Verify ownership
    const { data: story } = await supabase
      .from('stories')
      .select('parent_id')
      .eq('id', storyId)
      .single();

    if (!story || story.parent_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Concatenate all page text
    const fullText = pages.map((p) => p.text_content).join('\n\n');

    // Generate speech
    const audioBuffer = await generateSpeech({ text: fullText, voiceId });

    // Upload to Supabase Storage
    const filePath = `${user.id}/${storyId}.mp3`;
    const { error: uploadError } = await supabase.storage
      .from('story-audio')
      .upload(filePath, audioBuffer, {
        contentType: 'audio/mpeg',
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json({ error: 'Failed to upload audio' }, { status: 500 });
    }

    // Get signed URL
    const { data: urlData } = await supabase.storage
      .from('story-audio')
      .createSignedUrl(filePath, 3600); // 1 hour

    // Update story with audio URL path
    await supabase
      .from('stories')
      .update({ audio_url: filePath })
      .eq('id', storyId);

    // Calculate approximate page timestamps
    const totalChars = pages.reduce((sum, p) => sum + p.text_content.length, 0);
    // Estimate ~150 words per minute, ~5 chars per word
    const estimatedDurationMs = (totalChars / 5 / 150) * 60 * 1000;
    let cumulativeChars = 0;

    for (const page of pages) {
      const startRatio = cumulativeChars / totalChars;
      cumulativeChars += page.text_content.length;
      const endRatio = cumulativeChars / totalChars;

      await supabase
        .from('story_pages')
        .update({
          audio_start_ms: Math.round(startRatio * estimatedDurationMs),
          audio_end_ms: Math.round(endRatio * estimatedDurationMs),
        })
        .eq('id', page.id);
    }

    return NextResponse.json({
      audioUrl: urlData?.signedUrl,
      estimatedDurationMs,
    });
  } catch (error) {
    console.error('TTS error:', error);
    return NextResponse.json(
      { error: 'Failed to generate audio. Please try again.' },
      { status: 500 }
    );
  }
}
