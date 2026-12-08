import { useEffect, useState } from 'react'

export default function Countdown({ title, end }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const t = Math.floor(Math.max(0, Date.parse(end) - now) / 1000)
  const parts = [['Days', t / 86400], ['Hours', (t % 86400) / 3600], ['Minutes', (t % 3600) / 60], ['Seconds', t % 60]]
  return (
    <>
      <h2 className="rv">Until the {title}</h2>
      <div className="cd rv">
        {parts.map(([label, v]) => <div key={label}><b>{Math.floor(v)}</b><span>{label}</span></div>)}
      </div>
    </>
  )
}
