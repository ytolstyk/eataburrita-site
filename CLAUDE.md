# CLAUDE.md

Guidance for Claude Code and other agents working with this repository.

## What this repo is

The public website at `https://www.eataburrita.com`. It holds **only marketing, Privacy Policy and EULA pages** for Android apps whose code lives in other repos. It has no backend and no app code.

**Most edits here come from an agent working in one of the app repos**, not from a session opened in this repo. If that is you, this file may not have been loaded automatically: read it before editing.

## Which files belong to which app

| App | Source repo | Pages | Routes |
|-----|-------------|-------|--------|
| Eat-a-Burrita (`com.tolstykh.eatABurrita`) | `/Users/yuriytolstykh/AndroidStudioProjects/EataBurrita2` | Marketing: `src/Home.tsx`, `src/BurritoTimer.tsx`, `src/helpers/timer.ts`<br>Legal: `src/Privacy.tsx`, `src/Eula.tsx` | `/`, `/privacy`, `/eula` |
| BlindDuel (`com.tolstykh.blindduel`) | `/Users/yuriytolstykh/AndroidStudioProjects/BlindDuel` | Legal: `src/BlindDuelPrivacy.tsx`, `src/BlindDuelEula.tsx`<br>Marketing: none yet | `/blind-duel/privacy`, `/blind-duel/eula` |
| Leyla's Talisman Tracker | not one of the two repos above | `src/TalismanPrivacy.tsx`, `src/TalismanEula.tsx` | `/talisman-tracker/privacy`, `/talisman-tracker/eula` |

Shared by everything: `src/App.tsx` (routes), `src/Navbar.tsx` (links to Eat-a-Burrita pages only), `src/styles.tsx`, `src/media.ts`, `src/index.tsx`, `public/`.

## Rules for agents coming from an app repo

1. Edit only your app's files, plus your app's routes in `src/App.tsx`. Leave other apps' pages alone, including the Talisman pages.
2. Changes to shared files affect every app. Make them only if the user asked for them.
3. **Never rename or remove an existing route.** Store listings and released app builds may link to these URLs.
4. This is a separate git repo from your app. Check `git status` and pull before editing, and commit here separately. Don't sweep up someone else's uncommitted changes.
5. **Pushing `master` publishes to the live site.** Commit or push only when the user asks.
6. If your change makes this file or `README.md` wrong (new app, page, route or convention), update them in the same change.

## When to update legal pages

Update your app's Privacy Policy and EULA whenever the app changes anything they describe:

- Permissions requested (`AndroidManifest.xml`)
- Data collected, stored, retained, deleted or transmitted
- Third-party SDKs and services (anything that receives user data, analytics, ads, crash reporting, payments)
- Networking model (server, peer-to-peer, on-device vs. cloud processing)
- User-visible features that the text names, such as notification types or settings

## Writing legal pages

- Check claims against the app's **code and manifest**. App READMEs and CLAUDE.md files can lag behind the code.
- Describe what the released app does. Don't promise behavior that isn't implemented.
- When the substance changes, bump the "effective as of" date (`YYYY-MM-DD`) on each page you changed.
- Privacy and EULA often describe the same behavior. Read both and keep them consistent.
- The contact address on the Eat-a-Burrita and BlindDuel pages is `eataburrita@gmail.com`.
- Tell the user what changed in the legal text so they can review it. A change to data practices may also require updating the Play Console Data safety form, which is not in this repo.

## Code conventions

- React 18 + TypeScript on Create React App, `react-router-dom` v6, `styled-components` v6.
- One named-export component per page, one file per page in `src/`.
- Legal pages are plain JSX inside `BoringContainer`: `<strong>` section headings, `<p>`, `<ul>`, and `<br />` between sections. Follow the neighboring page.
- External links use `target="_blank" rel="noopener noreferrer"`.
- Shared styled components live in `src/styles.tsx`; breakpoints in `src/media.ts`. Transient style props are prefixed with `$`.
- Escape `&` as `&amp;` in JSX text.

### Adding a page

1. Create `src/<App><Page>.tsx`.
2. Add a route in `src/App.tsx` under the app's kebab-case prefix (`/blind-duel/...`). Only Eat-a-Burrita uses the root paths.
3. Update the table above and the one in `README.md`.

## Commands

```bash
npm install          # Install dependencies
npm start            # Dev server on http://localhost:3000
CI=true npm run build  # Production build; lint warnings fail it
```

Run `CI=true npm run build` before considering a change done, and view the changed page with `npm start` if the layout changed. There are currently no test files.

## Hosting

The live site is served from S3 behind CloudFront, and `eataburrita.com` redirects to `www.eataburrita.com`. No deploy configuration is in this repo; it is managed outside it. A push to `master` reaches the live site within a few minutes. After a push, confirm the change on the live URL, and tell the user if it doesn't appear.
