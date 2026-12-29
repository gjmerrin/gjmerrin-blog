# gabrieljmerrin.rbind.io

Personal academic website of Gabriel J. Merrin, Syracuse University. Built with
[Hugo](https://gohugo.io/) and published by Netlify whenever `master` changes on GitHub.
The site has its own small set of templates and does not use an outside theme.

## Where things are

| To change... | Edit... |
|---|---|
| Publications, chapters, briefs, software | `data/publications.json` |
| Research areas | `data/research.yaml` |
| Grants | `data/grants.yaml` (add `current: true` to show one on the home and lab pages) |
| Appointments, education, awards, service, partners, media | `data/career.yaml` |
| Courses | `data/teaching.yaml` |
| Biography | `content/about.md` |
| Email, profile links, menu | `config.toml` |
| CV download | replace `static/files/cv.pdf` |
| Page wording and layout | `layouts/` |
| Colors and type | `static/css/site.css` |

## Add a publication

Copy an entry in `data/publications.json`, paste it at the top of `articles`, and edit it.
`html` is the APA reference without the link, `url` is the DOI link, `student` marks a
student-led article, and `topics` must use the topic names that already appear in the file.
Article counts on the site update on their own.

## Preview and publish

Run `hugo server` and open <http://localhost:1313>. Netlify uses the Hugo version in
`netlify.toml`. Merge a branch into `master` to publish it.

`static/_redirects` sends links from the previous version of the site to the new pages.
The previous design is in the git history, before the `website-redesign` branch.
