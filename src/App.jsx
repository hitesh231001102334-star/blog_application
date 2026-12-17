import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import BlogCard from './components/BlogCard'
import BlogForm from './components/BlogForm'
import BlogView from './components/BlogView'
import ConfirmModal from './components/ConfirmModal'
import { CheckIcon, CloseIcon } from './components/Icons'
import Navbar from './components/Navbar'
import { EmptyState, ErrorBanner, LoadingView } from './components/StatusViews'
import {
  createBlog,
  deleteBlog,
  fetchBlogs,
  updateBlog,
} from './services/blogApi'
import { BLOG_CATEGORIES } from './utils/blogHelpers'

export default function App() {
  const [blogs, setBlogs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [actionError, setActionError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const [mode, setMode] = useState('feed')
  const [activeBlog, setActiveBlog] = useState(null)
  const [blogToDelete, setBlogToDelete] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 280)
    return () => clearTimeout(timer)
  }, [searchQuery])

  useEffect(() => {
    if (!toastMessage) {
      return undefined
    }
    const timer = setTimeout(() => {
      setToastMessage('')
    }, 3200)
    return () => clearTimeout(timer)
  }, [toastMessage])

  const loadBlogs = useCallback(async (keyword) => {
    setIsLoading(true)
    setApiError('')
    try {
      const data = await fetchBlogs(keyword)
      const sorted = [...data].sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      )
      setBlogs(sorted)
    } catch (error) {
      setApiError(error.message)
      setBlogs([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadBlogs(debouncedQuery)
  }, [debouncedQuery, loadBlogs])

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === 'All') {
      return blogs
    }
    return blogs.filter(
      (blog) => (blog.category || 'General').toLowerCase() === selectedCategory.toLowerCase()
    )
  }, [blogs, selectedCategory])

  const handleGoHome = () => {
    setMode('feed')
    setActiveBlog(null)
    setActionError('')
  }

  const handleStartCreate = () => {
    setActiveBlog(null)
    setActionError('')
    setMode('create')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewBlog = (blog) => {
    setActiveBlog(blog)
    setActionError('')
    setMode('view')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleEditBlog = (blog) => {
    setActiveBlog(blog)
    setActionError('')
    setMode('edit')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCreateSubmit = async (formData) => {
    setIsSubmitting(true)
    setActionError('')
    try {
      const created = await createBlog(formData)
      setBlogs((prev) => [created, ...prev])
      setActiveBlog(created)
      setMode('view')
      setToastMessage('Blog post published successfully.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditSubmit = async (formData) => {
    if (!activeBlog) {
      return
    }
    setIsSubmitting(true)
    setActionError('')
    try {
      const updated = await updateBlog(activeBlog.id, formData)
      setBlogs((prev) =>
        prev.map((item) => (String(item.id) === String(updated.id) ? updated : item))
      )
      setActiveBlog(updated)
      setMode('view')
      setToastMessage('Blog post updated successfully.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!blogToDelete) {
      return
    }
    setIsDeleting(true)
    setActionError('')
    try {
      await deleteBlog(blogToDelete.id)
      setBlogs((prev) => prev.filter((item) => String(item.id) !== String(blogToDelete.id)))
      if (activeBlog && String(activeBlog.id) === String(blogToDelete.id)) {
        setActiveBlog(null)
        setMode('feed')
      }
      setBlogToDelete(null)
      setToastMessage('Blog post deleted.')
    } catch (error) {
      setActionError(error.message)
      setBlogToDelete(null)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setDebouncedQuery('')
    setSelectedCategory('All')
  }

  const hasFilters = Boolean(debouncedQuery.trim() || selectedCategory !== 'All')

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
        onStartCreate={handleStartCreate}
        onGoHome={handleGoHome}
        showSearch={mode === 'feed'}
      />

      <main className="main-content container">
        {actionError && (
          <div className="action-error-wrap">
            <ErrorBanner message={actionError} />
          </div>
        )}

        {mode === 'feed' && (
          <>
            <section className="hero-strip">
              <div className="hero-copy">
                <span className="hero-eyebrow">Editorial Journal</span>
                <h1 className="hero-title">Stories, Guides &amp; Creative Notes</h1>
                <p className="hero-subtitle">
                  Read concise articles enriched with photography and video, or publish your own story in under 1,000 words.
                </p>
              </div>
              <div className="hero-stats">
                <div className="stat-box">
                  <span className="stat-value">{blogs.length}</span>
                  <span className="stat-label">
                    {blogs.length === 1 ? 'Published Post' : 'Published Posts'}
                  </span>
                </div>
              </div>
            </section>

            <section className="filter-bar" aria-label="Filter blogs by category">
              <div className="category-pills">
                {['All', ...BLOG_CATEGORIES].map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`pill-btn ${selectedCategory === category ? 'pill-btn-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              {debouncedQuery.trim() && (
                <span className="search-result-count">
                  Showing results for &ldquo;{debouncedQuery.trim()}&rdquo;
                </span>
              )}
            </section>

            {isLoading ? (
              <LoadingView />
            ) : apiError ? (
              <ErrorBanner message={apiError} onRetry={() => loadBlogs(debouncedQuery)} />
            ) : filteredBlogs.length === 0 ? (
              <EmptyState
                hasSearchOrFilter={hasFilters}
                searchQuery={debouncedQuery.trim()}
                onClearFilters={handleClearFilters}
                onCreateNew={handleStartCreate}
              />
            ) : (
              <section className="blog-grid" aria-label="Blog posts">
                {filteredBlogs.map((blog) => (
                  <BlogCard
                    key={blog.id}
                    blog={blog}
                    onView={handleViewBlog}
                    onEdit={handleEditBlog}
                    onDelete={setBlogToDelete}
                  />
                ))}
              </section>
            )}
          </>
        )}

        {mode === 'view' && activeBlog && (
          <BlogView
            key={activeBlog.id}
            blog={activeBlog}
            onBack={handleGoHome}
            onEdit={handleEditBlog}
            onDelete={setBlogToDelete}
          />
        )}

        {mode === 'create' && (
          <BlogForm
            key="create-post"
            initialBlog={null}
            isSubmitting={isSubmitting}
            onCancel={handleGoHome}
            onSubmit={handleCreateSubmit}
          />
        )}

        {mode === 'edit' && activeBlog && (
          <BlogForm
            key={`edit-${activeBlog.id}`}
            initialBlog={activeBlog}
            isSubmitting={isSubmitting}
            onCancel={() => setMode('view')}
            onSubmit={handleEditSubmit}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="container footer-inner">
          <span>BluePress Journal</span>
          <span>Powered by React, Axios &amp; JSON Server</span>
        </div>
      </footer>

      <ConfirmModal
        blog={blogToDelete}
        isDeleting={isDeleting}
        onCancel={() => setBlogToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-icon">
            <CheckIcon size={15} />
          </span>
          <span>{toastMessage}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
