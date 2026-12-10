# Dr Louis Chen — research portfolio

Jekyll source for [louisanity.github.io](https://louisanity.github.io/), built on Academic Pages. The portfolio connects a research programme in distributed quantum computing, quantum AI and quantum–HPC with publications, projects, teaching and collaborative activities.

## Content structure

| Website area | Source |
| --- | --- |
| Homepage and shared research identity | `_pages/about.md`, `_data/academic.yml` |
| Research overview and six programme/theme pages | `_pages/Research.html`, `_Research/` |
| Publication archive | `_publications/`, `_pages/publications.html` |
| Selected scientific contributions | `_data/selected_publications.yml`, `_includes/selected-publications.html` |
| Projects and research software | `_data/projects.yml`, `_pages/projects.html` |
| Collaborations and mentorship | `_pages/collaborations.html` |
| Teaching overview and activity records | `_pages/teaching.html`, `_teaching/` |
| Academic CV | `_pages/cv.md`, `_data/academic_cv.yml`, shared appointments/projects/teaching data |
| Conference and research presentations | `_pages/talks.html`, `_talks/`, `_data/talk_locations.yml` |
| Navigation | `_data/navigation.yml` |
| Shared portfolio layout and styles | `_layouts/portfolio.html`, `assets/css/academic-portfolio.css` |
| Bibliography-specific styles | `assets/css/publications.css` |

The original research and publication permalinks are preserved. `/cv-json/` redirects to the maintained CV. The legacy `_data/cv.json` is an unused template; it must not be used for the public CV. Template demonstration posts and the Markdown demonstration pages are unpublished.

## Local development

Install Ruby and Bundler, then run:

```bash
bundle install
bundle exec jekyll serve
```

To build the production HTML:

```bash
bundle exec jekyll build
```

The generated website is written to `_site/`. GitHub Pages uses the repository's existing publishing configuration; a feature branch or pull request does not by itself publish the changes.

If editing the existing navigation or theme JavaScript, rebuild its checked-in bundle:

```bash
npm install
npm run build:js
```

`assets/js/portfolio.js` provides the optional print control on the CV. The content remains available without it.

## Maintaining content

- Update appointment titles in `_data/academic.yml`. Keep current appointments distinct from previous experience.
- Add verified projects to `_data/projects.yml`. Optional `role` and `award_reference` fields are displayed only when supplied. State individual funding roles and shares explicitly; do not infer PI status from participation.
- Keep full publication metadata in `_publications/`. Use `category: preprints` and `status: preprint` for preprints; `status: accepted` is supported for accepted work awaiting final details.
- Select a publication by its exact `permalink` in `_data/selected_publications.yml`. Titles, venues, years and links are taken from the publication record, avoiding duplicate bibliographic text.
- Record teaching roles precisely (lecturer, guest lecturer or invited lecturer), and separate intended learning objectives from measured outcomes.
- Keep prospective research plans explicitly prospective. Add named group members, formal supervision or funded vacancies only when the details are confirmed and appropriate to publish.
- The Google Scholar workflow maintains `_data/scholar.yml`. The publications page renders its saved snapshot date and available years; no annual template edit is required.

See `docs/faculty-portfolio-review.md` for the editorial rationale and factual items to confirm before publishing this revision.
