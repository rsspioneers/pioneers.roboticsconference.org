# Maintaining the RSS Pioneers website

This file is a handoff brief for an AI coding agent (or a new publicity chair) working in this
repository. It says what the site is, which files change at which point in the year, and what to ask
the human before editing.

## How to work in this repository

You are helping the publicity chair keep the RSS Pioneers website current. Follow these rules.

1. **Ask before you write facts.** Dates, names, affiliations, links, email addresses and eligibility
   rules come from the organizing committee. If the human has not given you a value, ask for it. Never
   guess, and never carry a value over from a previous year without confirming it.
2. **Start each session by asking which update this is.** Offer the list under "Updates through the
   year" below, then ask the questions listed for that update, a few at a time.
3. **If a value is not known yet, leave the existing "to be announced" wording** or write a clearly
   marked placeholder in square brackets, and list every placeholder you left in your summary.
4. **Show the change before finishing.** Summarize which files changed and what the visitor will see.
   Run the site (see "Checking your work") if you can.
5. **Keep the site plugin-free.** It is built by GitHub Pages, which runs Jekyll without custom plugins.
   Use only standard Liquid and the includes that already exist.
6. **Do not publish personal details without consent.** Only show an email address, photo or personal
   link for someone if the human confirms that person agreed.
7. **Keep email addresses protected.** Write them with the `email.html` include, never as plain text
   or a `mailto:` link.
8. **Do not restyle the site unless asked.** Content updates should not touch `assets/css/site.css`,
   `_layouts/` or `_includes/`.

## What the site is

A Jekyll site with seven pages and one page per Pioneer.

| Page | Source file | What it holds |
| --- | --- | --- |
| Home | `index.md` | Intro, About, dates, social links |
| Program | `program.md` | Venue, speakers, schedule |
| Pioneers | `pioneers.html` | Grid of the cohort, built from `_pioneers/` |
| A Pioneer's page | `_pioneers/<firstname-lastname>.md` | One file per Pioneer |
| Organizers | `organizers.html` | Built from `_data/organizers.yml` |
| Apply | `apply.md` | Call for participation |
| FAQ | `faq.md` | Questions and answers |
| Archive | `archive.html` | Built from `_data/archive.yml` |

Shared settings are in `_config.yml`. Dates are in `_data/dates.yml`. Navigation is in `_data/nav.yml`.

In the Markdown pages, each `## Heading` starts a section. The Greek letter and rule above it are added
automatically, so never type them. Text at the top of each file between the `---` lines (the front
matter) sets the page title, the small line above it (`kicker`), the intro sentence (`lead`), the line
drawing (`art`) and any buttons.

## Updates through the year

### 1. Applications open

Ask:
- What is the OpenReview submission link?
- Is the endorsement form link still the same?
- Have any dates changed since they were announced?

Edit:
- `apply.md`: set `openreview_url` in the front matter. The Submission section switches from
  "the link will be posted" to a real link automatically.
- `apply.md` and `faq.md`: `endorsement_form` in the front matter, if it changed.
- `_data/dates.yml`, plus the dates written out in `apply.md` (the `lead` line and the Senior
  researcher endorsement, Evaluation and Submission sections), if any date changed.

### 2. Organizers confirmed or changed

Ask, for each person:
- Name as it should appear, role (which chair), position, affiliation.
- Website link, if any.
- Do they want their email on the site? If yes, which address?
- Is there a headshot? What is the file name?

Edit:
- `_data/organizers.yml`: people are grouped by role. Add a new group for a new chair type.
- Put headshots in `assets/img/organizers/` and set `photo:` to the file name.
- `organizers.html`: remove the line "The full organizing committee will be listed here soon." once
  the list is complete.

### 3. Results announced: adding the cohort

Ask:
- Can you share the list of accepted Pioneers (a spreadsheet or CSV is ideal) with, for each: name,
  affiliation, research statement title, research theme?
- Which of these does each Pioneer have, and have they agreed to publish them: headshot, research
  statement PDF, personal website, LinkedIn, short video?
- What are the research themes this year? (They become the filter buttons. Keep to about five to eight.)

Edit:
- Create one file per Pioneer in `_pioneers/`, copied from `_pioneers/example-pioneer.md`, named
  `firstname-lastname.md` in lower case with no accents. Remove the `published: false` line.
  `title`, `sort_name` ("Lastname, Firstname"), `affiliation`, `theme` and `statement_title` are needed;
  delete any optional line that has no value.
