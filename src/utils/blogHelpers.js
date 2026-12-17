export const MAX_BLOG_WORDS = 1000

export const BLOG_CATEGORIES = [
  'Technology',
  'Engineering',
  'Design',
  'Tutorials',
  'Culture',
  'General',
]

export function countWords(text) {
  if (!text || typeof text !== 'string') {
    return 0
  }
  const trimmed = text.trim()
  if (!trimmed) {
    return 0
  }
  return trimmed.split(/\s+/).length
}

export function trimToMaxWords(text, maxWords = MAX_BLOG_WORDS) {
  if (!text || typeof text !== 'string') {
    return ''
  }
  const words = text.trim().split(/\s+/)
  if (words.length <= maxWords) {
    return text
  }
  return words.slice(0, maxWords).join(' ')
}

export function formatDate(isoString) {
  if (!isoString) {
    return ''
  }
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function estimateReadTime(text) {
  const words = countWords(text)
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

export function getExcerpt(text, maxChars = 145) {
  if (!text) {
    return ''
  }
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxChars) {
    return normalized
  }
  return `${normalized.slice(0, maxChars).trimEnd()}...`
}

export function getInitials(name) {
  if (!name || typeof name !== 'string') {
    return 'BP'
  }
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return 'BP'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function parseVideoSource(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { type: 'none', src: '' }
  }
  const url = rawUrl.trim()
  if (!url) {
    return { type: 'none', src: '' }
  }

  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase()

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        return { type: 'iframe', src: url }
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2]
        if (id) {
          return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` }
        }
      }
      const videoId = parsed.searchParams.get('v')
      if (videoId) {
        return { type: 'iframe', src: `https://www.youtube.com/embed/${videoId}` }
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace('/', '').split('/')[0]
      if (id) {
        return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` }
      }
    }

    if (host === 'vimeo.com') {
      const id = parsed.pathname.replace('/', '').split('/')[0]
      if (id && /^\d+$/.test(id)) {
        return { type: 'iframe', src: `https://player.vimeo.com/video/${id}` }
      }
    }

    if (host === 'player.vimeo.com') {
      return { type: 'iframe', src: url }
    }
  } catch {
    return { type: 'none', src: '' }
  }

  return { type: 'video', src: url }
}
