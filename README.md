# Next.js News Portal

This is a modern news portal built with Next.js, React, and TypeScript. It features dynamic news listing, detailed news pages, modal image viewing, and an archive, all powered by a SQLite database. The project demonstrates advanced Next.js routing, server-side rendering, and UI best practices.

## Features

- News listing and detail pages
- Modal image viewer for news images
- Archive by year and month
- Marketing landing page
- Modern UI built with React and TypeScript
- SQLite database integration for news content
- Server-side rendering and dynamic routing

## Tech Stack

- **Next.js** – React framework for production
- **React** – UI library
- **TypeScript** – Typed JavaScript
- **SQLite** – Lightweight database for news content

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18.x or later recommended)
- npm or yarn
- [Optional] SQLite CLI for database inspection

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/your_username/next-newslatter.git
   ```
2. Navigate to the project directory
   ```sh
   cd next-newslatter
   ```
3. Install dependencies
   ```sh
   npm install
   ```
4. Ensure a `data.db` SQLite database file exists in the project root. (See below for details.)

### Running the Development Server

1.  Set up your environment variables (see Configuration section below).
2.  Ensure the `data.db` file is present and seeded with news data.
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open http://localhost:3000 with your browser to see the result.

## Configuration

This project uses environment variables for configuration. Create a `.env.local` file in the root of the project if needed. For most local development, no special variables are required unless you add newsletter or API integrations.

**Database:**

- The app uses a SQLite database file named `data.db` in the project root.
- If you want to seed your own news data, use a SQLite client or CLI to create a `news` table with columns: `id`, `slug`, `title`, `image`, `date`, `content`.
- Example images are stored in `public/images/news/`.

## Available Scripts

In the project directory, you can run:

- `npm run dev` – Start the development server
- `npm run build` – Build the application for production
- `npm run start` – Start the production server (after build)
- `npm run lint` – Run ESLint to check for code issues

## Project Structure

Key folders and files:

- `src/app/` – Main app directory (Next.js routing)
  - `(content)/news/` – News listing, detail, and modal pages
  - `(marketing)/` – Marketing landing page
- `src/components/` – Reusable UI components (Header, NewsList, ModalBackdrop, NavLink)
- `src/lib/news.ts` – News data access (SQLite queries)
- `src/types/news.ts` – TypeScript types for news
- `public/images/news/` – News images

## Main Components & Features

- **NewsList**: Lists all news items with images and links
- **NewsDetailPage**: Shows full news article with image and content
- **Modal Image Viewer**: Opens news images in a modal dialog
- **Archive**: Browse news by year and month
- **Header & Navigation**: Main site navigation

## Image Handling

Images are stored in `public/images/news/` and displayed using Next.js `<Image />` for optimized loading. Modal and detail pages use a fullscreen or aspect-ratio container for images.
