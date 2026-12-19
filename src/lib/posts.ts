import { type CollectionEntry, getCollection } from 'astro:content';

export type BlogPostEntry = CollectionEntry<'blog'>;

// 한 목록 페이지에 보여 줄 글 수
export const PAGE_SIZE = 20;
// 이 수보다 글이 적은 태그 페이지는 검색엔진에 노출하지 않음 (얕은 페이지 방지)
export const TAG_INDEX_MIN_POSTS = 3;

// 공개된 글을 최신순으로 가져온다.
// 로컬 미리보기(astro dev)에서는 초안과 예약 글도 보여 주고,
// 배포 빌드에서는 초안과 공개 시각(pubDate)이 아직 오지 않은 예약 글을 뺀다.
// 매일 아침 GitHub Actions가 다시 빌드하므로, 공개 시각이 지난 글이 그때 나타난다.
export async function get_published_posts() {
	const show_unpublished = import.meta.env.DEV;
	const build_time = Date.now();
	const all_posts = await getCollection(
		'blog',
		({ data }) => show_unpublished || (!data.draft && data.pubDate.valueOf() <= build_time),
	);
	return all_posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// 태그 이름 → 주소용 문자열 (소문자, 공백은 하이픈, 한글은 그대로)
export function tag_to_slug(tag_name: string) {
	return tag_name.trim().toLowerCase().replace(/\s+/g, '-');
}

// 태그별 글 목록 (slug 기준으로 묶고, 표시 이름은 처음 나온 표기를 사용)
export function group_posts_by_tag(posts: BlogPostEntry[]) {
	const tag_map = new Map<string, { name: string; slug: string; posts: BlogPostEntry[] }>();
	for (const post of posts) {
		for (const tag_name of post.data.tags) {
			const slug = tag_to_slug(tag_name);
			if (!tag_map.has(slug)) tag_map.set(slug, { name: tag_name, slug, posts: [] });
			tag_map.get(slug)!.posts.push(post);
		}
	}
	// 글이 많은 태그 순
	return [...tag_map.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ko'));
}

// 관련 글: 같은 태그가 많을수록, 같은 카테고리일수록, 최신일수록 앞에
export function get_related_posts(current_post: BlogPostEntry, posts: BlogPostEntry[], max_count = 4) {
	const current_tags = new Set(current_post.data.tags.map(tag_to_slug));
	return posts
		.filter((post) => post.id !== current_post.id)
		.map((post) => {
			const shared_tag_count = post.data.tags.filter((tag) => current_tags.has(tag_to_slug(tag))).length;
			const same_category_score = post.data.category === current_post.data.category ? 2 : 0;
			return { post, score: shared_tag_count * 3 + same_category_score };
		})
		.filter((item) => item.score > 0)
		.sort((a, b) => b.score - a.score || b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf())
		.slice(0, max_count)
		.map((item) => item.post);
}

// 같은 카테고리 안에서 이전 글(더 오래된 글)과 다음 글(더 최신 글)
export function get_adjacent_posts(current_post: BlogPostEntry, posts: BlogPostEntry[]) {
	const same_category_posts = posts.filter((post) => post.data.category === current_post.data.category);
	const current_index = same_category_posts.findIndex((post) => post.id === current_post.id);
	return {
		newer_post: current_index > 0 ? same_category_posts[current_index - 1] : undefined,
		older_post: current_index >= 0 ? same_category_posts[current_index + 1] : undefined,
	};
}
