import rss from '@astrojs/rss';
import { getPublishedPoems, poemLabel, poemFirstLine } from '../lib/content';

export async function GET(context: { site?: URL }) {
  const poems = await getPublishedPoems();
  return rss({
    title: 'Your Name | Poems',
    description: 'Selected poems by Your Name.',
    site: context.site ?? 'https://example.com',
    items: poems.map((poem) => ({
      title: poemLabel(poem),
      description: poemFirstLine(poem.data.body),
      ...(poem.data.date ? { pubDate: poem.data.date } : {}),
      link: `/poems/${poem.id}/`,
    })),
    customData: '<language>en</language>',
  });
}
