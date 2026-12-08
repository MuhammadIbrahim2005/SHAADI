import { useCallback, useEffect, useRef, useState } from 'react'

const tune = [523,659,784,988,440,523,659,784,349,440,523,659,392,494,587,784]

// Original music-box melody generated in the browser
export default function useMusic() {
  const [on, setOn] = useState(false)
  const r = useRef({ ac: null, timer: 0, step: 0 })

  const note = (f, delay, len, vol) => {
    const { ac } = r.current
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain()
    o.frequency.value = f
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.02)
    g.gain.exponentialRampToValueAtTime(0.001, t + len)
    o.connect(g).connect(ac.destination)
    o.start(t)
    o.stop(t + len)
  }
  const play = useCallback((next) => {
    const A = window.AudioContext || window.webkitAudioContext
    if (!A) return
    const m = r.current
    m.ac ||= new A()
    clearInterval(m.timer)
    m.timer = 0
    if (next) {
      m.ac.resume()
      const beat = () => {
        const f = tune[m.step % 16]
        note(f, 0.05, 1.8, 0.12)
        if (m.step % 4 === 0) note(f / 4, 0.05, 2.6, 0.1)
        m.step++
      }
      beat()
      m.timer = setInterval(beat, 520)
    } else m.ac.suspend()
    setOn(next)
  }, [])
  const chime = () => r.current.timer && [1047,1319,1568].forEach((f, i) => note(f, i * 0.12, 1.5, 0.1))

  useEffect(() => {
    const hide = () => document.hidden && r.current.timer && play(false)
    document.addEventListener('visibilitychange', hide)
    return () => { document.removeEventListener('visibilitychange', hide); clearInterval(r.current.timer) }
  }, [play])

  return { on, play, chime }
}
