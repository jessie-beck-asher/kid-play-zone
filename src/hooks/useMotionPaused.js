import { useEffect, useState } from 'react'

/**
 * Tracks the `motion-paused` class that PauseMotion toggles on <html>.
 * CSS alone can't pause GIF frame decoding, so components with GIFs
 * need this to know when to freeze them in JS.
 */
export default function useMotionPaused() {
  const [paused, setPaused] = useState(() =>
    document.documentElement.classList.contains('motion-paused'),
  )

  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => {
      setPaused(root.classList.contains('motion-paused'))
    })
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return paused
}
