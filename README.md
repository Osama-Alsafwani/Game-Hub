# Game Hub

A lightweight React + TypeScript app for browsing and discovering games. Uses a remote games API via a typed API client, client-side query/state management, and a component-based UI built with Chakra UI.

## Key features

- Infinite game listing with TanStack React Query
- Filter/sort/search via a Zustand query store
- Typed API client and domain entities (Game, Platform)
- Responsive UI with Chakra UI and react-icons for platform icons
- Safe icon rendering (guards against missing icons)

## Tech stack

- React + TypeScript
- Vite (dev server on port 5173)
- Chakra UI
- TanStack React Query
- Zustand (store)
- react-icons
- ms (stale times)
- Custom API client (src/Services/api-client)

## Quick start (Linux)

1. Install and run the app:

   ```bash
   npm install
   npm run dev
   ```

2. Build and preview:

   ```bash
   npm run build
   npm run preview
   ```

## Environment

The API client reads a base URL / auth configuration from your environment or a service file. Provide your API endpoint and any auth tokens as environment variables (e.g. VITE_API_URL, VITE_AUTH_TOKEN) or update the API client in src/Services/api-client.

## Project layout (important files)

- src/hooks — custom hooks (useGames, usePlatforms, etc.)
- src/components — UI components (PlatformIconList, others)
- src/entities — typed domain models (Game, Platform)
- src/Services — API client and fetch types
- src/store — Zustand global state for filters/queries

## Notes & troubleshooting

If you see a Chakra error like "No valid child found" when rendering icons, ensure the value passed to Icon's `as` prop is a valid React component. Use guarded lookups or normalize slugs (this project already includes guards in PlatformIconList).

If your backend is moving away from third-party cookies, prefer token-based auth (Authorization header) or server-side sessions rather than relying on third-party cookies.

## Contributing

- Open an issue for bugs or feature requests.
- Create PRs against main with concise descriptions and tests where applicable.

## License

MIT.

### Links

- Solution URL: [GitHub Solution](https://github.com/Osama-Alsafwani/Game-Hub)
- Live Site URL: [Live Demo](https://osama-alsafwani.github.io/game-hub/)
