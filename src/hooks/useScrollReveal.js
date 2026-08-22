import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref + boolean indicating whether the element
 * has scrolled into view (one-shot, stays true once revealed).
 *
 * @param {number} threshold  0–1, fraction visible before trigger
 * @param {string} rootMargin  IntersectionObserver rootMargin
 */
export default function useScrollReveal(threshold = 0.15, rootMargin = '0px 0px -40px 0px') {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)          // one-shot
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, visible]
}
