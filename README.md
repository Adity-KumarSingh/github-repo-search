# GitHub Repository Search & Bookmark

A modern, performant React application for searching and bookmarking GitHub repositories.

![GitHub Repo Search](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-4.4.5-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

-  **Real-time Search**: Debounced search with GitHub's public API
-  **Bookmark System**: Save your favorite repositories with localStorage persistence
-  **Filter View**: Toggle between all results and bookmarked repositories
-  **Responsive Design**: Works seamlessly on desktop and mobile
- **Performance Optimized**: React.memo, useCallback, and useMemo for efficient rendering
-  **Modern UI**: Clean, intuitive interface with Tailwind CSS

##  Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/github-repo-search.git
cd github-repo-search

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production
```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

### Linting & Formatting
```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

##  Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── RepositoryCard.jsx
│   ├── EmptyState.jsx
│   ├── LoadingState.jsx
│   └── ErrorState.jsx
├── hooks/              # Custom React hooks
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles with Tailwind
```

## Architecture & Design Decisions

### State Management

- **Local State with Hooks**: Used `useState` for component-level state
- **Custom Hooks**: Created reusable `useDebounce` and `useLocalStorage` hooks
- **No Redux/Context**: Avoided unnecessary complexity for this scope

**Why?** For an application of this size, React's built-in hooks provide sufficient state management without the overhead of external libraries.

### Performance Optimizations

1. **Debouncing**: 300ms delay on search input to reduce API calls
2. **React.memo**: Memoized `RepositoryCard` to prevent unnecessary re-renders
3. **useCallback**: Wrapped all event handlers and functions passed as props
4. **useMemo**: Cached filtered repository list computation

**Trade-off**: Added slight complexity for significant performance gains when dealing with list rendering.

### Data Persistence

- **localStorage**: Used for bookmark persistence across sessions
- **Error Handling**: Graceful fallbacks if localStorage is unavailable

**Why?** Simple, synchronous API perfect for small data. Alternative would be IndexedDB for larger datasets.

### Component Architecture

- **Separation of Concerns**: Split UI into focused, reusable components
- **Props Drilling**: Acceptable for this depth; would use Context for deeper nesting
- **Presentational Components**: Pure UI components (EmptyState, LoadingState, ErrorState)

### API Integration

- **Native Fetch API**: No axios dependency needed
- **Error Handling**: Try-catch blocks with user-friendly error messages
- **Rate Limiting**: GitHub API allows 60 req/hour unauthenticated

##  Requirements Checklist

### Core Features
-  Search with debouncing (300ms)
-  GitHub API integration with 30 results
-  Repository cards with all required info
-  Loading, empty, and error states
-  Bookmark toggle with localStorage
-  Filter: All/Bookmarked view

### Performance
-  React.memo on list items
-  useCallback for event handlers
-  useMemo for computed values
-  No unnecessary re-renders

### Code Quality
-  Clean component architecture
-  Reusable custom hooks
-  ESLint + Prettier configured
-  No lint warnings
-  Proper error handling
-  Accessible UI (aria-labels, semantic HTML)

##  Possible Next Steps

### Short-term Improvements
- Add unit tests with Jest + React Testing Library
- Implement pagination or infinite scroll
- Add sorting options (stars, forks, updated date)
- GitHub authentication for higher rate limits
- Add keyboard shortcuts (Cmd+K for search focus)

### Medium-term Enhancements
- Repository comparison feature
- Advanced filters (language, date range, minimum stars)
- Export bookmarks as JSON/CSV
- Repository details modal with contributors, issues, etc.
- Dark mode support

### Long-term Features
- User profiles with cloud sync
- Collections/folders for organizing bookmarks
- Trending repositories dashboard
- Browser extension version
- Mobile app with React Native

##  Known Limitations

1. **API Rate Limiting**: GitHub limits unauthenticated requests to 60/hour
2. **No Pagination**: Only shows first 30 results
3. **localStorage Size**: Limited to ~5-10MB (sufficient for thousands of bookmarks)
4. **No Offline Support**: Requires internet connection

##  Technologies Used

- **React 18.2** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **ESLint** - Code linting
- **Prettier** - Code formatting
