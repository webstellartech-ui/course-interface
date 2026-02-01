# Course Selection Interface

A premium, interactive course selection interface built with **Next.js**, **TypeScript**, and **Framer Motion**.

## Features

- **Arc Navigation**: Custom circular navigation with mathematical positioning logic.
- **Intro Animations**: Awwwards-style sequenced entrance animations (Background → Arc → Menu → Content).
- **Nested Zoom Transitions**: Smooth, depth-based background transitions when switching courses.
- **Dynamic Theming**: Interface colors (text, arc, buttons) adapt to the active course theme.
- **Interactive UI**:
  - Glassmorphism effects
  - Spring-physics based animations
  - Custom scroll indicators and hover states

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Animation**: Framer Motion

## How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── ArcNavigation/ # Circular navigation logic
│   ├── BackgroundLayer/ # Zoom transition background
│   └── CourseInfo/    # Content panel with dynamic theming
├── data/             # Course content and theme colors
└── globals.css       # Global styles and font variables
```

## Design Highlights

- **Visual Hierarchy**: Active item centering with opacity falloff constraints (max 2 visible neighbors).
- **Performance**: Optimized animations using `transform` layout transitions and React state management for zero-lag switching.
- **Attention to Detail**: Custom gradients, text-shadows for contrast, and fluid micro-interactions.
