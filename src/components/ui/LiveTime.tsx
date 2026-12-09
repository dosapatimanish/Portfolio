import { useEffect, useState } from 'react'
import { site } from '@/data/site'

export function LiveTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
          timeZone: site.timeZone,
        }).format(new Date()),
      )
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return <time aria-label={`Local time in ${site.city}: ${time}`}>{time} {site.timeZoneLabel}</time>
}
