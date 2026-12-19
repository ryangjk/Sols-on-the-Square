import { useState, useEffect } from 'react'
import { getBusinessStatus } from '../utils/businessHours'

function BusinessStatus() {
  const [business, setBusiness] = useState(getBusinessStatus)

  useEffect(() => {
    const interval = setInterval(() => {
      setBusiness(getBusinessStatus())
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const colors = {
    open: 'bg-green-600',
    closed: 'bg-red-600',
    break: 'bg-amber-500',
  }

  return (
    <div className="flex items-center gap-2 font-medium">
      <span
        className={`w-3 h-3 rounded-full ${colors[business.status]}`}
      />
      <span>{business.message}</span>
    </div>
  )
}

export default BusinessStatus