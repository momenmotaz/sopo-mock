# Sopo API Gateway Dashboard

## Overview
Sopo (Solid Point) is a professional mock frontend web application representing a no-code API Gateway dashboard. This is a graduation project for the Faculty of Computers and Information.

## Current State
- **Frontend**: Complete landing page with hero, features, and architecture sections
- **Dashboard**: Mock dashboard with sidebar navigation and statistics cards
- **Backend**: Minimal API endpoints for mock data
- **Dark Mode**: Fully implemented with theme toggle

## Project Architecture

### Frontend (`client/`)
- `src/pages/landing.tsx` - Landing page with hero, features, and architecture sections
- `src/pages/dashboard.tsx` - Dashboard with sidebar navigation and stats
- `src/components/` - Reusable components (theme-provider, theme-toggle, footer)
- `src/lib/mock-data.ts` - Static mock data for features and navigation

### Backend (`server/`)
- `routes.ts` - API endpoints for stats and activity data

## Key Features
1. Landing Page with product branding
2. Features Section (6 feature cards)
3. Architecture Overview (Control Plane / Data Plane)
4. Dashboard with sidebar navigation
5. Statistics cards with mock data
6. Dark/Light mode toggle
7. Responsive design

## Tech Stack
- React with TypeScript
- Vite for bundling
- Tailwind CSS for styling
- Shadcn UI components
- Express.js backend
- TanStack Query for data fetching

## Running the Project
The application runs on port 5000 with the command `npm run dev`.
