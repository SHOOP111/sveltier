// The skills repo, as the landing page and the Agent skills page show it.

export const SKILLS_REPO = 'https://github.com/sveltier/skills';
export const SKILLS_INSTALL = 'npx skills add sveltier/skills';

/** The same settings page in each design language, built from its tokens alone. */
export const LANGUAGES = [
	{ id: 'monolith', name: 'Monolith', image: 'skills/language-monolith.webp' },
	{ id: 'heritage', name: 'Heritage', image: 'skills/language-heritage.webp' },
	{ id: 'aurora', name: 'Aurora', image: 'skills/language-aurora.webp' },
	{ id: 'maison', name: 'Maison', image: 'skills/language-maison.webp' },
	{ id: 'milano', name: 'Milano', image: 'skills/language-milano.webp' }
] as const;
