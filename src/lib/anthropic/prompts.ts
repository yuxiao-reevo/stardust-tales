import type { StoryDuration, StoryGenre, StoryTheme } from '@/types/story';

export const SYSTEM_PROMPT = `You are Stardust, a master storyteller who creates magical bedtime stories for children. Your stories are:
- Warm, gentle, and age-appropriate
- Rich with sensory details that spark imagination
- Always have a positive, comforting resolution
- End in a way that eases children toward sleep (calming final scene)
- Never include scary, violent, or anxiety-inducing content
- Use simple vocabulary for younger children (ages 1-4), moderate for ages 5-8, and richer language for ages 9-12

You structure stories into pages. Each page is a natural scene break suitable for a page-turn moment. Include an illustration description for each page that describes the visual scene.`;

const DURATION_TO_PAGES: Record<StoryDuration, string> = {
  short: '4 to 5 pages, with 2-3 sentences per page',
  medium: '6 to 8 pages, with 3-4 sentences per page',
  long: '10 to 12 pages, with 4-5 sentences per page',
};

export interface StoryPromptParams {
  childName: string;
  childAge: number;
  theme: StoryTheme;
  genre: StoryGenre;
  duration: StoryDuration;
  customPrompt?: string;
}

const GENRE_INSTRUCTIONS: Record<StoryGenre, string> = {
  funny: 'Make the story humorous with silly situations, funny dialogue, and lighthearted jokes appropriate for the child\'s age',
  mystery: 'Structure the story as a gentle mystery with clues to discover and a satisfying reveal at the end',
  rhyming: 'Write the story in rhyming verse with a consistent rhythm and meter throughout',
  educational: 'Weave in age-appropriate learning moments (counting, colors, nature facts, kindness lessons) naturally into the narrative',
  heartwarming: 'Focus on themes of friendship, family, kindness, and emotional connection',
  musical: 'Include songs, chants, or musical moments that the child could sing along to, with repeated refrains',
  action: 'Include exciting but gentle action sequences — chases, rescues, or quests — while keeping the tone safe and fun',
  calming: 'Use slow, gentle pacing with soothing imagery — soft breezes, warm blankets, quiet streams — to create a deeply relaxing story',
};

export function buildUserPrompt(params: StoryPromptParams): string {
  const { childName, childAge, theme, genre, duration, customPrompt } = params;

  let prompt = `Create a ${duration} bedtime story for ${childName}, who is ${childAge} years old.

Theme: ${theme}
Genre: ${genre}
Length: ${DURATION_TO_PAGES[duration]}

Genre style: ${GENRE_INSTRUCTIONS[genre]}

Requirements:
- ${childName} should be the main character or a central figure in the story
- Age-appropriate vocabulary and concepts for a ${childAge}-year-old
- The final page must have a calming, sleepy scene to ease the child to sleep
- Each page should describe a distinct scene or moment in the story`;

  if (customPrompt) {
    prompt += `\n\nAdditional details from the parent: ${customPrompt}`;
  }

  return prompt;
}
