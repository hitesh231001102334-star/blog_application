import { useState } from 'react'
import {
  countWords,
  estimateReadTime,
  formatDate,
  getExcerpt,
  getInitials,
} from '../utils/blogHelpers'
import { EditIcon, ImageIcon, TrashIcon, VideoIcon } from './Icons'

export default function BlogCard({ blog, onView, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false)
  const wordCount = countWords(blog.content)
  const hasValidImage = Boolean(blog.imageUrl && !imageFailed)
  const hasVideo = Boolean(blog.videoUrl)

  return (
    <article className="blog-card">
      {hasValidImage ? (
        <div className="card-media" onClick={() => onView(blog)}>
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="card-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
          {hasVideo && (
            <span className="media-pill">
              <VideoIcon size={13} />
              <span>Includes Video</span>
            </span>
          )}
        </div>
      ) : hasVideo ? (
        <div className="card-media card-media-video" onClick={() => onView(blog)}>
          <div className="video-placeholder">
            <span className="video-play-circle">
              <VideoIcon size={20} />
            </span>
            <span className="video-placeholder-label">Video Story</span>
          </div>
        </div>
      ) : (
        <div className="card-accent-bar" />
      )}

      <div className="card-body">
        <div className="card-meta-top">
          <span className="category-badge">{blog.category || 'General'}</span>
          <div className="media-indicators">
            {blog.imageUrl && !imageFailed && (
              <span className="meta-chip" title="Contains image">
                <ImageIcon size={13} />
              </span>
            )}
            {hasVideo && (
              <span className="meta-chip" title="Contains video">
                <VideoIcon size={13} />
              </span>
            )}
            <span className="word-badge">{wordCount} words</span>
          </div>
        </div>

        <h2 className="card-title" onClick={() => onView(blog)}>
          {blog.title}
        </h2>

        <p className="card-excerpt">{getExcerpt(blog.content, 140)}</p>

        <div className="card-footer">
          <div className="author-row">
            <span className="author-avatar">{getInitials(blog.author)}</span>
            <div className="author-details">
              <span className="author-name">{blog.author}</span>
              <span className="post-date">
                {formatDate(blog.createdAt)} · {estimateReadTime(blog.content)}
              </span>
            </div>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => onEdit(blog)}
              title="Edit post"
              aria-label={`Edit ${blog.title}`}
            >
              <EditIcon size={15} />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn-danger"
              onClick={() => onDelete(blog)}
              title="Delete post"
              aria-label={`Delete ${blog.title}`}
            >
              <TrashIcon size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
