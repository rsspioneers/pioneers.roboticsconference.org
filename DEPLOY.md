# Pushing and deploying the RSS Pioneers site

Written on December 10, 2026, after reading the public repository
`github.com/rsspioneers/pioneers.roboticsconference.org`. Nothing was pushed.

## What is in the repository today

Two commits on `main`, four files:

| File | What it is |
| --- | --- |
| `.github/workflows/jekyll-gh-pages.yml` | The deploy workflow. Leave it alone. |
| `README.md` | Two lines: the repository name and "RSS Pioneers Website (PUBLIC)". |
| `LICENSE` | MIT, copyright rsspioneers. |
| `.gitignore` | A standard Jekyll ignore list (`_site/`, `.jekyll-cache/`, `vendor/`, and so on). |

## How deployment works

- Every push to `main` runs the workflow. It can also be run by hand from the Actions tab.
- It builds with GitHub's standard Jekyll builder (`actions/jekyll-build-pages`), the same Jekyll and
  plugin set as classic GitHub Pages. The site uses no custom plugins, so it is compatible.
- It then publishes the result to GitHub Pages.

So: **pushing to `main` is deploying.** There is no separate publish step and no staging copy.

## Before the first push

### 1. Decide what must not be public yet

The repository is public, so everything committed is readable by anyone, including files Jekyll does
not build.

- **The full call for participation.** `published: false` hides `apply-full.md` from the website, but
  the file itself would still be readable on GitHub. If the call should stay private until December 14,
  keep `apply-full.md` out of the repository until then (leave it on your laptop, uncommitted).
- **Email addresses.** The website shows them with harvester protection, but `_data/organizers.yml`
  holds them as plain text, and that file is public on GitHub. The two General Chairs' addresses are in
  there now. Confirm they are comfortable with that.
- **The FAQ** describes the endorsement and links to the endorsement form. Decide whether that goes up
  now or with the call.
- **Headshots.** Only commit photos people have agreed to publish. Note the repository's MIT license
  would nominally cover them too; the committee may want to say in the README that the license applies
  to the code only.

### 2. Fix the address settings in `_config.yml`

Until the custom domain is connected, GitHub serves the site at

    https://rsspioneers.github.io/pioneers.roboticsconference.org/

which is under a sub-path. Once the domain is connected it moves to

    https://pioneers.roboticsconference.org/

with no sub-path. The site's internal links depend on `baseurl` matching whichever is live.

**Recommended:** delete these two lines from `_config.yml`:

    url: ""
    baseurl: ""

When they are absent, GitHub's builder is expected to fill them in to match wherever the site is
actually served, so the same code works before and after the domain switch. This relies on GitHub's
metadata plugin and has not been tested on this repository, so check it on the first deploy (step 6).
Local `jekyll serve` still works with the lines removed.

**Fallback if styles or links are broken after the first deploy:** set the values by hand.

- While on the github.io address:

      url: "https://rsspioneers.github.io"
      baseurl: "/pioneers.roboticsconference.org"

- After the custom domain is live:

      url: "https://pioneers.roboticsconference.org"
      baseurl: ""

### 3. Check Pages is set to use the workflow

In the repository: Settings > Pages > Build and deployment > Source should say **GitHub Actions**.
If it says "Deploy from a branch", change it. Ethan set up the repository, so this is probably done,
but a first deploy fails without it.

### 4. Keep the files that are already there

Your project has its own `README.md` and `.gitignore`, and so does the repository.

- `.github/`: do not replace or delete.
- `LICENSE`: keep.
- `.gitignore`: keep the repository's version. Add a line `Gemfile.lock` if you do not want to commit it.
- `README.md`: use the project's README, and keep the "(PUBLIC)" reminder at the top.

Also add the helper documents to the `exclude` line in `_config.yml` so they are not published as pages:

    exclude: [README.md, AGENTS.md, DEPLOY.md, LICENSE, Gemfile, Gemfile.lock, vendor]

## Pushing, step by step

Accept the invitation to the `rsspioneers` organization first (check your email or github.com/notifications).

    # 1. Get the repository
    git clone https://github.com/rsspioneers/pioneers.roboticsconference.org.git
    cd pioneers.roboticsconference.org

    # 2. Work on a branch, not on main, so nothing deploys yet
    git checkout -b initial-site

    # 3. Copy the site in, without overwriting the repository's own files
    rsync -av --exclude '.git' --exclude '.gitignore' --exclude '_site' --exclude 'vendor' \
          --exclude '.jekyll-cache' --exclude 'Gemfile.lock' --exclude 'apply-full.md' \
          ~/Downloads/rss-pioneers-jekyll/ ./

    # 4. Look at exactly what will become public
    git status
    git add -A
    git diff --cached --stat

    # 5. Commit and push the branch
    git commit -m "Add RSS Pioneers 2027 site"
    git push -u origin initial-site

Pushing the branch does **not** deploy. Open a pull request on GitHub from `initial-site` into `main`,
have a chair look it over, and merge. The merge is the push to `main`, and that triggers the deploy.

If the committee prefers no review step, replace steps 2 and 5 with a direct `git push origin main`.

## After merging

6. **Watch the deploy.** Repository > Actions. The run "Deploy Jekyll with GitHub Pages dependencies
   preinstalled" should go green in one to two minutes. If the build step fails, open it and read the
   log; a Jekyll error names the file and line.
7. **Check the live site.** Open the address shown in the deploy step. Click through every page, and
   check that the styling loaded and that nav links stay inside the site. Unstyled pages or links that
   jump to a 404 mean the `baseurl` fallback in step 2 is needed.
8. **Check on a phone** as well as a laptop.

## Connecting the custom domain (Ethan, after DNS is updated)

- In Settings > Pages > Custom domain, enter `pioneers.roboticsconference.org` and save, then tick
  "Enforce HTTPS" once it becomes available.
- With an Actions-based deploy the domain is stored in the repository settings. A `CNAME` file in the
  repository is not needed.
- DNS side (Dylan): a `CNAME` record for `pioneers` pointing to `rsspioneers.github.io`.
- After the switch, re-check the live site as in step 7. If you used the fallback values in step 2,
  change them to the custom-domain values and push.

## Everyday updates afterwards

    git pull
    git checkout -b update-organizers      # any short name
    # edit files
    git add -A && git commit -m "Add organizers" && git push -u origin update-organizers

Then open a pull request and merge it. Every merge to `main` redeploys the site within a couple of minutes.

## Not verified

- The site has been rendered with a stand-in tool, not with Jekyll itself. The first real build is the
  one GitHub runs, or `bundle exec jekyll serve` on your laptop.
- The automatic `url` / `baseurl` behavior described in step 2.
- The repository's Pages settings and your access level, neither of which is visible from outside.
