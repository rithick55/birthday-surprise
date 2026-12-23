
import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import {
  Music2, VolumeX, Sparkles, ArrowRight, X, Heart, RotateCcw,
  LockKeyhole, Gift, Images, Languages, Palette, Check
} from 'lucide-react'

const photos = [
  '/photos/photo1.webp',
  '/photos/photo2.jpg',
  '/photos/photo3.jpg',
  '/photos/photo4.jpg',
  '/photos/photo5.jpg',
  '/photos/photo6.jpg',
  '/photos/photo7.jpg',
  '/photos/photo8.jpg'
]

const photoSlogans = [
  '“Side by side, every moment becomes a memory.”',
  '“Your smile makes ordinary days unforgettable.”',
  '“The best adventures are better when shared.”',
  '“Brothers by bond, best friends by choice.”',
  '“A little laughter, a lifetime of memories.”',
  '“Every picture tells a story only we understand.”',
  '“Through every season, the bond stays strong.”',
  '“More memories to make, more reasons to smile.”'
]

const tamilWish = 'இனிய பிறந்தநாள் வாழ்த்துகள், அண்ணா💕! உன் வாழ்க்கை முழுவதும் மகிழ்ச்சி, அன்பு, ஆரோக்கியம், வெற்றி என அனைத்தும் நிறைந்திருக்கட்டும். நீ நினைக்கும் ஒவ்வொரு கனவும் நனவாகி, ஒவ்வொரு நாளும் புதிய நம்பிக்கையையும் அழகான நினைவுகளையும் தரட்டும். எப்போதும் இப்படியே சிரித்துக் கொண்டும், உன் தனித்துவத்துடன் உயர்ந்தும் இரு. உனக்கான இந்த நாள் அளவற்ற சந்தோஷத்தால் நிரம்பியதாக அமையட்டும். அன்புடன் — உன் தம்பி & குடும்பம்!'

const englishWish = 'Happy Birthday, Brother💕! May your life always be filled with happiness, love, good health, and success. May every dream you hold find its way to reality, and may each new day bring fresh hope and beautiful memories. Keep smiling, keep being wonderfully you, and keep reaching for the stars. Wishing you a day overflowing with joy and a year full of amazing moments. With love — your brother & family!'

const palettes = [
  { id: 'pink-gold', name: 'Pink & Gold', colors: ['#FF4F93', '#F5B301', '#FFF1F6'] },
  { id: 'party-pop', name: 'Party Pop', colors: ['#2F5BFF', '#FFC93C', '#FF5E5B', '#2EC4B6', '#FFF8E7'] },
  { id: 'sunset-fiesta', name: 'Sunset Fiesta', colors: ['#FF6B35', '#F7B801', '#E63946', '#6A0DAD', '#FFF4E0'] },
  { id: 'midnight', name: 'Midnight Celebration', colors: ['#1B1B3A', '#FFD700', '#FF4F93', '#00D4FF'] },
  { id: 'candy-mint', name: 'Candy Mint', colors: ['#00C9A7', '#FF8FAB', '#FFD166', '#845EC2', '#F4FFFB'] }
]

