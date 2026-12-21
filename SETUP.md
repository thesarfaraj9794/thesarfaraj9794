# Sarfaraz Alam – teal 3D profile

## Upload to GitHub

1. Back up your existing public profile repository: https://github.com/thesarfaraj9794/thesarfaraj9794
2. Extract this ZIP. Copy **all its contents** to the repository root, including hidden `.github` and `.nojekyll`. Do not put the README inside an extra directory.
3. Commit and push to the default branch, then open https://github.com/thesarfaraj9794.
4. Run **Actions → Profile activity → Run workflow** on the default branch. The first push adding the workflow also triggers it. On success, the real current/longest streak, contributions, commits, calendar, 3D monthly city and contribution snake replace the initial waiting images. The workflow refreshes daily.

No demo account counts are included in the README. The included initial waiting images are intentional. Activity values come from the GitHub GraphQL API, subject to token visibility. The streak is calculated over the rolling 365 days (today can be incomplete). Monthly commit chart uses the last 12 calendar months, with the current month partial. The city uses contribution days aggregated into months; the snake path is decorative.

### If the activity workflow cannot read the calendar

The built-in repository token is tried by default. Some GitHub App installation tokens or organization settings may restrict user-level GraphQL queries. If the workflow reports an authorization error, create a dedicated, least-privilege read-only personal token appropriate to the account's GitHub contribution data, and add it as an Actions repository secret named `PROFILE_STATS_TOKEN`. Do not put tokens in README, source, or chat. The built-in token continues to handle the repository-only commit. Protected branches and workflow policies can also block the automatic push.

## 3D animations and portfolio

The profile header is a pre-rendered 72-frame GIF made with GSAP numeric 3D projection. A static SVG fallback is included. GitHub sanitizes JavaScript in README files, so actual interactive GSAP runs in the optional local portfolio: open `index.html` in your browser. The portfolio includes 3D cube rotation, hover tilt, and a motion toggle for the header / cube. The contribution snake is a locally rendered calendar GIF.

For GitHub Pages, enable **Settings → Pages → Deploy from a branch → default branch / root**. After deployment reaches success, change the Portfolio source link in README to:
https://thesarfaraj9794.github.io/thesarfaraj9794/

GitHub Pages may need a fresh manual deployment to reflect activity-only bot commits because built-in-token pushes do not automatically trigger Pages builds.

## Assets and rebuilding

- `assets/banners/`: animated header GIF, static SVG and your original visual reference.
- `assets/artwork/`: six original generated 3D scenes and their source atlas.
- `assets/projects/`: alternating illustrated project cards.
- `assets/activity/`: five generated activity graphics, updated by Actions.
- `assets/stack/`, `assets/package/`, `assets/contact/`: stack tiles, package and contact card.
- `scripts/build-cards.cjs`: reproducible image cards from the source artwork.
- `scripts/render-hero.cjs`: GSAP header renderer; uses FFmpeg.
- `scripts/update-activity.py`: GitHub GraphQL query and live-data SVG/GIF renderer.

No install needed simply to upload the repository. For rebuilding visual assets, install Node.js, npm and FFmpeg, then run `npm install` and `npm run build`. For activity rendering, install Python and Pillow (`python -m pip install Pillow`).

**Artwork:** the 3D illustrations are conceptual product artwork, not real screenshots. The reference supplied for the selected design had generated demo counts and some inaccurate contact/project labels; the production README uses the details from your original README instead.

The package version badge comes directly from pub.dev, and the package card links to its actual listing.
