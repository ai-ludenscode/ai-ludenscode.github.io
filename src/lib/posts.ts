import { getCollection } from 'astro:content';

// 공개된 글만 최신순으로 가져온다 (draft: true 인 글은 제외)
export async function get_published_posts() {
	const all_posts = await getCollection('blog', ({ data }) => !data.draft);
	return all_posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
