import restaurant from '../data/restaurant'
import BusinessStatus from './BusinessStatus'
import { formatTime } from '../utils/businessHours'

function Hours() {
  const { hours, timezone } = restaurant

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    timeZone: timezone,
  })

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">
        Business Hours
      </h3>
    <div className="mb-5">
        <BusinessStatus />
        <p className="mt-4 text-sm italic text-stone-600">
            Our kitchen closes one hour before closing time.
        </p>
    </div>
      <div className="space-y-3">
        {Object.entries(hours).map(([day, periods]) => (
          <div
            key={day}
            className={`flex justify-between gap-4 ${
              day === today ? 'font-bold' : ''
            }`}
          >
            <span>{day}</span>

            <div className="text-right">
              {periods.length === 0 ? (
                <p>Closed</p>
              ) : (
                periods.map(({ open, close }) => (
                  <p key={open}>
                    {formatTime(open)} – {formatTime(close)}
                  </p>
                ))
              )}
            </div>
          </div>
        ))}
       
      </div>
    </div>
  )
}

export default Hours