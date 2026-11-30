import { useEffect } from 'react'

export function useHashFocus() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href?.startsWith('#')) return
      const element = document.getElementById(href.slice(1))
      if (!element) return
      window.requestAnimationFrame(() => {
        element.focus({ preventScroll: true })
      })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
