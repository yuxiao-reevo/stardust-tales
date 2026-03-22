export type StoryTheme =
  | 'adventure'
  | 'fantasy'
  | 'animals'
  | 'space'
  | 'underwater'
  | 'fairy-tale'
  | 'dinosaurs'
  | 'pirates';

export type StoryDuration = 'short' | 'medium' | 'long';

export type StoryGenre =
  | 'funny'
  | 'mystery'
  | 'rhyming'
  | 'educational'
  | 'heartwarming'
  | 'musical'
  | 'action'
  | 'calming';

export type IllustrationKey =
  | 'forest_day'
  | 'forest_night'
  | 'castle'
  | 'space'
  | 'underwater'
  | 'meadow'
  | 'mountain'
  | 'village'
  | 'cave'
  | 'sky_clouds'
  | 'bedroom'
  | 'garden'
  | 'beach'
  | 'snow_landscape'
  | 'treehouse';

export type IllustrationMood =
  | 'calm'
  | 'exciting'
  | 'mysterious'
  | 'happy'
  | 'sleepy'
  | 'magical';

export interface StoryPage {
  id: string;
  story_id: string;
  page_number: number;
  text_content: string;
  illustration_key: IllustrationKey;
  illustration_mood: IllustrationMood;
  audio_start_ms: number | null;
  audio_end_ms: number | null;
}

export interface Story {
  id: string;
  parent_id: string;
  child_id: string;
  title: string;
  theme: StoryTheme;
  genre: StoryGenre;
  duration: StoryDuration;
  target_age: number;
  is_saved: boolean;
  audio_url: string | null;
  created_at: string;
}

export interface StoryWithPages extends Story {
  pages: StoryPage[];
}

export const THEME_OPTIONS: { value: StoryTheme; label: string; emoji: string }[] = [
  { value: 'adventure', label: 'Adventure', emoji: '🗺️' },
  { value: 'fantasy', label: 'Fantasy', emoji: '🧙' },
  { value: 'animals', label: 'Animals', emoji: '🦊' },
  { value: 'space', label: 'Space', emoji: '🚀' },
  { value: 'underwater', label: 'Underwater', emoji: '🐠' },
  { value: 'fairy-tale', label: 'Fairy Tale', emoji: '👑' },
  { value: 'dinosaurs', label: 'Dinosaurs', emoji: '🦕' },
  { value: 'pirates', label: 'Pirates', emoji: '🏴‍☠️' },
];

export const GENRE_OPTIONS: { value: StoryGenre; label: string; emoji: string; description: string }[] = [
  { value: 'funny', label: 'Funny', emoji: '😂', description: 'Silly jokes and giggles' },
  { value: 'mystery', label: 'Mystery', emoji: '🔍', description: 'Clues and surprises' },
  { value: 'rhyming', label: 'Rhyming', emoji: '🎶', description: 'Poetic and musical' },
  { value: 'educational', label: 'Educational', emoji: '📚', description: 'Learn something new' },
  { value: 'heartwarming', label: 'Heartwarming', emoji: '💖', description: 'Friendship and kindness' },
  { value: 'musical', label: 'Musical', emoji: '🎵', description: 'Songs and melodies' },
  { value: 'action', label: 'Action', emoji: '⚡', description: 'Exciting quests' },
  { value: 'calming', label: 'Calming', emoji: '🧘', description: 'Peaceful and soothing' },
];

export const DURATION_OPTIONS: { value: StoryDuration; label: string; description: string; pages: string }[] = [
  { value: 'short', label: 'Short', description: '~3 minutes', pages: '4-5 pages' },
  { value: 'medium', label: 'Medium', description: '~5 minutes', pages: '6-8 pages' },
  { value: 'long', label: 'Long', description: '~10 minutes', pages: '10-12 pages' },
];
