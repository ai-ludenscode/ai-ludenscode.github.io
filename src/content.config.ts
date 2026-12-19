import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './data/categories';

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
			// 카테고리 (필수, src/data/categories.ts 목록 중 하나)
			category: z.enum(CATEGORY_SLUGS),
			// 분류용 태그 (첫 번째는 핵심 키워드)
			tags: z.array(z.string()).default([]),
			// 연재 묶음 (시리즈 페이지는 나중에 구현)
			series: z.string().optional(),
			// 홈 추천 글 (나중에 구현)
			featured: z.boolean().default(false),
			// true면 배포 빌드에서 제외 (로컬 미리보기에서는 보임)
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
