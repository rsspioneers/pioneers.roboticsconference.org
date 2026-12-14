# RSS Pioneers website (PUBLIC)

This repository is public: everything committed here is world-readable, including files the
site does not build. The MIT license is intended for the code, not the photographs.

Source for the RSS Pioneers site, built with [Jekyll](https://jekyllrb.com). The header, footer and page
layout live in one place each, and content is kept in Markdown and small data files.

## Run it locally

You need Ruby (3.x) with developer extensions, libSSL, and Bundler.
On Ubuntu 26.04, this can be installed with:
```
  sudo apt install ruby ruby-dev libssl-dev
  gem install bundler
```

Once installed, run with:

    bundle install
    bundle exec jekyll serve

Then open http://localhost:4000. The site rebuilds when you save a file.

## Publish with GitHub Pages

Push this folder to a GitHub repository, then in the repository go to Settings > Pages and choose
"Deploy from a branch" with the `main` branch and the `/ (root)` folder. GitHub builds the site for you;
there are no plugins to install.

- For a custom domain, add a file named `CNAME` containing the domain, and set `url` in `_config.yml`.
- If the site is served from a sub-path (for example `username.github.io/pioneers`), set `baseurl: "/pioneers"`.

## Where things are

| To change | Edit |
| --- | --- |
| Dates on the home page | `_data/dates.yml` |
| Organizers, grouped by chair type | `_data/organizers.yml` |
| Past editions | `_data/archive.yml` |
| Navigation links | `_data/nav.yml` |
| Home, Program, Apply, FAQ text | `index.md`, `program.md`, `apply.md`, `faq.md` |
| Social links, edition year | `_config.yml` |
| Colors and fonts | the variables at the top of `assets/css/site.css` |
| Header and footer | `_includes/header.html`, `_includes/footer.html` |

In the Markdown pages, every `## Heading` starts a new section. The Greek letter, rule and key pattern
above each section are added automatically, in order.

The OpenReview link goes in the `openreview_url` line at the top of `apply.md`.

## Adding the Pioneers

Each Pioneer is one Markdown file in `_pioneers/`. Copy `_pioneers/example-pioneer.md`, rename it to
`firstname-lastname.md`, fill in the fields and delete the `published: false` line. The file becomes the
page `/pioneers/firstname-lastname/`, and the Pioneers page lists everyone alphabetically by `sort_name`
with a filter for each `theme`. Until there is at least one published file, the Pioneers page says the
cohort will be announced.

- Photos go in `assets/img/pioneers/` and are shown as round, black-and-white "coin" portraits.
  Square images of about 800 by 800 pixels work best.
- Research statement PDFs go in `assets/statements/`.

## Organizers

`_data/organizers.yml` is a list of groups (General Chairs, Publicity Chairs, and so on), each with its
people. Only `name` is required. Add `photo`, `website`, `position`, `affiliation` or `email` as available.
Photos go in `assets/img/organizers/`.

## Email addresses

Addresses are written with `{% include email.html address="name@example.edu" %}`. The page shows the real
address, but the HTML contains extra decoy text that is hidden with CSS, which defeats most address
harvesters. Addresses are deliberately not clickable `mailto:` links.

## Line art

The drawings are SVG files in `_includes/art/`. A page picks one with `art: temple` (or `column`,
`theatre`, `olive`, `wreath`, `owl`, `amphora`, `gears`) in its front matter. They take their color from
`--accent` and are hidden on narrow screens.
