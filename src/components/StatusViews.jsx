import { AlertIcon, BookIcon, PlusIcon, RefreshIcon, SearchIcon } from './Icons'

export function LoadingView() {
  return (
    <div className="status-section" aria-live="polite">
      <div className="loading-header">
        <span className="spinner" />
        <span>Fetching blog posts from server...</span>
      </div>

      <div className="blog-grid">
        {[1, 2, 3].map((item) => (
          <div key={item} className="skeleton-card" aria-hidden="true">
            <div className="skeleton-media" />
            <div className="skeleton-body">
              <div className="skeleton-line skeleton-short" />
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line" />
              <div className="skeleton-line skeleton-medium" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <div className="error-banner-content">
        <span className="error-icon-wrap">
          <AlertIcon size={20} />
        </span>
        <div>
          <h3 className="error-title">Unable to connect to the Blog API</h3>
          <p className="error-message">{message}</p>
        </div>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          <RefreshIcon size={15} />
          <span>Retry</span>
        </button>
      )}
    </div>
  )
}

export function EmptyState({ hasSearchOrFilter, searchQuery, onClearFilters, onCreateNew }) {
  if (hasSearchOrFilter) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <SearchIcon size={26} />
        </div>
        <h2 className="empty-title">No matching blog posts found</h2>
        <p className="empty-description">
          {searchQuery
            ? `We could not find any articles matching "${searchQuery}". Try another keyword or clear your search.`
            : 'There are no blog posts in this category yet.'}
        </p>
        <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
          Show All Posts
        </button>
      </div>
    )
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">
        <BookIcon size={26} />
      </div>
      <h2 className="empty-title">No blog posts available yet</h2>
      <p className="empty-description">
        Your journal is currently empty. Create your first blog post with text, images, or video to get started.
      </p>
      <button type="button" className="btn btn-primary" onClick={onCreateNew}>
        <PlusIcon size={16} />
        <span>Create First Post</span>
      </button>
    </div>
  )
}
