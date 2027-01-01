/**
 * Shared catalog helpers for genre matching and sorting.
 * Keep genre taxonomy and sort logic in one place so filters, MoodMatch,
 * and recommendations stay consistent.
 */

export const GENRE_TAGS = [
  'Drama',
  'Comedy',
  'Sci-Fi',
  'Action',
  'Thriller',
  'Romance',
  'Adventure',
  'Mystery',
  'Documentary',
]

const GENRE_KEYWORDS = {
  Drama: ['drama'],
  Comedy: ['comedy'],
  'Sci-Fi': ['sci-fi', 'scifi'],
  Action: ['action'],
  Thriller: ['thriller'],
  Romance: ['romance'],
  Adventure: ['adventure'],
  Mystery: ['mystery'],
  Documentary: ['documentary'],
}

/** Return the canonical genre tags for a show's genre string. */
export function getShowGenres(show) {
  const raw = String(show?.genre || '').toLowerCase()
  return GENRE_TAGS.filter((tag) =>
    GENRE_KEYWORDS[tag].some((keyword) => raw.includes(keyword)),
  )
}

/** Match a show against a genre name (canonical tag or raw genre text). */
export function matchesGenre(show, genreName) {
  if (!genreName || genreName === 'All') return true
  const target = genreName.toLowerCase()
  return (
    getShowGenres(show).some((tag) => tag.toLowerCase() === target) ||
    String(show?.genre || '').toLowerCase().includes(target)
  )
}

export const SORT_OPTIONS = [
  { id: 'rating', label: 'Highest Rated' },
  { id: 'newest', label: 'Newest' },
  { id: 'alphabetical', label: 'A–Z' },
]

/** Return a new sorted array; never mutates the input. */
export function sortShows(list, sortBy = 'default') {
  const copy = [...list]
  if (sortBy === 'rating') {
    return copy.sort(
      (a, b) =>
        Number(b.rating) - Number(a.rating) || a.title.localeCompare(b.title),
    )
  }
  if (sortBy === 'newest') {
    return copy.sort(
      (a, b) =>
        Number(b.year) - Number(a.year) ||
        Number(b.rating) - Number(a.rating) ||
        a.title.localeCompare(b.title),
    )
  }
  if (sortBy === 'alphabetical') {
    return copy.sort((a, b) => a.title.localeCompare(b.title))
  }
  return copy
}
