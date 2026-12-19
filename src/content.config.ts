import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// src/content/blog/ 폴더의 Markdown, MDX 파일을 불러온다
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// frontmatter 형식 검사 (studio가 만드는 글도 이 형식을 따라야 함)
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// 대표 이미지 설명 (이미지 검색, 접근성용. 대표 이미지가 있으면 반드시 작성)
			heroAlt: z.string().optional(),
			// 분류용 태그
			tags: z.array(z.string()).default([]),
			// true면 목록, 글 페이지, RSS, 사이트맵에서 모두 제외
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
