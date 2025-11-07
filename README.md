# SvelteKit Todo App

A modern task management application built with SvelteKit 2 and Svelte 5, featuring persistent storage, real-time filtering, auto-save functionality, and a clean UI powered by Pico CSS.

## Features

- ✅ Create, complete, and delete tasks
- 💾 Persistent file-based storage (tasks saved to JSON)
- 🔄 Auto-save on every change with toast notifications
- 🔍 Filter tasks by status (All, Todo, Completed)
- 📊 Track total tasks and completion statistics
- 🎨 Modern UI with Pico CSS and Lucide icons
- ⚡ Built with Svelte 5 runes for reactive state management
- 🚀 Server-side data loading for improved performance

## Tech Stack

- **SvelteKit 2** - Full-stack framework with API routes
- **Svelte 5** - Modern reactive UI with runes ($state, $derived, $props)
- **TypeScript** - Type-safe development
- **Pico CSS** - Minimal CSS framework
- **Lucide Icons** - Beautiful icon library
- **Svelte Sonner** - Toast notifications
- **Node.js File System** - Persistent storage backend

## Getting Started

Install dependencies:

```sh
pnpm install
```

Start the development server:

```sh
pnpm dev

# or open in browser automatically
pnpm dev -- --open
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm check` - Run type checking
- `pnpm lint` - Run ESLint and Prettier checks
- `pnpm format` - Format code with Prettier

## Project Structure

```
src/
├── components/              # Reusable Svelte components
│   ├── card.svelte
│   ├── task-list.svelte
│   └── tasks-form.svelte
├── routes/
│   ├── api/
│   │   └── tasks/
│   │       └── +server.ts   # API endpoint for GET/POST tasks
│   ├── +layout.svelte       # Root layout
│   ├── +page.svelte         # Main page component
│   └── +page.server.ts      # Server-side data loading
└── types.ts                 # TypeScript type definitions

data/
└── tasks.json              # Persistent task storage
```

## How It Works

### Data Persistence

Tasks are stored in a `data/tasks.json` file using Node.js file system APIs. The application:

1. Loads tasks on page load via `+page.server.ts` using SvelteKit's server-side loading
2. Automatically saves changes to the API endpoint (`/api/tasks`) after every add, complete, or delete action
3. Provides user feedback through toast notifications powered by Svelte Sonner

### Architecture

- **Server Routes**: API endpoints handle GET/POST requests for task data
- **Server Load**: Tasks are fetched server-side for improved initial page load
- **Client State**: Svelte 5 runes ($state, $derived) manage reactive UI updates
- **Auto-save**: Changes trigger automatic API calls to persist data

## Deployment

Build the application:

```sh
pnpm build
```

Preview the production build locally:

```sh
pnpm preview
```

> To deploy, install an appropriate [SvelteKit adapter](https://svelte.dev/docs/kit/adapters) for your target platform.
>
> **Note**: This app uses file system storage. For production, consider migrating to a database (e.g., SQLite, PostgreSQL, or a cloud database service).
