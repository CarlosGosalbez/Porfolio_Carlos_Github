import { useEffect } from 'react'

/** Fades [data-reveal] blocks in once. Uses a data attribute, which React re-renders leave alone. */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      ;(entry.target as HTMLElement).dataset.visible = ''
      observer.unobserve(entry.target)
    }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

/** Feeds the pointer position to every [data-glow] ancestor so CSS can light it up. */
export function usePointerGlow() {
  useEffect(() => {
    const move = (event: PointerEvent) => {
      let element = (event.target as Element).closest<HTMLElement>('[data-glow]')
      while (element) {
        const box = element.getBoundingClientRect()
        element.style.setProperty('--x', `${event.clientX - box.left}px`)
        element.style.setProperty('--y', `${event.clientY - box.top}px`)
        element = element.parentElement?.closest<HTMLElement>('[data-glow]') ?? null
      }
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])
}
