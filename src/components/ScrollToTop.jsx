import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1))

      if (element) {
        element.scrollIntoView({ behavior: 'auto' })
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })
    }
  }, [pathname, hash])

  return null
}

export default ScrollToTop