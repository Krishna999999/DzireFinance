import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — attaches an IntersectionObserver to an element and flips
 * `inView` to true the first time it enters the viewport. Pair with the
 * `.reveal` / `.in-view` CSS classes for a gentle fade-up on scroll.
 */
export default function useReveal(options) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.15, ...options }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return [ref, inView]
}
