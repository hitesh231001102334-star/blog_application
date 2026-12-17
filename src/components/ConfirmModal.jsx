import { AlertIcon } from './Icons'

export default function ConfirmModal({ blog, isDeleting, onCancel, onConfirm }) {
  if (!blog) {
    return null
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
      <div className="modal-card">
        <div className="modal-icon-danger">
          <AlertIcon size={22} />
        </div>
        <h3 id="delete-modal-title" className="modal-title">
          Delete this blog post?
        </h3>
        <p className="modal-description">
          You are about to permanently remove <strong>&ldquo;{blog.title}&rdquo;</strong>. This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Post'}
          </button>
        </div>
      </div>
    </div>
  )
}
