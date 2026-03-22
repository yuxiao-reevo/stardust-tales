import { z } from 'zod/v4';

export const StoryPageSchema = z.object({
  pageNumber: z.number().describe('The page number, starting from 1'),
  text: z.string().describe('The story text for this page, 2-5 sentences'),
  illustrationKey: z.enum([
    'forest_day', 'forest_night', 'castle', 'space', 'underwater',
    'meadow', 'mountain', 'village', 'cave', 'sky_clouds',
    'bedroom', 'garden', 'beach', 'snow_landscape', 'treehouse',
  ]).describe('The background scene that best matches this page'),
  illustrationMood: z.enum([
    'calm', 'exciting', 'mysterious', 'happy', 'sleepy', 'magical',
  ]).describe('The emotional tone of the illustration'),
});

export const GeneratedStorySchema = z.object({
  title: z.string().describe('A whimsical, engaging title for the story'),
  pages: z.array(StoryPageSchema).min(4).max(12),
});

export type GeneratedStory = z.infer<typeof GeneratedStorySchema>;
export type GeneratedStoryPage = z.infer<typeof StoryPageSchema>;
