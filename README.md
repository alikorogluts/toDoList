# Task list

A React and TypeScript task manager with light and dark themes, browser notifications and a [music player](src/companents/MusicPlayer.tsx).

## Run locally

Use Node.js 22.12 or newer and npm from the project root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Add a sample task, switch themes and reload the page. Both the task and theme should persist in the same browser profile.

## Where data lives

- [TodoApp](src/companents/TodoApp.tsx) stores tasks under `todos` in local storage. [The theme provider](src/main.tsx) uses `themeMode`.
- [App](src/App.tsx) keeps the login flag in session storage. The [login screen](src/companents/Login.tsx) checks a fixed value in client code. Treat this as a local demo and use sample data only.
- Clearing site data removes local tasks. There is no cross-device synchronization.

## Checks

Run `npm run lint` and `npm run build`. Use `npm run preview` to inspect the production build locally.
