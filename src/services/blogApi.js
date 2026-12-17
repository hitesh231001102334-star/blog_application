import axios from 'axios'
import { countWords, MAX_BLOG_WORDS } from '../utils/blogHelpers'

const API_BASE_URL = 'http://localhost:5000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

function extractErrorMessage(error, fallbackMessage) {
  if (error.response) {
    const status = error.response.status
    return `${fallbackMessage} (Server responded with status ${status}).`
  }
  if (error.request) {
    return `Cannot connect to JSON Server at ${API_BASE_URL}. Please ensure the API server is running (npm run server).`
  }
  return error.message || fallbackMessage
}

function validateBlogPayload(blogData) {
  if (!blogData.title || !blogData.title.trim()) {
    throw new Error('Blog title is required.')
  }
  if (!blogData.author || !blogData.author.trim()) {
    throw new Error('Author name is required.')
  }
  if (!blogData.content || !blogData.content.trim()) {
    throw new Error('Blog content is required.')
  }
  const words = countWords(blogData.content)
  if (words > MAX_BLOG_WORDS) {
    throw new Error(`Blog content cannot exceed ${MAX_BLOG_WORDS} words (currently ${words} words).`)
  }
}

export async function fetchBlogs(keyword = '') {
  try {
    const params = keyword.trim()
      ? { q: keyword.trim(), _sort: 'createdAt', _order: 'desc' }
      : { _sort: 'createdAt', _order: 'desc' }
    const response = await apiClient.get('/blogs', { params })
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to load blog posts'))
  }
}

export async function fetchBlogById(id) {
  try {
    const response = await apiClient.get(`/blogs/${id}`)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to load the selected blog post'))
  }
}

export async function createBlog(blogData) {
  validateBlogPayload(blogData)
  const timestamp = new Date().toISOString()
  const payload = {
    title: blogData.title.trim(),
    author: blogData.author.trim(),
    category: blogData.category?.trim() || 'General',
    content: blogData.content.trim(),
    imageUrl: blogData.imageUrl?.trim() || '',
    videoUrl: blogData.videoUrl?.trim() || '',
    createdAt: timestamp,
    updatedAt: timestamp,
  }

  try {
    const response = await apiClient.post('/blogs', payload)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to publish blog post'))
  }
}

export async function updateBlog(id, blogData) {
  validateBlogPayload(blogData)
  const payload = {
    title: blogData.title.trim(),
    author: blogData.author.trim(),
    category: blogData.category?.trim() || 'General',
    content: blogData.content.trim(),
    imageUrl: blogData.imageUrl?.trim() || '',
    videoUrl: blogData.videoUrl?.trim() || '',
    createdAt: blogData.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    const response = await apiClient.put(`/blogs/${id}`, payload)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to update blog post'))
  }
}

export async function deleteBlog(id) {
  try {
    await apiClient.delete(`/blogs/${id}`)
    return id
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to delete blog post'))
  }
}
