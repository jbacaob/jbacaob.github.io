import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "../utils/generateOgImage";
import { SITE_TITLE, SITE_ROLE } from "../consts";

export async function getStaticPaths() {
    const posts = await getCollection('blog');

    // Base static pages
    const staticPages = [
        { params: { route: 'og' }, props: { title: SITE_TITLE, subtitle: SITE_ROLE } },
        { params: { route: 'research' }, props: { title: 'Research', subtitle: SITE_TITLE } },
        { params: { route: 'teaching' }, props: { title: 'Teaching', subtitle: SITE_TITLE } },
        { params: { route: 'resources' }, props: { title: 'Resources', subtitle: SITE_TITLE } },
        { params: { route: 'cv' }, props: { title: 'Curriculum Vitae', subtitle: SITE_TITLE } },
        { params: { route: 'blog' }, props: { title: 'Blog', subtitle: SITE_TITLE } },
    ];

    // Dynamic blog posts
    const blogPages = posts.map((post) => ({
        params: { route: `posts/${post.id}` },
        props: { title: post.data.title, subtitle: 'Blog Post' },
    }));

    return [...staticPages, ...blogPages];
}

export const GET: APIRoute = async ({ props }) => {
    const safeTitle = (props.title as string).replace(/&/g, 'and');
    return new Response(await generateOgImage(safeTitle, props.subtitle as string), {
        headers: { "Content-Type": "image/png" },
    });
};
