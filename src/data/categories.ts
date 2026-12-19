// 블로그 카테고리 정의 (최대 7개 원칙, docs/10_content_structure.md)
// slug는 주소에 쓰이므로 한 번 정하면 바꾸지 않는다.

export const CATEGORY_LIST = [
	{
		slug: 'ai-tools',
		name: 'AI 도구',
		description: 'Claude, Gemini, ChatGPT, AI 코딩 에이전트를 직접 써 본 사용법과 실사용기, 비교를 정리합니다.',
	},
	{
		slug: 'ai-workflow',
		name: 'AI 활용',
		description: '업무, 공부, 글쓰기에 AI를 쓰는 구체적인 방법과 프롬프트, 자동화 사례를 소개합니다.',
	},
	{
		slug: 'ai-literacy',
		name: 'AI 리터러시',
		description: 'AI를 이해하고, 결과를 검증하고, 안전하게 쓰기 위한 개념과 습관을 다룹니다.',
	},
	{
		slug: 'it-tech',
		name: 'IT 기술',
		description: '개발 환경, 웹, 블로그 구축, GitHub, 클라우드 등 AI와 함께 알아 두면 좋은 기술을 정리합니다.',
	},
] as const;

export type CategorySlug = (typeof CATEGORY_LIST)[number]['slug'];

// content.config.ts의 z.enum에 넘길 slug 목록
export const CATEGORY_SLUGS = CATEGORY_LIST.map((category) => category.slug) as [CategorySlug, ...CategorySlug[]];

export function get_category(category_slug: string) {
	return CATEGORY_LIST.find((category) => category.slug === category_slug);
}
