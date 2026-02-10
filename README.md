# Leaderboard App

React Native (Expo) leaderboard app with user profiles and score submission. **Expo Router** (file-based routing), **feature-based architecture**, **TypeScript**, **axios**, **React Query**, and **Zustand**.

## Setup

### Prerequisites

- **Node.js 18+**
- **Backend** running at `http://localhost:4444` (start the backend first; the app will fail to load data without it)

### Install and run

1. **Install dependencies**

   ```bash
   npm install
   ```

   If you see peer dependency conflicts (e.g. with React or Expo packages), use:

   ```bash
   npm install --legacy-peer-deps
   ```

2. **Optional: API base URL**

   The app defaults to `http://localhost:4444`. To override (e.g. Android emulator or physical device), copy the example env and edit:

   ```bash
   cp .env.example .env
   ```

   Then set `EXPO_PUBLIC_API_URL` in `.env` (see comments in `.env.example` for iOS simulator, Android emulator, and physical device).

3. **Start the app**

   ```bash
   npm start
   ```

   Or run directly with Expo CLI: `npx expo start`. Then press **i** (iOS), **a** (Android), or scan the QR code with **Expo Go** on your device — using Expo Go is the fastest way to test without building a native app.

4. **Start the backend** (if not already running) so the leaderboard and submit-score APIs work. The app expects the backend at the URL in step 2.

### API base URL reference

- **iOS simulator:** `http://localhost:4444`
- **Android emulator:** `http://10.0.2.2:4444`
- **Physical device:** `http://YOUR_MACHINE_LAN_IP:4444`

---

## Architecture

### Rules

- **app/** — Routing only (Expo Router screens and layouts). No business logic.
- **src/features/** — Domain logic by feature. No cross-feature imports.
- **src/shared/** — Reusable UI, hooks, theme, utils, query keys, and client state (Zustand).
- **src/services/** — Infrastructure (axios API client).
- **Absolute imports** — Use `@/` for `src/` (e.g. `@/shared`, `@/services`, `@/features/leaderboard`).

### Folder structure

```
app/
├── _layout.tsx          # Root layout: QueryClient, SafeArea, Stack
├── index.tsx            # Leaderboard route → LeaderboardView
├── submit-score.tsx     # Submit score route → SubmitScoreView
└── user-profile/
    └── [userId].tsx     # Profile route → UserProfileView

src/
├── features/
│   ├── leaderboard/
│   │   ├── components/LeaderboardRow.tsx
│   │   ├── leaderboard.api.ts
│   │   ├── leaderboard.hooks.ts
│   │   ├── leaderboard.types.ts
│   │   ├── leaderboard.utils.ts
│   │   └── LeaderboardView.tsx
│   ├── user-profile/
│   │   ├── user-profile.api.ts
│   │   ├── user-profile.hooks.ts
│   │   ├── user-profile.types.ts
│   │   ├── user-profile.utils.ts
│   │   └── UserProfileView.tsx
│   └── submit-score/
│       ├── components/ScoreInput.tsx
│       ├── submit-score.api.ts
│       ├── submit-score.hooks.ts
│       ├── submit-score.types.ts
│       └── SubmitScoreView.tsx
├── shared/
│   ├── components/      # Avatar, Button, EmptyView, ErrorView, LoadingView, Toast
│   ├── theme/           # colors, spacing, typography
│   ├── store/           # Zustand: highlightedRankStore (shared between leaderboard + submit-score)
│   ├── types/           # LeaderboardEntry (shared for cache shape)
│   ├── queryKeys.ts     # React Query keys (leaderboard, userProfile)
│   └── index.ts
└── services/
    └── apiClient.ts    # Axios instance + base URL
```

### State

- **React Query** — Server state: leaderboard list, user profile. Optimistic updates and rollback for submit score (via `onMutate` / `onError` and query cache).
- **Zustand** — Client state: `highlightedRank` (which rank to highlight after submit). Stored in `src/shared/store/highlightedRankStore.ts` so both leaderboard and submit-score features can use it without cross-feature imports.

### Tech

- **Expo Router** — File-based routing; `app/` is the only place that composes features and defines routes.
- **axios** — All API calls go through `src/services/apiClient.ts`; each feature has a `*.api.ts` that uses this client.
- **React Query** — `useQuery` for leaderboard and user profile; `useMutation` for submit score with optimistic update and cache rollback on failure.
- **Zustand** — Single store in shared for “highlighted rank” so the leaderboard can highlight the user’s new position after submit.
- **Dark / light mode** — Theme context (`ThemeProvider` + `useTheme()`) provides resolved colors; preference (`light` | `dark` | `system`) is persisted with AsyncStorage. Header toggle cycles Light → Dark → Auto (system). StatusBar and all screens react to the active palette.

---

## Scripts

- `npm start` — Start Expo dev server
- `npm run android` — Run on Android
- `npm run ios` — Run on iOS
- `npm run web` — Run in web
- `npm run lint` — Run ESLint
- `npm run lint:fix` — Run ESLint with auto-fix
- `npm run format` — Format code with Prettier
- `npm run format:check` — Check formatting without writing

**Git hooks (Husky)** — On every commit, `pre-commit` runs `lint-staged`: ESLint (with fix) and Prettier run on staged `.ts`/`.tsx`/`.js`/`.jsx`/`.json`/`.md` files. Commit is blocked if ESLint reports errors. Run `npm install` once so the `prepare` script sets up Husky.

## 📱 Demo

<div align="center">
   <img src="https://github.com/user-attachments/assets/ef45833f-7fc6-4a29-9574-e596af8c22e7" alt="Task Manager App Demo" width="300" />
</div>







