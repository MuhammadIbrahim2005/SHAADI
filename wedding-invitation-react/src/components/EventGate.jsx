import { useState } from 'react'
import { Panel } from './Art'

export default function EventGate({ name, day, weekday, arrival, onOpen }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="gatebox rv">
      <div className="ev" ref={(el) => el && (el.inert = !open)}>
        <h3>{name}</h3><p className="day">{day}</p><p>December 2026<br />{weekday}</p>
        <small>Guest arrival</small><strong>{arrival}</strong><small>Lunch</small><strong>1:00 PM</strong>
      </div>
      <button className={open ? 'gate open' : 'gate'} disabled={open} aria-label={`Open the ${name} details`}
        onClick={() => { setOpen(true); onOpen() }}>
        <span className="leafdoor l"><Panel /></span><span className="leafdoor r"><Panel /></span>
        <span className="seal">{name}<small>Tap to open</small></span>
      </button>
    </div>
  )
}
