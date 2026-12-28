import type { StoryPage } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { chaptersOf, moveChapter, movePage, pinLabel } from './pages.js';

describe('the order of the pages', () => {
  const page = (id: string, chapter: string): StoryPage => ({
    ...{ id, chapter, title: id, text: '', place: null },
  });
  const pages = [page('a', 'Um'), page('b', 'Um'), page('c', 'Dois'), page('d', '')];

  it('moves a page inside its chapter and a chapter with its pages', () => {
    expect(chaptersOf(pages).map(({ name }) => name)).toEqual(['Um', 'Dois', '']);
    expect(movePage(pages, 'b', -1)).toEqual(['b', 'a', 'c', 'd']);
    expect(movePage(pages, 'b', 1)).toBeUndefined();
    expect(movePage(pages, 'c', -1)).toBeUndefined();
    expect(moveChapter(pages, 'Um', 1)).toEqual(['c', 'a', 'b', 'd']);
    expect(moveChapter(pages, '', 1)).toBeUndefined();
  });

  it('labels pins by the number of the page or its first letter', () => {
    expect(['3. A cripta', '12) Fim', 'taverna', '2024 ratos'].map(pinLabel)).toEqual([
      ...['3', '12', 'T', '2'],
    ]);
  });
});
