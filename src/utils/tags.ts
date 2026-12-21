// "problem solving" -> "problem-solving", matching the tag addresses of the previous site
export const tagSlug = (tag: string) =>
	tag.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
