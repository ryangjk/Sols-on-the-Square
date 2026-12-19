import { useEffect, useRef } from 'react'
import restaurant from '../data/restaurant'

function OrderModal({ onClose }) {
  const dialogRef = useRef(null)
  const { phone, displayPhone, ordering } = restaurant

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      aria-labelledby="order-title"
      className="order-modal"
    >
      <div className="relative p-8 md:p-10">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ordering options"
          className="absolute top-3 right-5 text-3xl cursor-pointer"
        >
          ×
        </button>

        {/* Heading */}
        <h2
          id="order-title"
          className="text-4xl text-center mb-8"
        >
          Order Now
        </h2>

        {/* Pickup */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-3">
            Pickup
          </h3>

          <p className="mb-4">
            Call us directly and receive{' '}
            <strong>{ordering.pickupDiscount}% off</strong>{' '}
            your takeout order.
          </p>

          <a
            href={`tel:+1${phone}`}
            className="order-option order-pickup"
          >
            {displayPhone}
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-[#d6c5ab] my-8" />

        {/* Delivery */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-5">
            Delivery
          </h3>

          <div className="flex flex-col gap-3">
            <a
              href={ordering.doordash}
              target="_blank"
              rel="noopener noreferrer"
              className="order-option order-delivery"
            >
              Order with DoorDash ↗
            </a>

            <a
              href={ordering.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="order-option order-delivery"
            >
              Order with Uber Eats ↗
            </a>
          </div>
        </div>

      </div>
    </dialog>
  )
}

export default OrderModal