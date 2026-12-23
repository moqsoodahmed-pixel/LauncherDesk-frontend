import { useCallback, useEffect, useRef, useState } from 'react'

// A refresh never empties a previously loaded dashboard. Ignore late responses
// after a retry, route change or unmount, including development StrictMode.
export default function useDashboard(fetchData, interval = 0) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const pending = useRef(null)

  const load = useCallback(async () => {
    if (pending.current) return
    const request = {}
    pending.current = request
    setLoading(true)
    setError('')
    request.timer = setTimeout(() => {
      pending.current = null
      setError('The dashboard is taking too long. Please try again.')
      setLoading(false)
    }, 20000)
    try {
      const result = await fetchData()
      if (request !== pending.current) return
      if (!result) setError('Dashboard data is unavailable.')
      else setData(result)
    } catch (err) {
      if (request === pending.current) setError(err.response?.data?.message || 'Failed to load dashboard.')
    } finally {
      clearTimeout(request.timer)
      if (request === pending.current) {
        pending.current = null
        setLoading(false)
      }
    }
  }, [fetchData])

  useEffect(() => {
    const initial = setTimeout(load, 0)
    const poll = interval ? setInterval(load, interval) : null
    return () => {
      clearTimeout(initial)
      clearInterval(poll)
      clearTimeout(pending.current?.timer)
      pending.current = null
    }
  }, [load, interval])
  return { data, error, loading, load }
}
