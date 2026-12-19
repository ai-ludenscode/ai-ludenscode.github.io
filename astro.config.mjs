// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// 블로그 주소 (GitHub Pages 개인 도메인이라 base 설정은 필요 없음)
	site: 'https://ai.ludenscode.com',
	integrations: [
		mdx(),
		// 태그 페이지(얕은 페이지가 많음)와 검색 페이지는 사이트맵에서 제외
		sitemap({ filter: (page_url) => !page_url.includes('/tags/') && !page_url.includes('/search/') }),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			// Atkinson에는 한글 글꼴이 없으므로 한글은 시스템 글꼴로 표시
			fallbacks: ['Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
