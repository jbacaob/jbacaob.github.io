// Checks the built site in dist/: internal links, images, and equations. Run with: npm run check
import fs from 'node:fs';
import path from 'node:path';

const files = new Set(
	fs.readdirSync('dist', { recursive: true, withFileTypes: true })
		.filter((e) => e.isFile())
		.map((e) => '/' + path.relative('dist', path.join(e.parentPath, e.name)).replaceAll('\\', '/')),
);
const exists = (u) => {
	const p = decodeURIComponent(u.split(/[#?]/)[0]);
	return files.has(p) || files.has(p.replace(/\/?$/, '/index.html'));
};

const problems = new Set();
const pages = [...files].filter((f) => f.endsWith('.html'));
for (const page of pages) {
	const html = fs.readFileSync(path.join('dist', page), 'utf8');
	for (const [, u] of html.matchAll(/(?:href|src|data)="(\/(?!\/)[^"]*)"/g)) {
		if (!exists(u.replaceAll('&amp;', '&'))) problems.add(`${page}: broken link ${u}`);
	}
	if (html.includes('katex-error')) problems.add(`${page}: an equation could not be displayed`);
}
if (problems.size) {
	console.error([...problems].join('\n'));
	process.exit(1);
}
console.log(`${pages.length} pages checked, no problems.`);
