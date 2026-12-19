import { Link } from 'react-router-dom'
import storefront from '../assets/storefront.webp'
import restaurant from '../data/restaurant'
import './sols.css'

function About() {
  return (
    <section className="sols-about" id="about" aria-labelledby="sols-about-heading">
      <div className="site-container sols-story">
        <img
          src={storefront}
          alt={`The brick storefront and illuminated windows of ${restaurant.name} on East Mifflin Street`}
          loading="lazy"
          width="1672"
          height="940"
        />
        <div>
          <h2 id="sols-about-heading">About Us</h2>
          <p>
            Just steps from the Wisconsin State Capitol, {restaurant.name} serves
            traditional Korean cuisine in the heart of Madison.
          </p>
          <p>
            We're a small, local restaurant offering a cozy, family-friendly space
            to enjoy the comforting flavors of Korea. From hearty soups and stews
            to sizzling stone bowl bibimbap and hot pots shared around the table,
            our menu brings together the dishes that make Korean food feel like home.
          </p>
          <p>
            Whether you're discovering Korean cuisine for the first time or
            returning for a familiar favorite, we welcome you to our table.
          </p>
          <Link to="/menu">View Our Menu <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}

export default About
