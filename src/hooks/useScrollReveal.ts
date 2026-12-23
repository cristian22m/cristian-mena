import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    if (!motion.matches || !('IntersectionObserver' in window)) return

    const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
      .filter(block => block.getBoundingClientRect().top >= window.innerHeight)

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.setAttribute('data-reveal', 'shown')
      }
    }, { rootMargin: '0px 0px -24px' })

    for (const block of blocks) {
      block.dataset.reveal = 'waiting'
      observer.observe(block)
    }

    function stop() {
      observer.disconnect()
      for (const block of blocks) block.dataset.reveal = ''
    }

    motion.addEventListener('change', stop, { once: true })
    return () => {
      motion.removeEventListener('change', stop)
      stop()
    }
  }, [])
}
