import { STORAGE_KEY } from '../data/mockData'

const COMMENT_STORAGE_KEY = 'bob-fairy.comments.v1'

export function readStoredPreferences() {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeStoredPreferences(preferences) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
}

export function readStoredComments() {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(COMMENT_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeStoredComments(comments) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(COMMENT_STORAGE_KEY, JSON.stringify(comments))
}
