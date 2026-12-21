import bibFileRaw from '../data/publications.bib?raw';
import coauthorLinks from '../data/coauthors.json';

export interface Paper {
	type: string;
	key: string;
	fields: Record<string, string>;
	coauthors: { name: string; href?: string }[];
}

const SELF = 'Jafet Baca';
const links = coauthorLinks as Record<string, string>;

function parse(input: string): Paper[] {
	const papers: Paper[] = [];
	const clean = input.replace(/^%.*$/gm, '');
	const raw = clean.split(/^@(\w+)\s*\{/gm).slice(1);
	for (let i = 0; i < raw.length; i += 2) {
		const body = raw[i + 1] ?? '';
		const key = body.match(/^\s*([^,]+),/)?.[1].trim() ?? 'unknown';
		const fields: Record<string, string> = {};
		for (const m of body.matchAll(/^\s*(\w+)\s*=\s*\{((?:[^{}]|\{[^{}]*\})*)\}/gm)) {
			fields[m[1].toLowerCase()] = m[2].replace(/\s+/g, ' ').trim();
		}
		const coauthors = (fields.author ?? '')
			.split(/\s+and\s+/)
			.map((a) => a.split(',').map((s) => s.trim()).reverse().join(' '))
			.filter((name) => name && name !== SELF)
			.map((name) => ({ name, href: links[name] }));
		papers.push({ type: raw[i].trim().toLowerCase(), key, fields, coauthors });
	}
	return papers;
}

export const papers = parse(bibFileRaw);

// Only standard fields go in the citation that visitors copy
const CITE_FIELDS = ['title', 'author', 'journal', 'institution', 'type', 'volume', 'number', 'pages', 'year', 'doi'];

export const citation = (p: Paper) => {
	const rows = CITE_FIELDS.filter((f) => p.fields[f]).map((f) => `  ${f}={${p.fields[f]}}`);
	if (p.type === 'unpublished') rows.push('  note={Working paper}');
	return `@${p.type}{${p.key},\n${rows.join(',\n')}\n}`;
};
