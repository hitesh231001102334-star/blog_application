import { useState } from 'react'
import {
  countWords,
  estimateReadTime,
  formatDate,
  getInitials,
  parseVideoSource,
} from '../utils/blogHelpers'
import { ArrowLeftIcon, EditIcon, TrashIcon } from './Icons'

export default function BlogView({ blog, onBack, onEdit, onDelete }) {
  const [imageError, setImageError] = useState(false)
  const [videoError, setVideoError] = useState(false)

  if (!blog) {
    return null
  }

  const wordCount = countWords(blog.content)
  const videoSource = parseVideoSource(blog.videoUrl)
  const paragraphs = blog.content.split(/\n+/).filter((p) => p.trim().length > 0)

  return (
    <section className="reader-wrapper">
      <div className="reader-topbar">
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>All Articles</span>
        </button>

        <div className="reader-actions">
          <button type="button" className="btn btn-secondary" onClick={() => onEdit(blog)}>
            <EditIcon size={15} />
            <span>Edit</span>
          </button>
          <button type="button" className="btn btn-danger-outline" onClick={() => onDelete(blog)}>
            <TrashIcon size={15} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <article className="reader-article">
        <header className="reader-header">
          <div className="reader-badges">
            <span className="category-badge">{blog.category || 'General'}</span>
            <span className="word-badge">{wordCount} / 1000 words</span>
            <span className="readtime-badge">{estimateReadTime(blog.content)}</span>
          </div>

          <h1 className="reader-title">{blog.title}</h1>

          <div className="reader-author-bar">
            <span className="author-avatar author-avatar-lg">{getInitials(blog.author)}</span>
            <div>
              <div className="author-name-lg">{blog.author}</div>
              <div className="post-date">
                Published {formatDate(blog.createdAt)}
                {blog.updatedAt && blog.updatedAt !== blog.createdAt
                  ? ` · Updated ${formatDate(blog.updatedAt)}`
                  : ''}
              </div>
            </div>
          </div>
        </header>

        {blog.imageUrl && !imageError && (
          <figure className="reader-figure">
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="reader-image"
              onError={() => setImageError(true)}
            />
          </figure>
        )}

        {blog.imageUrl && imageError && (
          <div className="media-fallback">
            Image could not be loaded from the provided URL.
          </div>
        )}

        <div className="reader-content">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {videoSource.type !== 'none' && (
          <div className="reader-video-section">
            <h2 className="reader-section-heading">Attached Video</h2>
            {videoSource.type === 'iframe' ? (
              <div className="video-frame-wrapper">
                <iframe
                  src={videoSource.src}
                  title={`Video for ${blog.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : !videoError ? (
              <div className="video-player-wrapper">
                <video
                  src={videoSource.src}
                  controls
                  preload="metadata"
                  onError={() => setVideoError(true)}
                />
              </div>
            ) : (
              <div className="media-fallback">
                Video could not be played from the provided URL.
              </div>
            )}
          </div>
        )}
      </article>
    </section>
  )
}
