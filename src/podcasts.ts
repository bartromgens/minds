import { getCollection } from 'astro:content';

/** All podcasts, newest first. */
export async function getPodcasts() {
  const podcasts = await getCollection('podcasts');
  return podcasts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function hasPodcasts() {
  return (await getCollection('podcasts')).length > 0;
}
