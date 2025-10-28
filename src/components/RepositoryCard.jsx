import React, { memo } from 'react';
import { Star } from 'lucide-react';
const RepositoryCard = memo(({ repo, isBookmarked, onToggleBookmark }) => {
  const formatCount = count => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {repo.owner?.avatar_url && (
              <img
                src={repo.owner.avatar_url}
                alt={repo.owner.login}
                className="w-8 h-8 rounded-full"
                loading="lazy"
              />
            )}
            <div className="flex-1 min-w-0">
              
               <a href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline block truncate"
              >
                {repo.full_name}
              </a>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {repo.description || 'No description available'}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            {repo.language && (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                {repo.language}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4" />
              {formatCount(repo.stargazers_count)}
            </span>
          </div>
        </div>

        <button
          onClick={() => onToggleBookmark(repo)}
          className={`flex-shrink-0 p-2 rounded-lg transition-colors ${
            isBookmarked
              ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          <Star className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
});

RepositoryCard.displayName = 'RepositoryCard';

export default RepositoryCard;