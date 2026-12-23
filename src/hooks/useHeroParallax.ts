import { useEffect, useRef } from 'react'

export function useHeroParallax() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    let height = Math.max(1, hero.offsetHeight)
    let previous = -1

    const draw = () => {
      frame = 0
      const progress = Math.min(1, Math.max(0, window.scrollY / height))
      if (progress === previous) return
      previous = progress
      hero.style.setProperty('--hero-progress', String(progress))
    }

    function schedule() {
      if (frame || (previous === 1 && window.scrollY >= height)) return
      frame = requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(() => {
      height = Math.max(1, hero.offsetHeight)
      schedule()
    })

    const stop = () => {
      window.removeEventListener('scroll', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
      previous = -1
      hero.style.removeProperty('--hero-progress')
    }

    const sync = () => {
      if (!motion.matches) return stop()
      resize.observe(hero)
      schedule()
      window.addEventListener('scroll', schedule, { passive: true })
    }

    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return ref
}