function ThemePicker({ theme, setTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="theme-picker">
      <button className="theme-trigger" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <Palette size={16} /><span>Appearance</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="theme-panel glass"
            initial={{ opacity: 0, y: -8, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: .96 }}
          >
            <div className="theme-panel-title">CHOOSE YOUR PARTY LOOK</div>
            {palettes.map(p => (
              <button
                key={p.id}
                className={`theme-option ${theme === p.id ? 'selected' : ''}`}
                onClick={() => {
                  setTheme(p.id)
                  setOpen(false)
                }}
              >
                <span className="swatches">
                  {p.colors.map((c, i) => <i key={i} style={{ background: c }} />)}
                </span>
                <span>{p.name}</span>
                {theme === p.id && <Check size={15} className="theme-check" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Fireworks({ burst = false }) {
  return (
    <div className={`fireworks-layer ${burst ? 'burst-now' : ''}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map(n => (
        <span className={`firework firework-${n}`} key={n}>
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              style={{
                '--angle': `${i * 22.5}deg`,
                '--spark': ['#FFD166', '#FF4F93', '#00D4FF', '#FFF1A8'][n % 4]
              }}
            />
          ))}
        </span>
      ))}
      {burst && <div className="screen-flash" />}
    </div>
  )
}

function GiftBlast() {
  const colors = ['#ffd166', '#ff4f93', '#52e5ff', '#ffffff', '#b58aff', '#ff784e']
  return (
    <div className="mega-blast" aria-hidden="true">
      <div className="mega-flash" />
      {[0, 1, 2].map(i => <div key={i} className="mega-ring" style={{'--delay': `${i * 130}ms`}} />)}
      {Array.from({ length: 72 }, (_, i) => {
        const angle = i * Math.PI * 2 / 72
        const radius = 0.65 + (i % 5) * .14
        return <i key={i} className="mega-spark" style={{
          '--x': `${Math.cos(angle) * 65 * radius}vw`,
          '--y': `${Math.sin(angle) * 65 * radius}vh`,
          '--color': colors[i % colors.length], '--delay': `${(i % 6) * 24}ms`,
          '--spin': `${i % 2 ? 320 : -320}deg`
        }} />
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * Math.PI / 6
        return <span key={i} className="mega-cracker" style={{
          '--x': `${Math.cos(angle) * 40}vw`, '--y': `${Math.sin(angle) * 38}vh`,
          '--color': colors[i % colors.length], '--delay': `${100 + (i % 4) * 100}ms`
        }}>✹</span>
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const angle = i * Math.PI / 5
        return <span key={i} className="mega-ribbon" style={{
          '--x': `${Math.cos(angle) * 60}vw`, '--y': `${Math.sin(angle) * 50}vh`,
          '--color': colors[i % colors.length], '--spin': `${i % 2 ? 540 : -540}deg`
        }} />
      })}
    </div>
  )
}

function Confetti({ count = 34 }) {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            '--x': `${(i * 37) % 100}%`,
            '--delay': `${(i % 13) * -.7}s`,
            '--duration': `${6 + (i % 6)}s`,
            '--hue': `${(i * 47) % 360}`,
            '--size': `${5 + (i % 5)}px`
          }}
        />
      ))}
    </div>
  )
}

function Balloons({ count = 7 }) {
  return (
    <div className="balloon-layer" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="balloon"
          style={{
            '--x': `${(i * 17 + 5) % 96}%`,
            '--delay': `${i * -1.8}s`,
            '--duration': `${10 + (i % 4) * 2}s`,
            '--balloon': ['#ff719b', '#8d7bff', '#ffc66d', '#55d6c2', '#f48bcd'][i % 5]
          }}
        />
      ))}
    </div>
  )
}

function MusicControl({ audioRef, playing, audioAvailable }) {
  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || !audioAvailable) return

    if (!audio.paused) {
      audio.pause()
      return
    }

    try {
      await audio.play()
    } catch (error) {
      console.warn('Music could not be started. Check public/music/birthday.mp3', error)
    }
  }

  const label = !audioAvailable ? 'Add music file' : playing ? 'Music on' : 'Music off'

  return (
    <button
      className={`music-control ${playing ? 'is-playing' : ''} ${!audioAvailable ? 'music-unavailable' : ''}`}
      onClick={toggle}
      aria-label={label}
      aria-pressed={playing}
      title={!audioAvailable ? 'Add your MP3 at public/music/birthday.mp3' : label}
    >
      {playing ? <Music2 size={17} /> : <VolumeX size={17} />}
      <span>{label}</span>
    </button>
  )
}

function Passcode({ onUnlock, onInteract }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)

  const submit = e => {
    e.preventDefault()
    onInteract()

    if (code === '2005') {
      onUnlock()
    } else {
      setError(true)
      setCode('')
      setTimeout(() => setError(false), 850)
    }
  }

  return (
    <motion.main
      className="screen center-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="ambient-orb orb-one" />
      <div className="ambient-orb orb-two" />

      <div className="intro-card glass">
        <div className="eyebrow"><Sparkles size={14} /> A LITTLE SURPRISE, JUST FOR YOU</div>
        <div className="hero-star">✦</div>
        <p className="kicker">SOMEONE SPECIAL IS CELEBRATING</p>
        <h1 className="intro-title">A day made<br /><em>just for you.</em></h1>
        <p className="muted intro-copy">
          A little journey through smiles, memories, and wishes.<br />
          Ready to unwrap your surprise?
        </p>

        <form onSubmit={submit} className="pass-form">
          <label htmlFor="passcode">ENTER THE SECRET PASSCODE</label>
          <div className={`pass-input ${error ? 'shake' : ''}`}>
            <LockKeyhole size={17} />
            <input
              id="passcode"
              type="password"
              inputMode="numeric"
              maxLength="4"
              placeholder="••••"
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <button type="submit" aria-label="Unlock"><ArrowRight size={19} /></button>
          </div>
          <div className="error-slot">
            {error ? 'That’s not quite it. Try again!' : 'A four-digit key opens the magic.'}
          </div>
        </form>

        <div className="tiny-footer">MADE WITH LOVE <span>✦</span> FOR ANNA</div>
      </div>
    </motion.main>
  )
}

function GiftPage({ onOpen }) {
  const [progress, setProgress] = useState(0)
  const [burst, setBurst] = useState(false)

  const timer = useRef(null)
  const interval = useRef(null)
  const opened = useRef(false)

  const clearHold = () => {
    clearTimeout(timer.current)
    clearInterval(interval.current)
    timer.current = null
    interval.current = null
  }

  const start = e => {
    e.preventDefault()

    if (opened.current || timer.current) return

    e.currentTarget.setPointerCapture?.(e.pointerId)
    setProgress(0)

    const startAt = Date.now()

    interval.current = setInterval(() => {
      setProgress(Math.min(100, ((Date.now() - startAt) / 1500) * 100))
    }, 20)

    timer.current = setTimeout(() => {
      opened.current = true
      clearHold()

      setProgress(100)
      setBurst(true)

      // Trigger a short multi-pulse vibration on supported phones.
      // The CSS screen shake below provides the visual equivalent on desktop.
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate([140, 55, 190, 55, 260, 80, 120])
      }

      // Show the blast before moving to the birthday page.
      setTimeout(() => {
        onOpen()
      }, 2200)

    }, 1500)
  }

  const stop = () => {
    if (opened.current) return

    clearHold()
    setProgress(0)
  }

  useEffect(() => {
    return () => clearHold()
  }, [])

  return (
    <motion.main
      className={`screen center-screen gift-stage ${burst ? 'gift-stage-burst' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: .96 }}
    >
      <Confetti count={burst ? 160 : 45} />
      <Balloons count={burst ? 20 : 8} />
      <Fireworks burst={burst} />

      {burst && createPortal(<GiftBlast />, document.body)}

      <div className="stage-heading">
        <div className="eyebrow">
          <Gift size={14} /> YOUR SURPRISE AWAITS
        </div>

        <h2>
          Something wonderful<br />
          <em>is waiting inside.</em>
        </h2>

        <p className="muted">
          Press and hold the gift to unwrap your surprise.
        </p>
      </div>

      <button
        className={`gift-button ${burst ? 'gift-opened' : ''}`}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
        onContextMenu={e => e.preventDefault()}
        aria-label="Press and hold to open the gift"
      >
        <div className="gift-glow" />

        <div className="gift-bow">
          <i />
          <b />
        </div>

        <div className="gift-lid" />

        <div className="gift-box">
          <span />
          <i />
        </div>

        <div className="gift-spark spark-a">✦</div>
        <div className="gift-spark spark-b">✧</div>

        <div className="hold-ring">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" />

            <circle
              className="progress-ring"
              cx="50"
              cy="50"
              r="46"
              style={{
                strokeDashoffset: 289 - progress * 2.89
              }}
            />
          </svg>

          <span>{Math.round(progress)}%</span>
        </div>
      </button>

      <p className="hold-caption">
        {burst
          ? 'SURPRISE UNLOCKED!'
          : progress > 0
            ? 'KEEP HOLDING…'
            : '1.5 SECONDS OF MAGIC'}
      </p>
    </motion.main>
  )
}

/* Birthday celebration automatically runs through all cake animations. */
function Celebration({ onExplore }) {
  const [phase, setPhase] = useState('lit')
  const [reminder, setReminder] = useState(0)
  const [showCutPopup, setShowCutPopup] = useState(false)
  const [cutEnabled, setCutEnabled] = useState(false)
  const [cutProgress, setCutProgress] = useState(0)

  const cakeRef = useRef(null)
  const dragStart = useRef(null)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn, ms) => { timers.current.push(window.setTimeout(fn, ms)) }

  // Remind him every five seconds until he blows the candles.
  useEffect(() => {
    if (phase !== 'lit') return

    const timer = setInterval(() => {
      setReminder(v => v + 1)
    }, 5000)

    return () => clearInterval(timer)
  }, [phase])

  // Blow candles only after clicking the button.
  const blowCandles = () => {
    if (phase !== 'lit') return

    setPhase('blown')

    later(() => setShowCutPopup(true), 1000)
  }

  // Open cake cutting.
  const startCutting = () => {
    setShowCutPopup(false)
    setCutEnabled(true)
    setPhase('cutting')
  }

  const getPointerPosition = e => {
    const rect = cakeRef.current.getBoundingClientRect()

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }

  // Start dragging across the cake.
  const handleCutStart = e => {
    if (!cutEnabled || phase !== 'cutting') return

    e.preventDefault()

    e.currentTarget.setPointerCapture?.(e.pointerId)

    dragStart.current = getPointerPosition(e)
    setCutProgress(0)
  }

  const handleCutMove = e => {
    if (!dragStart.current || phase !== 'cutting') return

    const current = getPointerPosition(e)

    const distance = Math.hypot(
      current.x - dragStart.current.x,
      current.y - dragStart.current.y
    )

    setCutProgress(Math.min(100, distance * 1.5))
  }

  // Finish cutting.
  const handleCutEnd = e => {
    if (!dragStart.current || phase !== 'cutting') return

    // Measure the final pointer position here; React state may not have
    // committed the last pointer-move update before pointer-up.
    const end = getPointerPosition(e)
    const distance = Math.hypot(
      end.x - dragStart.current.x,
      end.y - dragStart.current.y
    )
    const completed = distance >= 24 || cutProgress >= 35
    dragStart.current = null

    if (!completed) {
      setCutProgress(0)
      return
    }

    setCutEnabled(false)
    setPhase('slice')

    // Slice travels toward the viewer, then visibly receives one bite.
    later(() => {
      setPhase('bite')
      later(() => setPhase('cream'), 1100)
    }, 1700)
  }

  // Cream spreads over the screen before the gallery opens.
  useEffect(() => {
    if (phase !== 'cream') return
    const timer = window.setTimeout(() => onExplore(), 2600)
    return () => clearTimeout(timer)
  }, [phase, onExplore])

  return (
    <motion.main
      className={`screen celebration-screen cake-phase-${phase}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: .96 }}
    >
      <Confetti count={phase === 'flash' ? 180 : 55} />
      <Balloons count={phase === 'flash' ? 20 : 10} />

      <Fireworks burst={phase === 'flash'} />

      {phase === 'flash' && (
        <div className="birthday-final-flash" />
      )}

      <div className="celebration-content">

        <div className="eyebrow">
          <Sparkles size={14} /> TODAY IS ALL ABOUT YOU
        </div>

        <h1 className="birthday-title">
          HAPPY 21ST BIRTHDAY<br />
          <em>THARUNKARTHICK!</em>
        </h1>

        <p className="birthday-subtitle">
          Another year. More dreams. A thousand reasons to celebrate you.
        </p>

        {/* CAKE */}

        <div
          className={`cake-wrap interactive-cake ${cutEnabled ? 'cake-ready-to-cut' : ''}`}
          ref={cakeRef}
          onPointerDown={handleCutStart}
          onPointerMove={handleCutMove}
          onPointerUp={handleCutEnd}
          onPointerCancel={handleCutEnd}
        >

          <div className="cake-aura" />

          {phase === 'lit' && <div className="cake-candles">
            {Array.from({ length: 5 }, (_, i) => (
              <span className="candle" key={i}>
                <i className="candle-flame" />
              </span>
            ))}
          </div>}

          {phase === 'lit' && <div className="cake-flames">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} />
            ))}
          </div>}

          <div className="cake-top">
            <span className="cake-decoration">✦ ✧ ✦</span>
          </div>

          <div className="cake-middle">
            <span>HAPPY</span>
          </div>

          <div className="cake-bottom">
            <span>21</span>
          </div>

          <div className="cake-plate" />

          {(phase === 'cutting' ||
            phase === 'slice' ||
            phase === 'bite') && (
            <div className="interactive-cut-line" />
          )}

          {/* ONLY ONE FLYING SLICE */}

          {(phase === 'slice' || phase === 'bite') && (
            <div className="flying-cake-slice">
              <div className="flying-slice-cream" />
              <span>🍰</span>
            </div>
          )}

        </div>

        {/* MESSAGES */}

        <div className="cake-message" aria-live="polite">

          {phase === 'lit' && (
            <>
              🕯️ Make a wish! Blow out your birthday candles!

              {reminder > 0 && (
                <div className="blow-reminder">
                  Your birthday wish is waiting! 💕
                </div>
              )}
            </>
          )}

          {phase === 'blown' &&
            '✨ Your birthday wish is on its way!'}

          {phase === 'cutting' &&
            '👇 Drag your finger across the cake to cut it!'}

          {phase === 'slice' &&
            '🎂 Your special slice is coming towards you!'}

          {phase === 'bite' &&
            '😋 Enjoy your birthday cake! One special bite!'}

          {phase === 'cream' && '🎂 A sweet surprise awaits!'}

        </div>

        {/* BLOW BUTTON */}

        {phase === 'lit' && (
          <button
            className="blow-candles-button"
            onClick={blowCandles}
          >
            🌬️ Blow Out Candles
          </button>
        )}

        <div className="wish-tag">
          <Heart size={14} fill="currentColor" />
          WISH BIG. LAUGH LOUD. SHINE ALWAYS.
        </div>

      </div>

      {phase === 'cream' && createPortal(
        <div className="cake-cream-transition" aria-hidden="true">
          <svg viewBox="0 0 400 800" preserveAspectRatio="none" className="cream-sheet">
            <defs>
              <linearGradient id="creamFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff9e9" />
                <stop offset="55%" stopColor="#ffe2ed" />
                <stop offset="100%" stopColor="#ffc4d8" />
              </linearGradient>
            </defs>
            <path fill="url(#creamFill)" d="M0 0 H400 V800 H0 Z" />
            <path fill="#f6b4cf" d="M0 0 H400 V105 Q375 150 355 105 Q338 75 326 155 Q310 215 292 150 Q275 95 255 145 Q238 195 220 125 Q200 90 182 175 Q165 225 145 155 Q125 105 105 145 Q88 185 70 120 Q50 80 30 145 Q15 175 0 130 Z" />
            <path fill="#fffaf2" opacity=".8" d="M0 0 H400 V75 Q370 120 350 80 Q330 55 315 115 Q295 160 280 100 Q260 70 240 110 Q220 145 205 95 Q185 60 165 125 Q145 160 125 100 Q100 65 80 110 Q60 140 40 90 Q20 60 0 100 Z" />
          </svg>
          <div className="cream-transition-title">Sweet memories ✨</div>
        </div>, document.body
      )}

      {/* CUTTING POPUP */}

      <AnimatePresence>
        {showCutPopup && (
          <motion.div
            className="cake-popup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="cake-popup glass"
              initial={{ scale: .7, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: .7, opacity: 0 }}
            >
              <div className="popup-cake-icon">🎂</div>

              <h2>Time to cut your cake!</h2>

              <p>
                Your birthday wish is made.
                Now it's time to cut your special cake!
              </p>

              <button
                className="primary-button"
                onClick={startCutting}
              >
                Let's Cut the Cake ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.main>
  )
}

function Gallery({ onContinue }) {
  const [active, setActive] = useState(null)
  const [loaded, setLoaded] = useState({})
  const [viewed, setViewed] = useState([])
  const [showNext, setShowNext] = useState(false)

  const [direction, setDirection] = useState(1)
  const touchStart = useRef(null)
  const allViewed = viewed.length === photos.length

  useEffect(() => {
    if (active === null && !showNext) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [active, showNext])

  const navigate = delta => {
    setDirection(delta)
    if (active === null) return
    if (showNext) return
    if (active === photos.length - 1 && delta > 0) {
      setShowNext(true)
      return
    }
    const next = (active + delta + photos.length) % photos.length
    setActive(next)
    setViewed(previous => previous.includes(next) ? previous : [...previous, next])
  }

  const openPhoto = index => {
    setDirection(1)
    setActive(index)
    setViewed(previous => previous.includes(index) ? previous : [...previous, index])
  }

  useEffect(() => {
    const close = e => {
      if (e.key === 'Escape') {
        if (showNext) setShowNext(false)
        else setActive(null)
        return
      }
      if (showNext) return
      if (e.key === 'ArrowRight') navigate(1)
      if (e.key === 'ArrowLeft') navigate(-1)
    }

    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [active, showNext])

  return (
    <motion.main
      className="screen gallery-screen"
      initial={{ opacity: 0, x: 25 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -25 }}
    >
      <div className="gallery-head">
        <div className="eyebrow"><Images size={14} /> THE LITTLE THINGS WE KEEP</div>
        <h2>Moments worth <em>keeping.</em></h2>
        <p className="muted">Eight little windows into the memories that make life beautiful.</p>
        <div className="gallery-counter">
          {viewed.length} / 8 MEMORIES VIEWED
        </div>
      </div>

      <div className="photo-grid">
        {photos.map((src, i) => (
          <motion.button
            className={`photo-frame ${i === 0 ? 'photo-frame-first' : ''} ${viewed.includes(i) ? 'photo-viewed' : ''}`}
            key={src}
            onClick={() => openPhoto(i)}
            whileHover={{ y: -5, rotate: i % 2 ? 1 : -1 }}
            whileTap={{ scale: .97 }}
          >
            <div className="photo-inner">
              {!loaded[i] && (
                <div className="photo-placeholder">
                  <span className="photo-number">0{i + 1}</span>
                  <span className="placeholder-icon">✧</span>
                  <small>YOUR MEMORY HERE</small>
                </div>
              )}
              <img
                src={src}
                alt={`Memory ${i + 1}`}
                onLoad={() => setLoaded(v => ({ ...v, [i]: true }))}
                onError={e => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              {viewed.includes(i) && <span className="viewed-check"><Check size={14} /></span>}
            </div>

            <span className="frame-caption">MEMORY {String(i + 1).padStart(2, '0')}</span>
            <span className="photo-card-slogan">{photoSlogans[i]}</span>
          </motion.button>
        ))}
      </div>

      <div className="gallery-lock-message">
        {allViewed
          ? '✨ All eight memories unlocked! You can continue.'
          : `Open all eight photos to unlock the birthday wishes. ${8 - viewed.length} remaining.`}
      </div>

      <button
        className={`primary-button gallery-next ${!allViewed ? 'button-locked' : ''}`}
        onClick={() => allViewed && setShowNext(true)}
        disabled={!allViewed}
        aria-disabled={!allViewed}
      >
        {allViewed ? 'Continue to Birthday Wishes' : `View all 8 photos (${viewed.length}/8)`}
        {allViewed ? <ArrowRight size={17} /> : <LockKeyhole size={16} />}
      </button>

      {createPortal(<AnimatePresence>
        {showNext && (
          <motion.div className="memory-confirm-backdrop" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
            <motion.div className="memory-confirm" role="dialog" aria-modal="true" aria-labelledby="memory-confirm-title"
              initial={{scale: .8, y: 24}} animate={{scale: 1, y: 0}} exit={{scale: .9, opacity: 0}}>
              <div className="memory-confirm-icon">✨</div>
              <h2 id="memory-confirm-title">Reached the last memory!</h2>
              <p>Ready for the final birthday wishes?</p>
              <div className="memory-confirm-actions">
                <button className="primary-button" onClick={onContinue}>Next page <ArrowRight size={16} /></button>
                <button className="memory-stay" onClick={() => setShowNext(false)}>Stay here</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
      {createPortal(<AnimatePresence>
        {active !== null && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <Confetti count={35} />
            <Balloons count={5} />

            <motion.div
              className="photo-modal glass"
              role="dialog" aria-modal="true" aria-label={`Memory ${active + 1} of 8`}
              initial={{ scale: .78, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: .85, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => { setActive(null); setShowNext(false) }}
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="modal-photo gallery-cinematic"
                onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
                onTouchEnd={e => {
                  if (touchStart.current === null) return
                  const dx = e.changedTouches[0].clientX - touchStart.current
                  touchStart.current = null
                  if (Math.abs(dx) > 55) navigate(dx < 0 ? 1 : -1)
                }}>
                <div className="memory-burst" key={`burst-${active}`} aria-hidden="true">
                  {Array.from({ length: 24 }, (_, i) => (
                    <i key={i} style={{ '--a': `${i * 15}deg`, '--c': ['#ffd77a', '#ff82c7', '#9eeaff', '#fff'][i % 4], '--d': `${(i % 4) * 25}ms` }} />
                  ))}
                </div>
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div className="cinematic-image" key={active} custom={direction}
                    variants={{ enter: d => ({ opacity: 0, x: d * 35, rotate: d * 4, scale: .84 }), center: { opacity: 1, x: 0, rotate: 0, scale: 1 }, exit: d => ({ opacity: 0, x: -d * 35, rotate: -d * 3, scale: .94 }) }}
                    initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 180, damping: 19 }}>
                {loaded[active]
                  ? <img src={photos[active]} alt={`Memory ${active + 1}`} />
                  : (
                    <div className="modal-empty">
                      <span>✧</span>
                      <p>Your photo goes here</p>
                      <small>PHOTO {active + 1}</small>
                    </div>
                  )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.p className="modal-slogan" key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>{photoSlogans[active]}</motion.p>
              </AnimatePresence>

              <div className="memory-progress" aria-label={`${viewed.length} of 8 memories viewed`}>
                {photos.map((_, i) => <span key={i} className={`${viewed.includes(i) ? 'seen' : ''} ${active === i ? 'current' : ''}`} />)}
              </div>
              <div className="modal-navigation">
                <button onClick={() => navigate(-1)}>
                  ← Previous
                </button>
                <span>{active + 1} / 8</span>
                <button onClick={() => navigate(1)}>
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </motion.main>
  )
}

function Wishes({ onReplay }) {
  const [language, setLanguage] = useState('ta')

  return (
    <motion.main
      className="screen wishes-screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <Confetti count={42} />
      <Balloons count={9} />

      <button
        className="language-toggle"
        onClick={() => setLanguage(v => v === 'ta' ? 'en' : 'ta')}
      >
        <Languages size={16} />
        <span>{language === 'ta' ? 'English' : 'தமிழ்'}</span>
      </button>

      <div className="wishes-card glass">
        <div className="wishes-icon">✦</div>
        <div className="eyebrow">A NOTE FROM THE HEART</div>

        <h2 className={language === 'ta' ? 'tamil-heading' : 'english-heading'}>
          {language === 'ta' ? 'அன்பான வாழ்த்துகள்' : 'With all our love'}
        </h2>

        <h3>THARUNKARTHICK</h3>
        <div className="wish-divider"><span>✧</span></div>

        <p className={`wish-message ${language === 'ta' ? 'tamil' : ''}`}>
          {language === 'ta' ? tamilWish : englishWish}
        </p>

        <div className="signature">
          ALWAYS CHEERING FOR YOU <Heart size={14} fill="currentColor" />
        </div>

        <button className="replay-button" onClick={onReplay}>
          <RotateCcw size={16} /> Replay the surprise
        </button>
      </div>
    </motion.main>
  )
}

export default function App() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [audioAvailable, setAudioAvailable] = useState(true)
  const [theme, setTheme] = useState('pink-gold')
  const audioRef = useRef(null)

  const startMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setPlaying(true)
    } catch (error) {
      setPlaying(false)
      console.warn('Music could not be started. Add public/music/birthday.mp3', error)
    }
  }

  const unlock = () => setStage(1)

  const replay = () => {
    setStage(0)
    if (audioRef.current) audioRef.current.pause()
  }

  const goToGallery = () => setStage(3)

  const stages = [
    <Passcode key="pass" onUnlock={unlock} onInteract={startMusic} />,
    <GiftPage key="gift" onOpen={() => setStage(2)} />,
    <Celebration key="celebrate" onExplore={goToGallery} />,
    <Gallery key="gallery" onContinue={() => setStage(4)} />,
    <Wishes key="wishes" onReplay={replay} />
  ]

  return (
    <div className={`app-shell ${stage >= 3 ? 'memory-world' : ''}`} data-theme={theme}>
      <audio
        ref={audioRef}
        src="/music/birthday.mp3"
        loop
        preload="auto"
        onCanPlay={() => setAudioAvailable(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setAudioAvailable(false)
          setPlaying(false)
        }}
      />

      <div className="top-brand">
        <span className="brand-mark">✦</span> ANNA's <span className="brand-line" /> BIRTHDAY EDITION
      </div>

      <MusicControl
        audioRef={audioRef}
        playing={playing}
        audioAvailable={audioAvailable}
      />

      <ThemePicker theme={theme} setTheme={setTheme} />

      <AnimatePresence mode="wait">
        {stages[stage]}
      </AnimatePresence>

      <div className="bottom-note">
        A MOMENT MADE TO CELEBRATE YOU <span>✦</span> {String(stage + 1).padStart(2, '0')} / 05
      </div>
    </div>
  )
}