import { useEffect, useRef } from 'react'
import { mountCarousel } from './solsSlides.js'
import './carousel.css'

const photos = import.meta.glob('../assets/table/*.webp', {
  eager: true, query: '?url', import: 'default',
})

export default function FeaturedDishes() {
  const root = useRef(null)
  useEffect(() => mountCarousel(root.current, photos), [])
  return (
    <section
      id="featured"
      className="sols-show"
      ref={root}
      aria-roledescription="carousel"
      aria-label="Food, drinks and dining information"
    />
)
}
