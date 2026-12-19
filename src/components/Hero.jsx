import { useState } from 'react'
import { Link } from 'react-router-dom'
import restaurant from '../data/restaurant'
import inside from '../assets/inside.webp'
import OrderModal from './OrderModal'
import './sols.css'

function Hero() {
  const [showOrder, setShowOrder] = useState(false)
  const [first, ...rest] = restaurant.name.split(" ")

  return (
    <>
      <section
        className="sols-hero"
        id="home"
        aria-labelledby="sols-title"
      >
        <img
          src={inside}
          alt=""
          width="1536"
          height="1024"
          fetchPriority="high"
        />

        <div className="site-container sols-intro">

          <p className="sols-kicker">
            Madison, Wisconsin
          </p>

          <h1 id="sols-title">
            {first} <em>{rest.join(" ")}</em>
          </h1>

          <p className="sols-subtitle">
            Traditional Korean Restaurant
          </p>

          <div className="sols-actions">

            <Link to="/menu">
              View Menu <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowOrder(true)}
              className="border border-[#d2b27a] px-6 py-3
                         cursor-pointer hover:bg-[#d2b27a]
                         hover:text-black transition-colors"
            >
              Order Now
            </button>

          </div>
        </div>
      </section>

      {showOrder && (
        <OrderModal onClose={() => setShowOrder(false)} />
      )}
    </>
  )
}

export default Hero