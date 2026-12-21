# jbacaob.github.io

Source for [jbacaob.com](https://www.jbacaob.com/), the personal academic website of Jafet Baca, a Ph.D. Candidate in Economics at Emory University. The site hosts his research, teaching materials, CV, and blog.

Built with [Astro](https://astro.build/) using the [Astro Scholar](https://github.com/shravanngoswamii/astro-scholar) template.

## Local preview

On Windows, double-click `Preview site.cmd`. Otherwise, with Node.js 24:

```console
$ npm ci
$ npm run build
$ npm run preview
```

## Where to edit

| What | File |
|---|---|
| Papers, abstracts and links | `src/data/publications.bib` |
| Coauthor websites | `src/data/coauthors.json` |
| Homepage text | `src/pages/index.astro` |
| Teaching, Resources | `src/pages/teaching.md`, `src/pages/resources.md` |
| Blog posts | `src/content/blog/` (the file name becomes the address: `/posts/<name>/`) |
| Name, contact details, social links | `src/consts.ts` |
| CV and other PDFs | `public/assets/pdf/` |

To give a post a picture at the top, add a line such as `banner: /assets/img/blog1/F1.svg` to its header. Without it, the post opens with its title.

In posts, write math as `$x$` inline, or between two lines containing only `$$` for display equations.

## Publishing

Every push to `main` builds, checks and publishes the site through GitHub Actions.

## License

The template is published under the [MIT](LICENSE) License.
