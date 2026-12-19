import Hero from '../components/Hero'
import About from '../components/About'
import FeaturedDishes from '../components/FeaturedDishes'
import Location from '../components/Location'
import Hiring from '../components/Hiring'

function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <FeaturedDishes />
      <Location />
      <Hiring />
    </main>
  )
}

export default Home