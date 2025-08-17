# Gemini Project Brief: compi-sparkle-dashboard

This document provides a summary of the compi-sparkle-dashboard project to guide future development and ensure consistency.

## Project Overview

compi-sparkle-dashboard is a web application built with React, TypeScript, and Vite. It serves as a dashboard for managing Discord servers, with features like analytics, a greeter, and moderation tools. The project uses `shadcn/ui` for its component library and Tailwind CSS for styling.

## Technologies

- **Framework:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Data Fetching:** [TanStack Query](https://tanstack.com/query/latest)
- **Linting:** [ESLint](https://eslint.org/) with [TypeScript ESLint](https://typescript-eslint.io/)
- **Package Manager:** The presence of `bun.lockb` suggests [Bun](https://bun.sh/) is the preferred package manager, but `package-lock.json` is also present. Please clarify with the user if needed.

## Project Structure

The project follows a standard React project structure:

- `src/`: Contains all the source code.
  - `components/`: Reusable UI components, including `shadcn/ui` components.
  - `pages/`: Top-level page components, organized by route.
  - `hooks/`: Custom React hooks.
  - `lib/`: Utility functions.
  - `utils/`: Utility functions, including API-related functions.
- `public/`: Static assets.
- `dist/`: The production build output.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Creates a production build.
- `npm run lint`: Lints the codebase.
- `npm run preview`: Serves the production build locally.

## Coding Conventions

- **Styling:** Use Tailwind CSS classes for styling. New components should be created using `shadcn/ui` as a base.
- **Components:** Follow the existing component structure. Create new components in the `src/components` directory.
- **Routing:** Use `react-router-dom` for all routing. New routes should be added to `src/App.tsx`.
- **State Management:** Use TanStack Query for server state and React hooks for local state.
- **Linting:** Adhere to the ESLint rules defined in `eslint.config.js`. Note that the `@typescript-eslint/no-unused-vars` rule is currently disabled.
- **Path Aliases:** Use the `@` alias to refer to the `src` directory (e.g., `import Component from '@/components/Component';`).
