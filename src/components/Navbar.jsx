import { BookIcon, CloseIcon, PlusIcon, SearchIcon } from './Icons'

export default function Navbar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  onStartCreate,
  onGoHome,
  showSearch = true,
}) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button type="button" className="brand" onClick={onGoHome}>
          <span className="brand-mark">
            <BookIcon size={18} />
          </span>
          <span className="brand-text">
            Blue<span className="brand-accent">Press</span>
          </span>
        </button>

        {showSearch ? (
          <div className="search-box">
            <span className="search-icon">
              <SearchIcon size={16} />
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="Search articles by keyword, title, or author..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search blog posts"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={onClearSearch}
                aria-label="Clear search"
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>
        ) : (
          <div className="navbar-spacer" />
        )}

        <div className="navbar-actions">
          <button type="button" className="btn btn-primary" onClick={onStartCreate}>
            <PlusIcon size={16} />
            <span>Write Post</span>
          </button>
        </div>
      </div>
    </header>
  )
}
