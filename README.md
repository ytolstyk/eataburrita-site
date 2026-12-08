# eataburrita-site

The website at [www.eataburrita.com](https://www.eataburrita.com): marketing, Privacy Policy and EULA pages for Android apps. The apps themselves live in their own repos.

## Apps and pages

| App | App repo | Live pages |
|-----|----------|------------|
| **Eat-a-Burrita** | [eataburrita-native](https://github.com/ytolstyk/eataburrita-native) (`~/AndroidStudioProjects/EataBurrita2`) | [Home](https://www.eataburrita.com/) · [Privacy](https://www.eataburrita.com/privacy) · [EULA](https://www.eataburrita.com/eula) · [Google Play](https://play.google.com/store/apps/details?id=com.tolstykh.eatABurrita) |
| **BlindDuel** | [blind-duel](https://github.com/ytolstyk/blind-duel) (`~/AndroidStudioProjects/BlindDuel`) | [Privacy](https://www.eataburrita.com/blind-duel/privacy) · [EULA](https://www.eataburrita.com/blind-duel/eula) |
| **Leyla's Talisman Tracker** | — | [Privacy](https://www.eataburrita.com/talisman-tracker/privacy) · [EULA](https://www.eataburrita.com/talisman-tracker/eula) |

These URLs may be linked from store listings and released apps, so keep them stable.

## How it gets updated

Changes usually come from agents working in the app repos: when an app changes its permissions, data handling or third-party services, its agent updates that app's legal pages here. The rules for doing that are in [CLAUDE.md](CLAUDE.md).

## Development

React 18, TypeScript, React Router and styled-components, built with Create React App.

```bash
npm install
npm start              # http://localhost:3000
CI=true npm run build  # production build into build/
```

## Layout

```
src/
  App.tsx              routes
  Navbar.tsx           top navigation (Eat-a-Burrita links)
  Home.tsx             Eat-a-Burrita landing page
  BurritoTimer.tsx     demo timer on the landing page
  helpers/timer.ts     timer formatting
  Privacy.tsx, Eula.tsx                      Eat-a-Burrita legal
  BlindDuelPrivacy.tsx, BlindDuelEula.tsx    BlindDuel legal
  TalismanPrivacy.tsx, TalismanEula.tsx      Talisman Tracker legal
  styles.tsx, media.ts shared styled components and breakpoints
public/                icons, manifest, HTML shell
```

## Deployment

Pushing `master` publishes the site (S3 + CloudFront). The deploy pipeline is configured outside this repo.
