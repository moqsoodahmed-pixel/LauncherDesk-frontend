import { useEffect, useState } from 'react'
import { API_BASE } from '../config/api'

// One check per pricing block. A failed check retains the existing contact fallback.
export default function usePaymentAvailability(required) {
  const [enabled, setEnabled] = useState(null)
  useEffect(() => {
    if (!required) return
    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 12000)
    fetch(API_BASE + '/payments/config', { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(config => { if (active) setEnabled(config?.enabled ?? false) })
      .catch(() => { if (active) setEnabled(false) })
      .finally(() => clearTimeout(timeout))
    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [required])
  return enabled
}
