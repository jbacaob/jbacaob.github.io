// @ts-check

import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.jbacaob.com',
	// Addresses from the previous site that moved
	redirects: {
		'/blog/blog-post-1': '/posts/egmo2021p4/',
		'/blog/page2': '/blog/2/',
		'/categories': '/tags/',
		'/categories/computational-macroeconomics': '/tags/macroeconomics/',
		'/categories/econometrics': '/tags/econometrics/',
		'/categories/inequalities': '/tags/inequality/',
		'/categories/mo-blogs': '/tags/problem-solving/',
	},
	integrations: [
		mdx(),
		sitemap()
	],
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
		},
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex],
		}),
	},
	build: {
		inlineStylesheets: 'always',
	},
});
