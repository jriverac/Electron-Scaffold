# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # Start Electron app with hot reload
npm run build          # Production build (outputs to out/)
npm run preview        # Preview the production build
npm test               # Run Jest tests once
npm run test:watch     # Run Jest in watch mode
npm run storybook      # Launch Storybook on port 6006
npm run build-storybook  # Build static Storybook
```

To run a single test file:
```bash
npx jest src/renderer/src/App.test.tsx
```

## Architecture

This is an Electron + React + TypeScript scaffold following Electron's three-process model:

**Main Process** (`src/main/index.ts`): Node.js process that manages the BrowserWindow and app lifecycle. Opens external URLs via `shell.openExternal()` rather than in-app.

**Preload Script** (`src/preload/index.ts`): Security bridge that uses `contextBridge.exposeInMainWorld()` to expose IPC APIs to the renderer. Currently exposes an empty `api` object — extend this to add main↔renderer communication.

**Renderer Process** (`src/renderer/src/`): React 18 app running in Chromium. Entry point is `main.tsx`, root component is `App.tsx`. Uses Bootstrap 5 for styling.

## TypeScript Configuration

The project uses three tsconfig files with separate compilation strategies:
- `tsconfig.json` — root, references the two below
- `tsconfig.node.json` — for main and preload processes (target: ES2022, module: ES2022)
- `tsconfig.web.json` — for the renderer (target: ES2022, module: ESNext, JSX enabled, path alias `@renderer/*` → `src/renderer/src/*`)

## Testing

Jest is configured with `ts-jest` and `jsdom`. The `@renderer/*` path alias is mapped in `jest.config.ts`. CSS/SCSS imports are mocked via `src/__mocks__/styleMock.ts`. Test files match `**/*.test.{ts,tsx}`.

Component stories live alongside tests in `src/renderer/src/` with the `.stories.tsx` extension and are picked up by Storybook automatically.

## Adding IPC Communication

To expose new APIs from main to renderer:
1. Add handler in `src/main/index.ts` using `ipcMain.handle()`
2. Expose the method in `src/preload/index.ts` via `contextBridge.exposeInMainWorld()`
3. Call `window.api.<method>` in the renderer
