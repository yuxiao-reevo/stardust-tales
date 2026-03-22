import Anthropic from '@anthropic-ai/sdk';
import { GeneratedStorySchema, type GeneratedStory } from './schema';
import { SYSTEM_PROMPT, buildUserPrompt, type StoryPromptParams } from './prompts';

const anthropic = new Anthropic();

const STORY_TOOL_SCHEMA: Anthropic.Tool.InputSchema = {
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'A whimsical, engaging title for the story',
    },
    pages: {
      type: 'array',
      description: 'The story pages',
      minItems: 4,
      maxItems: 12,
      items: {
        type: 'object',
        properties: {
          pageNumber: { type: 'number', description: 'The page number, starting from 1' },
          text: { type: 'string', description: 'The story text for this page, 2-5 sentences' },
          illustrationKey: {
            type: 'string',
            enum: [
              'forest_day', 'forest_night', 'castle', 'space', 'underwater',
              'meadow', 'mountain', 'village', 'cave', 'sky_clouds',
              'bedroom', 'garden', 'beach', 'snow_landscape', 'treehouse',
            ],
            description: 'The background scene that best matches this page',
          },
          illustrationMood: {
            type: 'string',
            enum: ['calm', 'exciting', 'mysterious', 'happy', 'sleepy', 'magical'],
            description: 'The emotional tone of the illustration',
          },
        },
        required: ['pageNumber', 'text', 'illustrationKey', 'illustrationMood'],
      },
    },
  },
  required: ['title', 'pages'],
};

export async function generateStory(params: StoryPromptParams): Promise<GeneratedStory> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildUserPrompt(params) }],
    tools: [
      {
        name: 'create_story',
        description: 'Create a structured bedtime story with pages and illustration keys',
        input_schema: STORY_TOOL_SCHEMA,
      },
    ],
    tool_choice: { type: 'tool' as const, name: 'create_story' },
  });

  const toolUseBlock = response.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use'
  );

  if (!toolUseBlock) {
    throw new Error('No tool use block found in Claude response');
  }

  return GeneratedStorySchema.parse(toolUseBlock.input);
}
