import { useEffect } from 'react'

// Fades [data-reveal] elements in the first time they scroll into view.
// Elements stay visible without JavaScript or with reduced motion, because the
// hidden starting state only applies under the `motion-reveal` class set here.
// Mark only elements whose className React never changes, or a re-render would
// drop the `is-revealed` class, and never an ancestor of a fixed-position dialog.
export function useReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return undefined

    const root = document.documentElement
    root.classList.add('motion-reveal')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -8% 0px' })

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))

    // Switching to reduced motion mid-visit shows everything at once.
    const handleMotionChange = (event) => {
      if (event.matches) root.classList.remove('motion-reveal')
    }
    reducedMotion.addEventListener('change', handleMotionChange)

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', handleMotionChange)
      root.classList.remove('motion-reveal')
    }
  }, [])
}
