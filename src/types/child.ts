import type { StoryTheme } from './story';

export interface Child {
  id: string;
  parent_id: string;
  name: string;
  age: number;
  avatar_key: string;
  favorite_themes: StoryTheme[];
  created_at: string;
  updated_at: string;
}

export const AVATAR_OPTIONS = [
  { key: 'bear', label: 'Bear', emoji: '🐻' },
  { key: 'bunny', label: 'Bunny', emoji: '🐰' },
  { key: 'cat', label: 'Cat', emoji: '🐱' },
  { key: 'dog', label: 'Dog', emoji: '🐶' },
  { key: 'fox', label: 'Fox', emoji: '🦊' },
  { key: 'owl', label: 'Owl', emoji: '🦉' },
  { key: 'panda', label: 'Panda', emoji: '🐼' },
  { key: 'penguin', label: 'Penguin', emoji: '🐧' },
  { key: 'unicorn', label: 'Unicorn', emoji: '🦄' },
  { key: 'dragon', label: 'Dragon', emoji: '🐉' },
  { key: 'star', label: 'Star', emoji: '⭐' },
  { key: 'moon', label: 'Moon', emoji: '🌙' },
] as const;

export type AvatarKey = (typeof AVATAR_OPTIONS)[number]['key'];
