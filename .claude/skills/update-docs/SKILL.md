---
name: update-docs
description: Update this documentation (English and Japanese) to match recent changes in the No-man's folly application, and open a pull request. Use when asked to update, refresh or sync the docs with the app.
---

# Update the docs from recent app changes

Compare what changed in the application (https://github.com/miyanokomiya/no-mans-folly) with this repository, and open one pull request if the docs need updating.

`.claude/skills/update-docs/last-reviewed-commit` holds the full SHA of the last app commit the docs were reviewed against.

If the user names a feature, a commit or a range, cover only that, and leave `last-reviewed-commit` as it is.

## 1. Find what changed

1. Fetch `main` of this repository. If a pull request from an earlier run is still open, continue on its branch and keep every commit already there. Otherwise start a new branch from `origin/main`. Don't touch uncommitted work of the user.
2. Clone the app into a temporary directory outside this repository, so a checkout the user is working in stays as it is:
   ```sh
   APP="$(mktemp -d)/no-mans-folly"
   git clone https://github.com/miyanokomiya/no-mans-folly.git "$APP"
   ```
   Shell variables may not survive between commands, so note the path.
3. List the commits to review, from the root of this repository on the branch chosen above:
   ```sh
   git -C "$APP" log --reverse --oneline "$(cat .claude/skills/update-docs/last-reviewed-commit)..origin/main"
   ```
   If git doesn't know that commit, ask the user where to start.

## 2. Pick what matters

Read the diffs, not only the commit messages. Keep what a user of the app would notice: new or changed features, shapes, line heads, settings, shortcuts and menu labels, and removed behaviour. Skip refactors, tests, dependency bumps and internal fixes.

Check each item against the current pages. If nothing needs documenting, change nothing, tell the user which app commit you reviewed up to, and stop. The next run will go over the same commits again, which is fine.

## 3. Update the pages

- Change the English page in `src/` and its Japanese counterpart in `src/ja/` together.
- Take UI labels in both languages from `src/i18n/index.ts` in the app. Don't translate them yourself.
- Match the style of the existing pages.
- Add a new page to both sidebars in `.vitepress/config.ts`. Keep the URLs of existing pages.
- Try the changed features in the app (`pnpm install`, then `pnpm dev` in the clone). Take screenshots for `src/assets` where a picture is new or now wrong. If you can't run the app or a browser, write from the source and keep track of which items weren't tried.

## 4. Check

- `pnpm install`, then `pnpm docs:build` must pass in this repository.
- Look at the changed pages in both languages with `pnpm docs:dev`, if a browser is available.

## 5. Open the pull request

1. Write the full SHA of the app commit you reviewed up to into `last-reviewed-commit`, in the same pull request:
   ```sh
   git -C "$APP" rev-parse origin/main > .claude/skills/update-docs/last-reviewed-commit
   ```
2. Open a pull request against `main`, or update the one that is already open. In the description, list what changed in the docs with the app commits behind it, and which items were written from the source without trying them.
3. Never merge it or push to `main`. Pushing to `main` publishes the site, so that is the user's decision.
4. Don't change the app repository. If you find a bug in the app, tell the user.

Finish with the pull request link and a short summary.
