import { useState } from 'react'
import { Panel } from './Art'

export default function Intro({ onOpen, onDone }) {
  const [open, setOpen] = useState(false)
  const handle = () => {
    if (open) return
    setOpen(true)
    onOpen()
    setTimeout(onDone, 2500)
  }
  return (
    <button id="intro" className={open ? 'open' : ''} aria-label="Open the invitation" onClick={handle}>
      <div className="door l"><Panel /></div><div className="door r"><Panel /></div>
      <svg className="bow" viewBox="0 0 200 150" fill="#e9c6d6" stroke="#a9546f"><path d="M92 60L55 140l20-8 12 14 18-80zM108 60l37 80-20-8-12 14-18-80z"/><path d="M100 55C60 5 5 15 15 55s55 25 85 5C130 80 175 95 185 55S140 5 100 55Z"/><rect x="85" y="42" width="30" height="30" rx="10"/></svg>
<span className="tap">Tap to open</span>
    </button>
  )
}
