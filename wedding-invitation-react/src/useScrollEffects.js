import { useEffect, useState } from 'react'

export default function useScrollEffects(opened) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!opened) return
    // classList is used so React re-renders don't reset the reveal
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -5% 0px' })
    document.querySelectorAll('.rv, .flora').forEach((el) => io.observe(el))
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', scroll) }
  }, [opened])

  return progress
}
