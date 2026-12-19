import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { get_published_posts } from '../lib/posts';

// RSS 피드 (공개된 글만 포함)
export async function GET(context) {
	// 최신 30편만 (글이 많아져도 피드 크기 유지)
	const posts = (await get_published_posts()).slice(0, 30);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>ko-kr</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
	});
}
