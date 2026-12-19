import { Link } from 'react-router-dom'
import restaurant from '../data/restaurant'
import inside from '../assets/inside.webp'
import './sols.css'

function Hero() {
  const [first, ...rest] = restaurant.name.split(" ")

  return (
    <section className="sols-hero" id="home" aria-labelledby="sols-title">
      <img src={inside} alt="" width="1536" height="1024" fetchPriority="high" />
      <div className="site-container sols-intro">
        <p className="sols-kicker">Madison, Wisconsin</p>
        <h1 id="sols-title">
          {first} <em>{rest.join(" ")}</em>
        </h1>
        <p className="sols-subtitle">Traditional Korean Restaurant &amp; Bar</p>
        <div className="sols-actions">
          <Link to="/menu">View Menu <span aria-hidden="true">→</span></Link>
          <Link to="/#visit">Visit Us</Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