- Headshots go in `assets/img/pioneers/` (square, about 800 by 800 pixels). PDFs go in
  `assets/statements/`.
- `pioneers.html` needs no edit. It shows the grid as soon as one Pioneer file is published.
- Check that every `theme` is spelled identically across files, or the filter will show duplicates.

### 4. Program confirmed

Ask:
- Venue name, building and room.
- Speakers and panelists, with their roles (keynote, invited talk, panel) and affiliations.
- Is there a schedule to link to or to write out?
- Lightning talk groups and poster slots for each Pioneer, if these are assigned.

Edit:
- `program.md`: update `lead`, and add sections such as `## Invited speakers`, `## Schedule`,
  `## Lightning talks`.
- `_pioneers/*.md`: set `lightning_group` and `poster` for each Pioneer.
- `index.md`: optionally add a `## Invited speakers` section.

### 5. Sponsors confirmed

Ask:
- Sponsor names, logo files, links, and any tier names.

Edit:
- There is no sponsors section yet. Add `## Sponsors` to `index.md` with the logos (put image files in
  `assets/img/sponsors/`). Ask the human before adding new styles for it.

### 6. After the workshop

Ask:
- Final numbers: how many Pioneers attended, how many speakers and panelists, and was it in person,
  hybrid or virtual?

Edit:
- Nothing has to change on the live pages. The archive row for this edition is added during the next
  rollover (below), using these numbers, so record them now.

### 7. Rolling over to a new edition (once a year)

Ask:
- Which edition is this (year and ordinal, for example "eleventh")?
- City, country and, if known, venue and workshop date.
- The four application dates: opens, due, reviews due, results.
- Who are the new organizers?
- Did the call for participation or FAQ change (eligibility, materials, evaluation, endorsement)?
  Ask for the committee's notes and walk through them section by section.
- Last edition's final numbers and the address of its site, for the archive.
- Should last year's Pioneer pages stay online or be removed?
- Is the visual theme changing for the new host city (accent color, line drawings)?

Edit, in this order:
1. `_config.yml`: `edition`, `description`, `location`, `workshop_date`.
2. `_data/dates.yml`: all five dates.
3. `index.md`: `kicker` (place and date); in About, the ordinal ("This is the tenth...") and the range
   ("The first through ninth... from 2018 to 2026").
4. `apply.md`: every written-out date (the `lead`, the endorsement deadline, "reviews are due",
   the Submission section); reset `openreview_url` to `""`; update `endorsement_form`; apply any
   rule changes.
5. `faq.md`: `endorsement_form`, and any changed answers.
6. `program.md`: `kicker` (date) and `lead`; remove last year's speakers and schedule.
7. `pioneers.html`: the `kicker` ("The 2027 cohort") and the announcement sentence with the results date.
8. `organizers.html`: the `kicker` ("RSS Pioneers 2027"). `_data/organizers.yml`: replace with the new
   committee.
9. `_data/archive.yml`: add last edition as a new first row. `archive.html`: update the year range in
   the `kicker`.
10. `_pioneers/`: remove or archive last year's files, so the Pioneers page returns to "to be
    announced". Keep `example-pioneer.md`.
11. Search the whole repository for last year's number and the old city name to catch anything missed.

If the theme changes with the host city, that is a design task: the colors are the variables at the
top of `assets/css/site.css`, and the drawings are SVG files in `_includes/art/`, chosen per page with
`art:` in the front matter. Confirm the direction with the human before changing either.

## Checking your work

    bundle install
    bundle exec jekyll serve

Then open http://localhost:4000 and check every page you touched, at a wide and a narrow window width.
If Ruby is not available, say so and describe what you could not check.

Before finishing, confirm:
- No square-bracket placeholders remain, except ones you have listed for the human.
- Every date appears the same way everywhere it is mentioned.
- The year and city in `_config.yml` match the pages.
- New links open, and new images and PDFs exist at the paths you wrote.

## Things that are easy to get wrong

- **YAML and colons.** A value containing a colon must be in quotes, for example
  `lead: "Held with Robotics: Science and Systems."`
- **Sort order.** The Pioneers grid sorts by `sort_name`. A file without it can break the build.
- **Sub-path hosting.** Internal links use the `relative_url` filter so the site works under a
  sub-path. Write new internal links the same way: `{{ '/apply/' | relative_url }}`.
- **This file and `README.md` are not part of the site.** Both must stay in the `exclude` list in
  `_config.yml`.
