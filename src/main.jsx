import { createRoot } from 'react-dom/client'
import { useState, useEffect, useRef } from 'react'
import { events, venues, maps, yes, no } from './data'
import './styles.css'

const Mark = ({ className = '' }) => <img className={className} src={`${import.meta.env.BASE_URL}monogram.webp`} alt="Taranpreet and Harjasjot monogram" />
const Out = ({ href, children, className = 'link' }) => <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>

function Reveal({ children, className = '' }) {
  const ref = useRef()
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      ref.current.classList.add('in')
      return
    }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current.classList.add('in'); o.disconnect() } }, { threshold: .15 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className={'reveal ' + className}>{children}</div>
}

function Cover({ open, onOpen }) {
  return <div className={'cover' + (open ? ' open' : '')} inert={open ? '' : undefined}>
    <div className="panel left" /><div className="panel right" />
    <div className="front">
      <Mark />
    <p className="cover-family">TOGETHER WITH THEIR FAMILIES</p>
    <h1 className="cover-names"><span>Taranpreet</span><span className="ampersand">&amp;</span><span>Harjasjot</span></h1>
    <p className="cover-date">24 January 2027 <span aria-hidden="true">·</span> Mohali</p>
    <p className="cover-celebration">A celebration of love</p>
    <button type="button" onClick={onOpen}>OPEN INVITATION <span aria-hidden="true">→</span></button>
    </div>
  </div>
}

function App() {
  const [open, setOpen] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicUnavailable, setMusicUnavailable] = useState(false)
  const [musicError, setMusicError] = useState('')
  const main = useRef()
  const audio = useRef()

  function playMusic() {
    if (!audio.current || musicUnavailable) return
    audio.current.play().then(() => {
      setMusicError('')
    }).catch(error => {
      if (error.name === 'NotAllowedError') {
        setMusicError('Tap the music button to allow playback.')
      } else if (!audio.current.error) {
        setMusicError('Background music could not be played. Please try again.')
      }
    })
  }

  function openInvitation() {
    setOpen(true)
    playMusic()
  }

  function handleMusicError() {
    setMusicUnavailable(true)
    setMusicPlaying(false)
    setMusicError('Music could not be loaded. Add music.mp3 to the public folder.')
  }

  useEffect(() => {
    document.body.style.overflow = open ? '' : 'hidden'
    if (open) main.current.focus({ preventScroll: true })
  }, [open])
  return <>
    <Cover open={open} onOpen={openInvitation} />
    <audio
      ref={audio}
      src={`${import.meta.env.BASE_URL}music.mp3`}
      loop
      preload="none"
      onPlay={() => setMusicPlaying(true)}
      onPause={() => setMusicPlaying(false)}
      onError={handleMusicError}
    />
    <div ref={main} tabIndex="-1" inert={open ? undefined : ''}>
      <nav aria-label="Invitation sections"><a href="#day">The day</a><a href="#venues">Venues</a><a href="#rsvp">RSVP</a></nav>
      <header>
        <Mark className="hero" />
        <p className="eyebrow">A celebration of love &amp; family</p>
        <p className="host">With the blessings of our families, Sdn. Kamaljit Kaur invites you to the wedding of her granddaughter</p>
        <h2 className="names">Taranpreet Kaur<i>&amp;</i>Harjasjot Singh</h2>
        <p className="date">Sunday, 24 January 2027 <span>·</span> Mohali</p>
        <div className="gold-rule" aria-hidden="true" />
      </header>
      <main>
        <section id="day" className="day-section"><Reveal><p className="eyebrow">Sunday · 24 January 2027</p><h2>The wedding day</h2><p className="section-intro">We look forward to celebrating together.</p></Reveal>
          <ol>{events.map(([name, time, half, v], index) => <li key={name}><Reveal className="card">
            <p className="event-number">0{index + 1}</p>
            <div className="event-details">
              <p className="time">{time}<small>{half}</small></p>
              <h3>{name}</h3><p className="event-date">Sunday, 24 January</p><p className="where">{v.name}</p>
              <Out href={maps(v)}>View directions <span aria-hidden="true">↗</span></Out>
            </div>
          </Reveal></li>)}</ol>
        </section>
        <section id="venues" className="venue-section"><Reveal><p className="eyebrow">Join us in Mohali</p><h2>Where to find us</h2>
          <div className="places">{venues.map(([use, v]) => <article key={v.name}>
            <p className="venue-use">{use}</p><h3>{v.name}</h3><p className="venue-address">{v.area}</p><Out className="btn" href={maps(v)}>Get directions <span aria-hidden="true">↗</span></Out>
          </article>)}</div></Reveal>
        </section>
        <section id="rsvp" className="rsvp-section"><Reveal><p className="eyebrow">Kindly reply</p><h2>Will you join us?</h2>
          <p>Your presence and blessings would mean so much. Reply on WhatsApp; you can review the message before sending.</p>
          <div className="actions"><Out className="btn solid" href={yes}>Joyfully accept</Out><Out className="btn" href={no}>Send regrets</Out></div>
        </Reveal></section>
      </main>
      <footer className="studio-credit">
        <p className="studio-intro">THE WEDDING INVITATION IS CRAFTED BY</p>
        <div className="studio-rule" aria-hidden="true" />
        <p className="studio">NATIONAL VIDEO</p>
        <p className="studio-description">Wedding Films &amp; Photography</p>
        <Out className="instagram-link" href="https://www.instagram.com/national_video_aps/">FOLLOW ON INSTAGRAM <span aria-hidden="true">↗</span></Out>
      </footer>
    </div>
    <div className="music-control" inert={open ? undefined : ''}>
      {musicError && <p className="music-status" role="status">{musicError}</p>}
      <button
        className={'music-button' + (musicPlaying ? ' is-playing' : '')}
        type="button"
        aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={musicPlaying}
        disabled={musicUnavailable}
        onClick={() => {
          if (musicPlaying) audio.current.pause()
          else playMusic()
        }}
      >
        <span aria-hidden="true">♫</span>
      </button>
    </div>
  </>
}
createRoot(document.getElementById('root')).render(<App />)
