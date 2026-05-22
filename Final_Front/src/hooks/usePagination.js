import { useState, useMemo } from 'react'

export function usePagination({ total = 0, limit = 10, initialPage = 1 } = {}) {
  const [page, setPage] = useState(initialPage)

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / limit)),
    [total, limit]
  )

  const goToPage = (p) => {
    const next = Math.min(Math.max(1, p), totalPages)
    setPage(next)
  }

  const nextPage = () => goToPage(page + 1)
  const prevPage = () => goToPage(page - 1)

  const reset = () => setPage(1)

  return {
    page,
    setPage: goToPage,
    totalPages,
    nextPage,
    prevPage,
    reset,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}
