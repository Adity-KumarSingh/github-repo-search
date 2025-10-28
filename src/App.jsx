import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Search, Star, Github, Filter } from 'lucide-react';
import { useDebounce } from './hooks/useDebounce';
import { useLocalStorage } from './hooks/useLocalStorage';
import RepositoryCard from './components/RepositoryCard';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';

const GITHUB_API = 'https://api.github.com/search/repositories';
const DEBOUNCE_DELAY = 300;
const RESULTS_PER_PAGE = 30;
const STORAGE_KEY = 'github_bookmarks';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [bookmarks, setBookmarks] = useLocalStorage(STORAGE_KEY, []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, DEBOUNCE_DELAY);

  const fetchRepositories = useCallback(async query => {
    if (!query.trim()) {
      setRepositories([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${GITHUB_API}?q=${encodeURIComponent(query)}&per_page=${RESULTS_PER_PAGE}&sort=stars&order=desc`
      );

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data = await response.json();
      setRepositories(data.items || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch repositories');
      setRepositories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepositories(debouncedSearchQuery);
  }, [debouncedSearchQuery, fetchRepositories]);


  const toggleBookmark = useCallback(
    repo => {
      setBookmarks(prev => {
        const isBookmarked = prev.some(b => b.id === repo.id);
        if (isBookmarked) {
          return prev.filter(b => b.id !== repo.id);
        } else {
          return [...prev, repo];
        }
      });
    },
    [setBookmarks]
  );

  const isBookmarked = useCallback(
    repoId => {
      return bookmarks.some(b => b.id === repoId);
    },
    [bookmarks]
  );


  const displayedRepositories = useMemo(() => {
    if (showBookmarksOnly) {
      return bookmarks;
    }
    return repositories;
  }, [showBookmarksOnly, bookmarks, repositories]);

  const handleSearchChange = useCallback(e => {
    setSearchQuery(e.target.value);
  }, []);

  
  const toggleBookmarksView = useCallback(() => {
    setShowBookmarksOnly(prev => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Github className="w-8 h-8 text-gray-800" />
            <h1 className="text-2xl font-bold text-gray-800">GitHub Repository Search</h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search repositories..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {}
            <button
              onClick={toggleBookmarksView}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                showBookmarksOnly
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              {showBookmarksOnly ? 'All' : 'Bookmarks'}
              {bookmarks.length > 0 && (
                <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-white bg-opacity-20">
                  {bookmarks.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {loading && <LoadingState />}

        {error && <ErrorState message={error} />}

        {!loading && !error && displayedRepositories.length === 0 && (
          <EmptyState
            message={
              showBookmarksOnly
                ? 'No bookmarks yet. Star some repositories!'
                : searchQuery.trim()
                ? 'No repositories found'
                : 'Start by searching for repositories'
            }
            icon={showBookmarksOnly ? Star : Search}
          />
        )}

        {!loading && !error && displayedRepositories.length > 0 && (
          <div className="space-y-4">
            {displayedRepositories.map(repo => (
              <RepositoryCard
                key={repo.id}
                repo={repo}
                isBookmarked={isBookmarked(repo.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}
      </main>

      {}
      <footer className="mt-12 py-6 text-center text-sm text-gray-500 border-t border-gray-200">
        <p>Built with React • Data from GitHub API</p>
      </footer>
    </div>
  );
};

export default App;