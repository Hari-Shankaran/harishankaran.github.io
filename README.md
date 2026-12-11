# investing notes site

Plain HTML + one stylesheet + one script. No build step, nothing to install.

## Upload it to GitHub (replaces the old site at harishankaran.com)

1. Unzip `investing-site.zip` and open the `investing` folder.
2. Go to https://github.com/Hari-Shankaran/harishankaran.github.io
3. Click **Add file → Upload files**.
4. Select everything INSIDE the `investing` folder and drag it in (use Chrome).
5. **Commit changes**. Wait 2 minutes, then open https://harishankaran.com
Don't delete the `CNAME` file in the repo: it's what connects harishankaran.com.

## Editing later

On GitHub, open any file → pencil icon (top right of the file) → edit → **Commit changes**.
The live site updates within a minute or two. Or edit locally in your code editor and drag the
changed files in again with **Add file → Upload files** (same names overwrite).

- Book: add a `<li>` line under the right category in `books.html`.
  Wrap the title in `<b>...</b>` once you've read it. The counts update themselves.
- Podcast episode: open `podcasts.js`, copy one `{ ... }` block to the top of the list and edit it.
  Paste the apple podcasts episode link as `url` (in the apple podcasts app: ••• → share → copy link).
  Stats, show filters and the month-by-month diary build themselves. A new show gets its own filter.
- Podcast cover art loads automatically from Apple, using the show id in each episode's
  apple podcasts link. It only appears on the live site (not when you open the files from
  your computer). To use your own image for a show, save it in `art/` and add it to `ART`
  at the top of `podcasts.js`.

## Changing the look

All of it is in `style.css`. Font is Inter (same family as carrawu.com).

## Moving to its own domain later

Create a new repo, upload the *contents* of `investing/` to it, then in that repo:
Settings → Pages → deploy from `main` / root, and set the new domain under Custom domain
(add the DNS records GitHub shows you). Then delete the `investing` folder from the old repo.
All links are relative, so nothing in the site needs to change.
