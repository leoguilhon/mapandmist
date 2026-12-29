import pictures from './story.json' with { type: 'json' };

/**
 * The pictures of what only a ready campaign has, by the ids of its items. Their names
 * tell part of the story, so only the server reads this list.
 */
export const STORY_ITEM_ARTWORK: Readonly<Record<string, string>> = pictures;
