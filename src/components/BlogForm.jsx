import { useState } from 'react'
import {
  BLOG_CATEGORIES,
  countWords,
  MAX_BLOG_WORDS,
  parseVideoSource,
  trimToMaxWords,
} from '../utils/blogHelpers'
import { AlertIcon, ArrowLeftIcon, ImageIcon, VideoIcon } from './Icons'

export default function BlogForm({ initialBlog, isSubmitting, onCancel, onSubmit }) {
  const isEditing = Boolean(initialBlog)

  const [title, setTitle] = useState(initialBlog?.title || '')
  const [author, setAuthor] = useState(initialBlog?.author || '')
  const [category, setCategory] = useState(initialBlog?.category || 'Technology')
  const [imageUrl, setImageUrl] = useState(initialBlog?.imageUrl || '')
  const [videoUrl, setVideoUrl] = useState(initialBlog?.videoUrl || '')
  const [content, setContent] = useState(initialBlog?.content || '')
  const [formError, setFormError] = useState('')
  const [previewImageError, setPreviewImageError] = useState(false)

  const wordCount = countWords(content)
  const isOverLimit = wordCount > MAX_BLOG_WORDS
  const isNearLimit = !isOverLimit && wordCount >= 850
  const progressPercent = Math.min(100, Math.round((wordCount / MAX_BLOG_WORDS) * 100))
  const videoPreview = parseVideoSource(videoUrl)

  const handleImageUrlChange = (value) => {
    setImageUrl(value)
    setPreviewImageError(false)
  }

  const handleTrimContent = () => {
    setContent(trimToMaxWords(content, MAX_BLOG_WORDS))
    setFormError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) {
      setFormError('Please enter a blog title.')
      return
    }
    if (!author.trim()) {
      setFormError('Please enter the author name.')
      return
    }
    if (!content.trim()) {
      setFormError('Please write the blog content.')
      return
    }
    if (isOverLimit) {
      setFormError(
        `Your content has ${wordCount} words. Please reduce it to ${MAX_BLOG_WORDS} words or fewer.`
      )
      return
    }

    setFormError('')
    onSubmit({
      title: title.trim(),
      author: author.trim(),
      category,
      imageUrl: imageUrl.trim(),
      videoUrl: videoUrl.trim(),
      content: content.trim(),
      createdAt: initialBlog?.createdAt,
    })
  }

  return (
    <section className="editor-wrapper">
      <div className="editor-topbar">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={isSubmitting}>
          <ArrowLeftIcon size={16} />
          <span>Back to Feed</span>
        </button>
        <span className="editor-mode-label">
          {isEditing ? 'Editing Article' : 'New Article'}
        </span>
      </div>

      <div className="editor-card">
        <div className="editor-header">
          <h1 className="editor-title">
            {isEditing ? 'Update Blog Post' : 'Write a New Blog Post'}
          </h1>
          <p className="editor-subtitle">
            Share ideas using text, images, and videos. Posts are capped at {MAX_BLOG_WORDS} words for focused reading.
          </p>
        </div>

        {formError && (
          <div className="form-alert" role="alert">
            <AlertIcon size={18} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="editor-form" noValidate>
          <div className="form-group">
            <label htmlFor="blog-title" className="form-label">
              Headline <span className="required-star">*</span>
            </label>
            <input
              id="blog-title"
              type="text"
              className="form-input"
              placeholder="Give your article a clear, engaging title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={160}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="blog-author" className="form-label">
                Author Name <span className="required-star">*</span>
              </label>
              <input
                id="blog-author"
                type="text"
                className="form-input"
                placeholder="e.g., Priya Nair"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                maxLength={80}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="blog-category" className="form-label">
                Category
              </label>
              <select
                id="blog-category"
                className="form-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={isSubmitting}
              >
                {BLOG_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="blog-image" className="form-label">
                <span className="label-with-icon">
                  <ImageIcon size={15} />
                  <span>Cover Image URL (optional)</span>
                </span>
              </label>
              <input
                id="blog-image"
                type="url"
                className="form-input"
                placeholder="https://example.com/cover-photo.jpg"
                value={imageUrl}
                onChange={(e) => handleImageUrlChange(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="blog-video" className="form-label">
                <span className="label-with-icon">
                  <VideoIcon size={15} />
                  <span>Video URL (optional)</span>
                </span>
              </label>
              <input
                id="blog-video"
                type="url"
                className="form-input"
                placeholder="YouTube, Vimeo, or direct .mp4 link"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                disabled={isSubmitting}
              />
            </div>
          </div>

          {(imageUrl.trim() || videoPreview.type !== 'none') && (
            <div className="media-preview-grid">
              {imageUrl.trim() && (
                <div className="media-preview-box">
                  <span className="preview-caption">Image Preview</span>
                  {!previewImageError ? (
                    <img
                      src={imageUrl.trim()}
                      alt="Cover preview"
                      className="preview-img"
                      onError={() => setPreviewImageError(true)}
                    />
                  ) : (
                    <div className="preview-error">
                      Could not preview this image URL. Check that the link points directly to an image.
                    </div>
                  )}
                </div>
              )}

              {videoPreview.type !== 'none' && (
                <div className="media-preview-box">
                  <span className="preview-caption">Video Preview</span>
                  {videoPreview.type === 'iframe' ? (
                    <div className="preview-video-frame">
                      <iframe
                        src={videoPreview.src}
                        title="Video preview"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <video src={videoPreview.src} controls className="preview-video" />
                  )}
                </div>
              )}
            </div>
          )}

          <div className="form-group">
            <div className="content-label-row">
              <label htmlFor="blog-content" className="form-label">
                Article Content <span className="required-star">*</span>
              </label>
              <div className="word-counter-group">
                <span
                  className={`word-counter ${
                    isOverLimit
                      ? 'word-counter-danger'
                      : isNearLimit
                      ? 'word-counter-warning'
                      : ''
                  }`}
                >
                  {wordCount} / {MAX_BLOG_WORDS} words
                </span>
                {isOverLimit && (
                  <button
                    type="button"
                    className="btn-inline-trim"
                    onClick={handleTrimContent}
                  >
                    Trim to {MAX_BLOG_WORDS}
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="blog-content"
              className={`form-textarea ${isOverLimit ? 'textarea-error' : ''}`}
              rows={12}
              placeholder="Write your post here... Separate paragraphs with a blank line."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isSubmitting}
            />

            <div className="word-progress-track" aria-hidden="true">
              <div
                className={`word-progress-fill ${
                  isOverLimit
                    ? 'fill-danger'
                    : isNearLimit
                    ? 'fill-warning'
                    : ''
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {isOverLimit && (
              <p className="field-error-text">
                Maximum limit of {MAX_BLOG_WORDS} words exceeded by {wordCount - MAX_BLOG_WORDS} words.
              </p>
            )}
          </div>

          <div className="editor-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting || isOverLimit}
            >
              {isSubmitting
                ? isEditing
                  ? 'Saving Changes...'
                  : 'Publishing...'
                : isEditing
                ? 'Save Changes'
                : 'Publish Blog'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
