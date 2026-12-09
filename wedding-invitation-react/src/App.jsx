import { useEffect, useState } from 'react'
import Intro from './components/Intro'
import Countdown from './components/Countdown'
import EventGate from './components/EventGate'
import { Flora } from './components/Art'
import useMusic from './useMusic'
import useScrollEffects from './useScrollEffects'

const petals = Array.from({ length: 14 }, () => ({
  left: `${Math.random() * 100}vw`,
  animationDuration: `${8 + Math.random() * 8}s`,
  animationDelay: `${-Math.random() * 14}s`,
}))

export default function App() {
  const [opened, setOpened] = useState(false)
  const [intro, setIntro] = useState(true)
  const { on, play, chime } = useMusic()
  const progress = useScrollEffects(opened)

  useEffect(() => { if (opened) document.body.classList.remove('locked') }, [opened])

  const open = () => {
    window.scrollTo(0, 0)
    play(true)
    setTimeout(() => setOpened(true), 1300)
  }

  return (
    <>
      {intro && <Intro onOpen={open} onDone={() => setIntro(false)} />}
      <div id="bar" style={{ transform: `scaleX(${progress})` }} />
      <button id="sound" hidden={!opened} aria-pressed={on} onClick={() => play(!on)}>♫ Sound {on ? 'on' : 'off'}</button>
      {opened && petals.map((style, i) => <i key={i} className="petal" style={style} />)}
      <main className="page">
        <section className="hero"><Flora /><div className="card rv">
          <p className="serif host rv">Mr. &amp; Mrs. Dr. Sher Afgun Khan</p><p className="it rv">cordially invite you to the<br /> Wedding ceremony of their beloved daughter</p>
          <h1 className="rv"><span>Zainab Muhammad</span><span className="it">with</span><span> Abdul Qadeer Khan</span></h1></div><Flora flip /></section>
        <section>
          <Countdown title="Nikkah" end="2026-12-24T12:00:00+05:00" />
          <div style={{ height: 44 }} />
          <Countdown title="Barat" end="2026-12-26T12:30:00+05:00" />
        </section>
        <section>
          <h2 className="rv">Events</h2>
          <EventGate name="Nikkah" day="24" weekday="Thursday" arrival="12:00 PM" onOpen={chime} />
          <EventGate name="Barat" day="26" weekday="Saturday" arrival="12:30 PM" onOpen={chime} />
        </section>
        <section><h2 className="rv">Venue</h2><div className="venue rv"><svg className="art" viewBox="0 0 220 130" aria-hidden="true" fill="#f1dfe8" stroke="#6f8f77" strokeWidth="1.5"><ellipse cx="24" cy="82" rx="11" ry="36" fill="#b9cdbd" /><ellipse cx="196" cy="82" rx="11" ry="36" fill="#b9cdbd" /><path d="M5 118H215M20 124H200" /><path d="M55 55L110 22l55 33zM62 55h96v63H62z" /><path d="M78 62v50M99 62v50M121 62v50M142 62v50" /></svg><h3>Nikkah</h3><p className="name">La Sortie</p><p>Naval Anchorage Club Islamabad</p><a className="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=La+Sortie+Naval+Anchorage+Club+Islamabad">View on map</a></div><div className="venue rv"><svg className="art" viewBox="0 0 220 130" aria-hidden="true" fill="#f1dfe8" stroke="#6f8f77" strokeWidth="1.5"><ellipse cx="24" cy="82" rx="11" ry="36" fill="#b9cdbd" /><ellipse cx="196" cy="82" rx="11" ry="36" fill="#b9cdbd" /><path d="M5 118H215M20 124H200" /><path d="M45 62L110 24l65 38zM52 62h116v56H52z" /><path d="M98 118V94a12 12 0 0124 0v24M65 76h20v20H65zM135 76h20v20h-20z" /></svg><h3>Barat</h3><p className="name">Raja Adeel Abbasi Farm House</p><p>Peach Street, Lakhwal, Bani Gala, Islamabad</p><a className="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Raja+Adeel+Abbasi+Farm+House+Peach+Street+Lakhwal+Bani+Gala+Islamabad">View on map</a></div></section>
        <footer><p className="it rv">Your presence and prayers will make our joy complete</p><p>Please remember the couple in your duas.</p><p className="cr">All rights reserved by @MuhammadIbrahim</p><Flora flip /></footer>
      </main>
    </>
  )
}
