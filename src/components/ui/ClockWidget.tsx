import { useEffect, useState } from 'react'
import { site } from '@/data/site'

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: site.timeZone,
})

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: site.timeZone,
})

/** Floating glass widget with the live date and time in the site owner's timezone. */
export function ClockWidget() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="clock-widget">
      <time className="clock-time" dateTime={now.toISOString()}>
        {timeFormat.format(now)}
        <span>{site.timeZoneLabel}</span>
      </time>
      <span className="clock-date">{dateFormat.format(now)}</span>
    </div>
  )
}
