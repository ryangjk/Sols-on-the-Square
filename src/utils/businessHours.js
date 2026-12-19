import restaurant from '../data/restaurant'

export function formatTime(time) {
  const [hour, minute] = time.split(':').map(Number)

  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  const displayMinute = minute === 0
    ? ''
    : `:${String(minute).padStart(2, '0')}`

  return `${displayHour}${displayMinute} ${period}`
}

export function getBusinessStatus(now = new Date()) {
  const { hours, timezone } = restaurant

  const today = now.toLocaleDateString('en-US', {
    weekday: 'long',
    timeZone: timezone,
  })

  const currentTime = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: timezone,
  })

  const periods = hours[today]

  // Check today's opening periods
  for (let i = 0; i < periods.length; i++) {
    const { open, close } = periods[i]

    if (currentTime >= open && currentTime < close) {
      return {
        status: 'open',
        message: `Open Now · Closes at ${formatTime(close)}`,
      }
    }

    if (currentTime < open) {
      return {
        status: i === 0 ? 'closed' : 'break',
        message: i === 0
          ? `Closed · Opens at ${formatTime(open)}`
          : `Closed for Break · Reopens at ${formatTime(open)}`,
      }
    }
  }

  // Find the next available opening day
  const days = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday',
    'Thursday', 'Friday', 'Saturday',
  ]

  const todayIndex = days.indexOf(today)

  for (let i = 1; i <= 7; i++) {
    const nextDay = days[(todayIndex + i) % 7]

    if (hours[nextDay].length > 0) {
      const nextOpen = hours[nextDay][0].open

      return {
        status: 'closed',
        message: `Closed · Opens ${
          i === 1 ? 'tomorrow' : nextDay
        } at ${formatTime(nextOpen)}`,
      }
    }
  }

  return {
    status: 'closed',
    message: 'Closed',
  }
}