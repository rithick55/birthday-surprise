import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music2, VolumeX, Sparkles, ArrowRight, X, Heart, RotateCcw, LockKeyhole, Gift, Images, Languages, Palette, Check } from 'lucide-react'

// Keep each filename matched to the real image extension in public/photos.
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

// A different short caption for each memory in the gallery.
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
  return <div className="theme-picker">
    <button className="theme-trigger" onClick={() => setOpen(v => !v)} aria-expanded={open}><Palette size={16}/><span>Appearance</span></button>
    <AnimatePresence>{open && <motion.div className="theme-panel glass" initial={{ opacity: 0, y: -8, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .96 }}>
      <div className="theme-panel-title">CHOOSE YOUR PARTY LOOK</div>
      {palettes.map(p => <button key={p.id} className={`theme-option ${theme === p.id ? 'selected' : ''}`} onClick={() => { setTheme(p.id); setOpen(false) }}>
        <span className="swatches">{p.colors.map((c, i) => <i key={i} style={{ background: c }}/>)}</span><span>{p.name}</span>{theme === p.id && <Check size={15} className="theme-check"/>}
      </button>)}
    </motion.div>}</AnimatePresence>
  </div>
}
function Fireworks({ burst = false }) {
  return <div className={`fireworks-layer ${burst ? 'burst-now' : ''}`} aria-hidden="true">
    {[0,1,2,3,4].map((n) => <span className={`firework firework-${n}`} key={n}>{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--angle': `${i * 22.5}deg`, '--spark': ['#FFD166','#FF4F93','#00D4FF','#FFF1A8'][n % 4] }}/>)}</span>)}
    {burst && <div className="screen-flash"/>}
  </div>
}
function GiftBlast() {
  return <div className="gift-blast" aria-hidden="true">
    <div className="blast-flash" />
    {[0,1,2,3,4,5].map((n) => <span className={`blast-ring blast-ring-${n}`} key={n} style={{ '--ring-delay': `${n * 90}ms`, '--ring-color': ['#FFD166','#FF4F93','#00D4FF','#fff1a8'][n % 4] }} />)}
    {[0,1,2,3].map((n) => <span className={`cracker cracker-${n}`} key={n}>✦</span>)}
    {Array.from({ length: 48 }, (_, i) => <i className="blast-particle" key={i} style={{ '--particle-angle': `${i * 7.5}deg`, '--particle-delay': `${(i % 8) * 12}ms`, '--particle-color': ['#FFD166','#FF4F93','#00D4FF','#FFFFFF','#2EC4B6'][i % 5] }} />)}
  </div>
}

function Confetti({ count = 34 }) {
  return <div className="confetti-layer" aria-hidden="true">{Array.from({ length: count }, (_, i) =>
    <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 13) * -.7}s`, '--duration': `${6 + (i % 6)}s`, '--hue': `${(i * 47) % 360}`, '--size': `${5 + (i % 5)}px` }} />
  )}</div>
}
function Balloons({ count = 7 }) {
  return <div className="balloon-layer" aria-hidden="true">{Array.from({ length: count }, (_, i) =>
    <span key={i} className="balloon" style={{ '--x': `${(i * 17 + 5) % 96}%`, '--delay': `${i * -1.8}s`, '--duration': `${10 + (i % 4) * 2}s`, '--balloon': ['#ff719b','#8d7bff','#ffc66d','#55d6c2','#f48bcd'][i % 5] }} />
  )}</div>
}
function MusicControl({ audioRef, playing, setPlaying, audioAvailable }) {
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
      setPlaying(false)
      console.warn('Music could not be started. Check public/music/birthday.mp3', error)
    }
  }
  const label = !audioAvailable ? 'Add music file' : playing ? 'Music on' : 'Music off'
  return <button className={`music-control ${playing ? 'is-playing' : ''} ${!audioAvailable ? 'music-unavailable' : ''}`} onClick={toggle} aria-label={label} aria-pressed={playing} title={!audioAvailable ? 'Add your MP3 at public/music/birthday.mp3' : label}>
    {playing ? <Music2 size={17}/> : <VolumeX size={17}/>}<span>{label}</span>
  </button>
}
function Passcode({ onUnlock, onInteract }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const submit = e => {
    e.preventDefault(); onInteract()
    if (code === '2005') onUnlock()
    else { setError(true); setCode(''); setTimeout(() => setError(false), 850) }
  }
  return <motion.main className="screen center-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
    <div className="ambient-orb orb-one"/><div className="ambient-orb orb-two"/>
    <div className="intro-card glass">
      <div className="eyebrow"><Sparkles size={14}/> A LITTLE SURPRISE, JUST FOR YOU</div>
      <div className="hero-star">✦</div>
      <p className="kicker">SOMEONE SPECIAL IS CELEBRATING</p>
      <h1 className="intro-title">A day made<br/><em>just for you.</em></h1>
      <p className="muted intro-copy">A little journey through smiles, memories, and wishes.<br/>Ready to unwrap your surprise?</p>
      <form onSubmit={submit} className="pass-form">
        <label htmlFor="passcode">ENTER THE SECRET PASSCODE</label>
        <div className={`pass-input ${error ? 'shake' : ''}`}><LockKeyhole size={17}/><input id="passcode" type="password" inputMode="numeric" maxLength="4" placeholder="••••" value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ''))}/><button type="submit" aria-label="Unlock"><ArrowRight size={19}/></button></div>
        <div className="error-slot">{error ? 'That’s not quite it. Try again!' : 'A four-digit key opens the magic.'}</div>
      </form>
      <div className="tiny-footer">MADE WITH LOVE <span>✦</span> FOR ANNA</div>
    </div>
  </motion.main>
}
function GiftPage({ onOpen }) {
  const [progress, setProgress] = useState(0)
  const [burst, setBurst] = useState(false)
  const timer = useRef(null), interval = useRef(null), opened = useRef(false), pointerId = useRef(null)
  const clearHold = () => { clearTimeout(timer.current); clearInterval(interval.current) }
  const start = e => {
    e.preventDefault()
    if (opened.current || timer.current) return
    pointerId.current = e.pointerId
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setProgress(0)
    const startAt = Date.now()
    interval.current = setInterval(() => setProgress(Math.min(100, ((Date.now() - startAt) / 1500) * 100)), 20)
    timer.current = setTimeout(() => {
      opened.current = true
      clearHold()
      setProgress(100)
      setBurst(true)
      onOpen()
    }, 1500)
  }
  const stop = () => {
    if (opened.current) return
    clearHold()
    timer.current = null
    pointerId.current = null
    setProgress(0)
  }
  useEffect(() => () => clearHold(), [])
  return <motion.main className={`screen center-screen gift-stage ${burst ? 'gift-stage-burst' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: .96 }}>
    <Confetti count={burst ? 150 : 65}/><Balloons count={burst ? 22 : 11}/><Fireworks burst={burst}/>
    {burst && <GiftBlast/>}
    <div className="stage-heading"><div className="eyebrow"><Gift size={14}/> YOUR SURPRISE AWAITS</div><h2>Something wonderful<br/><em>is waiting inside.</em></h2><p className="muted">Press and hold the gift to unwrap your surprise.</p></div>
    <button className={`gift-button ${burst ? 'gift-opened' : ''}`} onPointerDown={start} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onContextMenu={e => e.preventDefault()} aria-label="Press and hold to open the gift">
      <div className="gift-glow"/><div className="gift-bow"><i/><b/></div><div className="gift-lid"/><div className="gift-box"><span/><i/></div>
      <div className="gift-spark spark-a">✦</div><div className="gift-spark spark-b">✧</div>
      <div className="hold-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle className="progress-ring" cx="50" cy="50" r="46" style={{ strokeDashoffset: 289 - progress * 2.89 }}/></svg><span>{Math.round(progress)}%</span></div>
    </button>
    <p className="hold-caption">{burst ? 'SURPRISE UNLOCKED!' : progress > 0 ? 'KEEP HOLDING…' : '1.5 SECONDS OF MAGIC'}</p>
  </motion.main>
}
function Celebration({ onExplore }) {
  return <motion.main className="screen celebration-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: .98 }}>
    <Confetti count={58}/><Balloons count={12}/>
    <div className="celebration-content">
      <div className="eyebrow"><Sparkles size={14}/> TODAY IS ALL ABOUT YOU</div>
      <h1 className="birthday-title">HAPPY BIRTHDAY<br/><em>THARUNKARTHICK!</em></h1>
      <p className="birthday-subtitle">Another year. More dreams. A thousand reasons to celebrate you.</p>
      <div className="cake-wrap">
        <div className="cake-aura"/><div className="candles"><span/><span/><span/></div>
        <div className="flames"><i/><i/><i/></div>
        <div className="cake-top"/><div className="cake-middle"/><div className="cake-bottom"/><div className="cake-plate"/>
        <div className="cake-sprinkles">✦　·　✧　·　✦</div>
      </div>
      <div className="wish-tag"><Heart size={14} fill="currentColor"/> WISH BIG. LAUGH LOUD. SHINE ALWAYS.</div>
      <button className="primary-button" onClick={onExplore}>Explore Your Memories <ArrowRight size={17}/></button>
    </div>
  </motion.main>
}
function Gallery({ onContinue }) {
  const [active, setActive] = useState(null)
  const [loaded, setLoaded] = useState({})
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close)
  }, [])
  return <motion.main className="screen gallery-screen" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -25 }}>
    <div className="gallery-head"><div className="eyebrow"><Images size={14}/> THE LITTLE THINGS WE KEEP</div><h2>Moments worth <em>keeping.</em></h2><p className="muted">Eight little windows into the memories that make life beautiful.</p></div>
    <div className="photo-grid">{photos.map((src, i) => <motion.button className={`photo-frame ${i === 0 ? 'photo-frame-first' : ''}`} key={src} onClick={() => setActive(i)} whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} whileTap={{ scale: .97 }}>
      <div className="photo-inner">{!loaded[i] && <div className="photo-placeholder"><span className="photo-number">0{i + 1}</span><span className="placeholder-icon">✧</span><small>YOUR MEMORY HERE</small></div>}<img src={src} alt={`Memory ${i + 1}`} onLoad={() => setLoaded(v => ({ ...v, [i]: true }))} onError={e => { e.currentTarget.style.display = 'none' }}/></div><span className="frame-caption">MEMORY {String(i + 1).padStart(2, '0')}</span>
    </motion.button>)}</div>
    <button className="primary-button gallery-next" onClick={onContinue}>Continue to Birthday Wishes <ArrowRight size={17}/></button>
    <AnimatePresence>{active !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
      <Confetti count={22}/><Balloons count={5}/>
      <motion.div className="photo-modal glass" initial={{ scale: .78, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: .85, opacity: 0 }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setActive(null)} aria-label="Close"><X size={20}/></button>
        <div className="modal-photo" style={{ "--modal-image": `url("${photos[active]}")` }}>{loaded[active] ? <img src={photos[active]} alt={`Memory ${active + 1}`}/> : <div className="modal-empty"><span>✧</span><p>Your photo goes here</p><small>PHOTO {active + 1}</small></div>}</div>
        <p className="modal-slogan">{photoSlogans[active]}</p>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </motion.main>
}
function Wishes({ onReplay }) {
  const [language, setLanguage] = useState('ta')
  return <motion.main className="screen wishes-screen" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
    <Confetti count={42}/><Balloons count={9}/>
    <button className="language-toggle" onClick={() => setLanguage(v => v === 'ta' ? 'en' : 'ta')}><Languages size={16}/><span>{language === 'ta' ? 'English' : 'தமிழ்'}</span></button>
    <div className="wishes-card glass">
      <div className="wishes-icon">✦</div><div className="eyebrow">A NOTE FROM THE HEART</div>
      <h2 className={language === 'ta' ? 'tamil-heading' : 'english-heading'}>{language === 'ta' ? 'அன்பான வாழ்த்துகள்' : 'With all our love'}</h2>
      <h3>THARUNKARTHICK</h3>
      <div className="wish-divider"><span>✧</span></div>
      <p className={`wish-message ${language === 'ta' ? 'tamil' : ''}`}>{language === 'ta' ? tamilWish : englishWish}</p>
      <div className="signature">ALWAYS CHEERING FOR YOU <Heart size={14} fill="currentColor"/></div>
      <button className="replay-button" onClick={onReplay}><RotateCcw size={16}/> Replay the surprise</button>
    </div>
  </motion.main>
}
export default function App() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [audioAvailable, setAudioAvailable] = useState(true)
  const [theme, setTheme] = useState('midnight')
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
  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      setPlaying(false)
    } else {
      await startMusic()
    }
  }
  const unlock = () => { setStage(1) }
  const replay = () => { setStage(0); setPlaying(false); if (audioRef.current) audioRef.current.pause() }
  const stages = [
    <Passcode key="pass" onUnlock={unlock} onInteract={startMusic}/>,
    <GiftPage key="gift" onOpen={() => window.setTimeout(() => setStage(2), 2700)}/>,
    <Celebration key="celebrate" onExplore={() => setStage(3)}/>,
    <Gallery key="gallery" onContinue={() => setStage(4)}/>,
    <Wishes key="wishes" onReplay={replay}/>
  ]
  return <div className="app-shell" data-theme={theme}>
    <audio ref={audioRef} src="/music/birthday.mp3" loop preload="auto" onCanPlay={() => setAudioAvailable(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setAudioAvailable(false); setPlaying(false) }} />
    <div className="top-brand"><span className="brand-mark">✦</span> ANNA's <span className="brand-line"/> BIRTHDAY EDITION</div>
    <MusicControl audioRef={audioRef} playing={playing} setPlaying={setPlaying} audioAvailable={audioAvailable}/>
    <ThemePicker theme={theme} setTheme={setTheme}/>
    <AnimatePresence mode="wait">{stages[stage]}</AnimatePresence>
    <div className="bottom-note">A MOMENT MADE TO CELEBRATE YOU <span>✦</span> {String(stage + 1).padStart(2, '0')} / 05</div>
  </div>
}
