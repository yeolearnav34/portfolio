import { useEffect } from 'react'
import { scrollProgress } from '../scroll.ts'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.ts'

export function useScrollProgress() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    if (reduced) {
      scrollProgress.current = 0
      root.style.setProperty('--scroll', '0')
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      scrollProgress.current = next
      root.style.setProperty('--scroll', next.toFixed(4))
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [reduced])
}
