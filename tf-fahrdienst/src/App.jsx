import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

/* =================== HEADER =================== */
function Header({ onMobileMenu }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap header-inner">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="logo-icon">TF</div>
          <div className="logo-text">TF <span>Fahrdienst</span></div>
        </div>
        <nav>
          <a href="#about">Über Uns</a>
          <a href="#services">Leistungen</a>
          <a href="#drivers">Fahrer werden</a>
          <a href="#contact">Kontakt</a>
          <a href="tel:+4901632273041" className="nav-cta">📞 Anrufen</a>
        </nav>
        <button className="mobile-menu-btn" onClick={onMobileMenu} aria-label="Menü öffnen">☰</button>
      </div>
    </header>
  )
}

/* =================== MOBILE NAV =================== */
function MobileNav({ onClose }) {
  return (
    <div className="mobile-nav-overlay">
      <button className="mobile-nav-close" onClick={onClose} aria-label="Menü schließen">✕</button>
      <a href="#about" onClick={onClose}>Über Uns</a>
      <a href="#services" onClick={onClose}>Leistungen</a>
      <a href="#drivers" onClick={onClose}>Fahrer werden</a>
      <a href="#contact" onClick={onClose}>Kontakt</a>
      <a href="tel:+4901632273041" className="btn btn-accent" onClick={onClose}>📞 Jetzt anrufen</a>
    </div>
  )
}

/* =================== HERO =================== */
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-wrap">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Zuverlässig unterwegs seit 2025
          </div>
          <h1>
            Ihr <span className="highlight">Fahrdienst</span> in<br />
            Zossen &amp; Berlin
          </h1>
          <p className="hero-sub">
            Professionelle Mietwagen und Fahrdienste rund um die Uhr.
            Komfortabel, pünktlich und immer für Sie da – powered by Uber.
          </p>
          <div className="hero-buttons">
            <a href="tel:+4901632273041" className="btn btn-accent btn-lg">
              📞 Jetzt anrufen
            </a>
            <a href="#drivers" className="btn btn-ghost btn-lg">
              Fahrer werden →
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card">
            <div className="hero-stats">
              <div>
                <div className="hero-stat-number">24/7</div>
                <div className="hero-stat-label">Erreichbar</div>
              </div>
              <div>
                <div className="hero-stat-number">100+</div>
                <div className="hero-stat-label">Fahrer</div>
              </div>
              <div>
                <div className="hero-stat-number">★ 4.9</div>
                <div className="hero-stat-label">Bewertung</div>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-tagline">
                🚘 <span>TF Fahrdienst</span> — Zossen &amp; Umgebung
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

/* =================== ABOUT =================== */
function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div className="about-visual-grid">
          <div className="about-info-card span-2">
            <span className="card-icon">🏢</span>
            <h4>TF Fahrdienst GmbH</h4>
            <p>
              Eingetragen am Amtsgericht Potsdam unter HRB 41084. Ihr zuverlässiger
              Mobilitätspartner in Brandenburg.
            </p>
            <span className="tag">📍 Zossen, Brandenburg</span>
          </div>
          <div className="about-info-card">
            <span className="card-icon">📅</span>
            <h4>Gegründet 2025</h4>
            <p>Jung, dynamisch und mit klarer Vision für Mobilität.</p>
          </div>
          <div className="about-info-card">
            <span className="card-icon">🗺️</span>
            <h4>Märkische Str. 65</h4>
            <p>D-15806 Zossen, im Herzen von Brandenburg.</p>
          </div>
        </div>

        <div className="about-text">
          <h2>Wer wir <span>sind</span></h2>
          <p>
            Die TF Fahrdienst GmbH ist Ihr verlässlicher Partner für Mobilität
            in Zossen, Blankenfelde-Mahlow und der gesamten Region Berlin-Brandenburg.
          </p>
          <p>
            Unser Geschäftsfeld umfasst den Betrieb von Mietwagen mit Fahrer,
            den Handel mit gebrauchten Personenkraftwagen und KFZ-Teilen sowie
            den Betrieb einer eigenen Reparaturwerkstatt.
          </p>
          <div className="about-features">
            {[
              ['🚕', 'Professionelle Mietwagen-Flotte'],
              ['📱', 'Uber-Partner – Digital & Modern'],
              ['🔧', 'Eigene KFZ-Werkstatt'],
              ['🤝', 'Handel mit Gebrauchtwagen & Teilen'],
            ].map(([icon, text], i) => (
              <div className="about-feature" key={i}>
                <span className="about-feature-icon">{icon}</span>
                <span className="about-feature-label">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* =================== SERVICES =================== */
function Services() {
  const services = [
    { icon: '🚗', title: 'Uber Fahrdienst', desc: 'Als offizieller Uber-Partner bieten wir Ihnen komfortable Fahrten auf Knopfdruck. Modern, zuverlässig und immer in Ihrer Nähe.' },
    { icon: '🚕', title: 'Mietwagen mit Fahrer', desc: 'Professionelle Mietwagen-Dienste für jeden Anlass – ob Flughafentransfer, Geschäftsreise oder private Fahrt.' },
    { icon: '🔧', title: 'KFZ-Werkstatt', desc: 'Unsere hauseigene Werkstatt kümmert sich um Wartung, Reparatur und Instandhaltung aller Fahrzeuge.' },
    { icon: '🏎️', title: 'Gebrauchtwagenhandel', desc: 'Hochwertige gebrauchte Personenkraftwagen zu fairen Preisen. Geprüft und zuverlässig.' },
    { icon: '⚙️', title: 'KFZ-Teile', desc: 'Original- und Aftermarket-Ersatzteile für verschiedene Fahrzeugmarken. Schnell verfügbar und fair bepreist.' },
    { icon: '🌟', title: 'Premium Service', desc: 'Höchste Qualitätsstandards bei jedem Service. Kundenzufriedenheit steht bei uns an erster Stelle.' },
  ]

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-header">
          <h2>Unsere <span>Leistungen</span></h2>
          <p>Von der Fahrt bis zur Werkstatt – alles aus einer Hand</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* =================== DRIVERS =================== */
function Drivers() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', phone: '', email: '', license: 'B', message: ''
  })
  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

  const perks = [
    { icon: '💰', title: 'Attraktive Vergütung' },
    { icon: '🕐', title: 'Flexible Zeiten' },
    { icon: '🚗', title: 'Modernes Fahrzeug' },
    { icon: '📈', title: 'Wachsendes Team' },
    { icon: '🛡️', title: 'Versicherung' },
    { icon: '🤝', title: 'Familiäres Team' },
  ]

  return (
    <section className="drivers" id="drivers">
      <div className="drivers-wrap">
      <div className="drivers-grid">
        <div className="drivers-text">
          <h2>
            Werde Teil unseres<br />
            <span className="green">Fahrer-Teams!</span>
          </h2>
          <p>
            Du suchst einen flexiblen Job als Fahrer? Bei TF Fahrdienst
            erwartet dich ein modernes Arbeitsumfeld, faire Bezahlung und ein
            starkes Team. Starte jetzt deine Karriere als Uber-Fahrer!
          </p>
          <div className="perks-grid">
            {perks.map((p, i) => (
              <div className="perk" key={i}>
                <span className="perk-icon">{p.icon}</span>
                <span className="perk-title">{p.title}</span>
              </div>
            ))}
          </div>
          <a href="tel:+4901632273041" className="btn btn-green btn-lg">
            📞 Direkt anrufen: 0163 227 3041
          </a>
        </div>

        <div className="drivers-form">
          {!submitted ? (
            <>
              <h3>Jetzt bewerben</h3>
              <p>Fülle das Formular aus und wir melden uns bei dir!</p>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vorname</label>
                    <input type="text" name="firstName" required placeholder="Max" value={formData.firstName} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Nachname</label>
                    <input type="text" name="lastName" required placeholder="Mustermann" value={formData.lastName} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Telefon</label>
                    <input type="tel" name="phone" required placeholder="+49 ..." value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>E-Mail</label>
                    <input type="email" name="email" required placeholder="max@beispiel.de" value={formData.email} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Führerscheinklasse</label>
                  <select name="license" value={formData.license} onChange={handleChange}>
                    <option value="B">Klasse B</option>
                    <option value="BE">Klasse BE</option>
                    <option value="C">Klasse C</option>
                    <option value="P-Schein">P-Schein vorhanden</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Nachricht (optional)</label>
                  <textarea name="message" placeholder="Erzähl uns etwas über dich..." value={formData.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-green btn-lg form-submit">
                  Bewerbung absenden 🚀
                </button>
              </form>
            </>
          ) : (
            <div className="form-success">
              <span className="form-success-emoji">🎉</span>
              <h3>Bewerbung gesendet!</h3>
              <p>Wir melden uns in Kürze bei dir.</p>
              <a href="tel:+4901632273041" className="btn btn-accent" style={{ marginTop: '1.5rem' }}>
                📞 0163 227 3041
              </a>
            </div>
          )}
        </div>
      </div>
      </div>
    </section>
  )
}

/* =================== CONTACT =================== */
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="section-header">
          <h2>Kontakt <span>aufnehmen</span></h2>
          <p>Wir sind für Sie da – telefonisch, per E-Mail oder direkt vor Ort</p>
        </div>
        <div className="contact-cards">
          <div className="contact-card">
            <div className="contact-card-icon">📞</div>
            <h3>Telefon</h3>
            <p>Direkt anrufen – wir sind für Sie da</p>
            <a href="tel:+4901632273041" className="link">0163 227 3041</a>
          </div>
          <div className="contact-card">
            <div className="contact-card-icon">📧</div>
            <h3>E-Mail</h3>
            <p>Schreiben Sie uns eine Nachricht</p>
            <a href="mailto:info@tf-fahrdienst.de" className="link">info@tf-fahrdienst.de</a>
          </div>
          <div className="contact-card">
            <div className="contact-card-icon">📍</div>
            <h3>Adresse</h3>
            <p>Besuchen Sie uns vor Ort</p>
            <span className="link">Märkische Str. 65, 15806 Zossen</span>
          </div>
        </div>

        <div className="cta-banner">
          <h3>Jetzt direkt durchstarten! 🚀</h3>
          <a href="tel:+4901632273041" className="cta-phone">
            📞 0163 227 3041
          </a>
          <p>Kostenlos anrufen – Wir freuen uns auf Ihren Anruf!</p>
        </div>
      </div>
    </section>
  )
}

/* =================== FOOTER =================== */
function Footer({ onImpressum }) {
  return (
    <footer className="footer">
      <div className="footer-wrap">
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-logo">TF</div>
          <span className="footer-copy">© {new Date().getFullYear()} TF Fahrdienst GmbH</span>
        </div>
        <div className="footer-links">
          <a href="#about">Über Uns</a>
          <a href="#drivers">Fahrer werden</a>
          <a href="#contact">Kontakt</a>
          <button onClick={onImpressum} style={{ background: 'none' }}>Impressum</button>
        </div>
      </div>
      </div>
    </footer>
  )
}

/* =================== IMPRESSUM =================== */
function Impressum({ onClose, onGameUnlock }) {
  const [nameClicks, setNameClicks] = useState(0)
  const [ready, setReady] = useState(false)

  const handleNameClick = () => {
    const next = nameClicks + 1
    setNameClicks(next)
    if (next >= 5) setReady(true)
  }

  const handleAddressClick = () => {
    if (ready) onGameUnlock()
  }

  return (
    <div className="impressum-overlay">
      <div className="impressum">
        <button className="impressum-back" onClick={onClose}>← Zurück zur Webseite</button>
        <h1>Impressum</h1>

        <h2>Angaben gemäß § 5 TMG</h2>
        <p>
          <span className="impressum-company-name" onClick={handleNameClick}>
            TF Fahrdienst GmbH
          </span>
        </p>

        <h2>Adresse</h2>
        <address>
          <span className="impressum-address" onClick={handleAddressClick}>
            Märkische Str. 65<br />
            D-15806 Zossen<br />
            Blankenfelde-Mahlow, Deutschland
          </span>
        </address>

        <h2>Registereintrag</h2>
        <p>
          Amtsgericht Potsdam HRB 41084<br />
          EU-ID: DEG1312.HRB41084P
        </p>

        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4901632273041">0163 227 3041</a><br />
          E-Mail: <a href="mailto:info@tf-fahrdienst.de">info@tf-fahrdienst.de</a>
        </p>

        <h2>Unternehmensgegenstand</h2>
        <p>
          Der Betrieb von Taxen und Mietwagen, der Handel mit gebrauchten
          Personenkraftwagen und Kfz-Teilen sowie der Betrieb einer Reparaturwerkstatt.
        </p>

        <h2>Haftungsausschluss</h2>
        <p>
          Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung
          für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten
          sind ausschließlich deren Betreiber verantwortlich.
        </p>
      </div>
    </div>
  )
}

/* =================== GAME =================== */
function Game({ onClose }) {
  const canvasRef = useRef(null)
  const gameLoop = useRef(null)
  const [gameState, setGameState] = useState('start')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const gameData = useRef({
    player: { x: 60, y: 0, vy: 0, width: 40, height: 40, grounded: false },
    obstacles: [], coins: [], particles: [],
    ground: 0, scrollSpeed: 3.5, frame: 0, score: 0, spawnTimer: 0, coinTimer: 0,
  })

  const startGame = useCallback(() => {
    const d = gameData.current
    d.player = { x: 60, y: 0, vy: 0, width: 40, height: 40, grounded: false }
    d.obstacles = []; d.coins = []; d.particles = []
    d.scrollSpeed = 3.5; d.frame = 0; d.score = 0; d.spawnTimer = 0; d.coinTimer = 0
    setScore(0)
    setGameState('playing')
  }, [])

  useEffect(() => {
    if (gameState !== 'playing') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W = canvas.width, H = canvas.height, GROUND = H - 60
    const d = gameData.current
    d.ground = GROUND
    d.player.y = GROUND - d.player.height

    let keys = {}
    const onKeyDown = (e) => {
      keys[e.code] = true
      if (['ArrowUp','ArrowDown','Space'].includes(e.code)) e.preventDefault()
    }
    const onKeyUp = (e) => {
      keys[e.code] = false
      if (['ArrowUp','ArrowDown','Space'].includes(e.code)) e.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    const onTouch = () => { keys['Space'] = true; setTimeout(() => keys['Space'] = false, 150) }
    canvas.addEventListener('touchstart', onTouch)
    canvas.addEventListener('click', onTouch)

    const GRAVITY = 0.6, JUMP = -12.5

    const rr = (x, y, w, h, r, color) => {
      ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill()
    }

    const drawCar = (x, y, w, h) => {
      rr(x, y + h * 0.3, w, h * 0.5, 6, '#7c3aed')
      rr(x + w * 0.2, y, w * 0.55, h * 0.4, 5, '#6d28d9')
      rr(x + w * 0.25, y + 4, w * 0.2, h * 0.25, 3, '#c4b5fd')
      rr(x + w * 0.5, y + 4, w * 0.2, h * 0.25, 3, '#c4b5fd')
      ctx.fillStyle = '#1e293b'
      ctx.beginPath(); ctx.arc(x + w * 0.22, y + h * 0.82, 7, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.82, 7, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#475569'
      ctx.beginPath(); ctx.arc(x + w * 0.22, y + h * 0.82, 3, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.82, 3, 0, Math.PI * 2); ctx.fill()
    }

    const drawObstacle = (o) => {
      ctx.fillStyle = '#f59e0b'
      ctx.beginPath()
      ctx.moveTo(o.x + o.width / 2, o.y)
      ctx.lineTo(o.x + o.width, o.y + o.height)
      ctx.lineTo(o.x, o.y + o.height)
      ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.fillRect(o.x + o.width * 0.3, o.y + o.height * 0.4, o.width * 0.4, 4)
      ctx.fillRect(o.x + o.width * 0.2, o.y + o.height * 0.65, o.width * 0.6, 4)
    }

    const drawCoin = (c) => {
      ctx.fillStyle = '#f59e0b'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 10
      ctx.beginPath(); ctx.arc(c.x + c.width / 2, c.y + c.height / 2, c.width / 2, 0, Math.PI * 2); ctx.fill()
      ctx.shadowBlur = 0
      ctx.fillStyle = '#92400e'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center'
      ctx.fillText('€', c.x + c.width / 2, c.y + c.height / 2 + 4)
    }

    const loop = () => {
      d.frame++
      ctx.clearRect(0, 0, W, H)

      // BG
      const grad = ctx.createLinearGradient(0, 0, 0, H)
      grad.addColorStop(0, '#06080d')
      grad.addColorStop(0.6, '#0d1117')
      grad.addColorStop(1, '#151b27')
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H)

      // Stars
      ctx.fillStyle = 'rgba(148,163,184,0.25)'
      for (let i = 0; i < 35; i++) {
        const sx = ((i * 137 + d.frame * 0.25) % W)
        const sy = (i * 47) % (GROUND - 80)
        ctx.fillRect(sx, sy + 20, 1.5, 1.5)
      }

      // Road
      rr(0, GROUND, W, 60, 0, '#0f172a')
      ctx.fillStyle = '#1e293b'; ctx.fillRect(0, GROUND, W, 2)
      ctx.setLineDash([30, 20])
      ctx.strokeStyle = 'rgba(124,58,237,0.2)'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo((-d.frame * d.scrollSpeed) % 50, GROUND + 30)
      ctx.lineTo(W, GROUND + 30); ctx.stroke(); ctx.setLineDash([])

      // Skyline
      const blds = [
        { x: 50, h: 130, w: 65 }, { x: 145, h: 85, w: 45 }, { x: 210, h: 160, w: 55 },
        { x: 290, h: 105, w: 75 }, { x: 390, h: 140, w: 60 }, { x: 475, h: 95, w: 50 },
        { x: 550, h: 150, w: 65 }, { x: 640, h: 75, w: 55 }, { x: 720, h: 120, w: 45 },
      ]
      blds.forEach(b => {
        const bx = ((b.x - d.frame * 0.4) % (W + 120) + W + 120) % (W + 120) - 60
        rr(bx, GROUND - b.h, b.w, b.h, 3, '#0f172a')
        ctx.fillStyle = 'rgba(124,58,237,0.08)'
        for (let wy = GROUND - b.h + 12; wy < GROUND - 10; wy += 20) {
          for (let wx = bx + 8; wx < bx + b.w - 10; wx += 15) {
            ctx.fillRect(wx, wy, 6, 9)
          }
        }
      })

      // Physics
      const p = d.player
      if (keys['Space'] || keys['ArrowUp'] || keys['KeyW']) {
        if (p.grounded) { p.vy = JUMP; p.grounded = false }
      }
      if ((keys['ArrowDown'] || keys['KeyS']) && !p.grounded) {
        p.vy += 1.8
      }
      p.vy += GRAVITY; p.y += p.vy
      if (p.y >= GROUND - p.height) { p.y = GROUND - p.height; p.vy = 0; p.grounded = true }

      // Obstacles
      d.spawnTimer++
      if (d.spawnTimer > 85 + Math.random() * 55) {
        d.obstacles.push({ x: W + 20, y: GROUND - 38, width: 26, height: 38 })
        d.spawnTimer = 0
      }

      // Coins
      d.coinTimer++
      if (d.coinTimer > 45 + Math.random() * 40) {
        d.coins.push({ x: W + 20, y: GROUND - 65 - Math.random() * 80, width: 22, height: 22, collected: false })
        d.coinTimer = 0
      }

      d.obstacles = d.obstacles.filter(o => o.x > -50)
      d.obstacles.forEach(o => {
        o.x -= d.scrollSpeed; drawObstacle(o)
        if (p.x + p.width - 8 > o.x && p.x + 8 < o.x + o.width && p.y + p.height > o.y + 5) {
          setHighScore(prev => Math.max(prev, d.score)); setScore(d.score); setGameState('over')
        }
      })

      d.coins = d.coins.filter(c => c.x > -50 && !c.collected)
      d.coins.forEach(c => {
        c.x -= d.scrollSpeed
        if (p.x + p.width > c.x && p.x < c.x + c.width && p.y + p.height > c.y && p.y < c.y + c.height) {
          c.collected = true; d.score += 10; setScore(d.score)
          for (let i = 0; i < 8; i++) {
            d.particles.push({
              x: c.x + c.width / 2, y: c.y + c.height / 2,
              vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5,
              life: 25, color: '#f59e0b'
            })
          }
        }
        if (!c.collected) drawCoin(c)
      })

      d.particles = d.particles.filter(pt => pt.life > 0)
      d.particles.forEach(pt => {
        pt.x += pt.vx; pt.y += pt.vy; pt.life--
        ctx.globalAlpha = pt.life / 25
        ctx.fillStyle = pt.color; ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4)
        ctx.globalAlpha = 1
      })

      drawCar(p.x, p.y, p.width, p.height)
      d.score += 0.05
      if (d.frame % 10 === 0) setScore(Math.floor(d.score))
      d.scrollSpeed = 3.5 + d.frame * 0.001

      gameLoop.current = requestAnimationFrame(loop)
    }

    gameLoop.current = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(gameLoop.current)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      canvas.removeEventListener('touchstart', onTouch)
      canvas.removeEventListener('click', onTouch)
    }
  }, [gameState])

  return (
    <div className="game-overlay">
      <div className="game-container">
        <button className="game-close" onClick={onClose}>✕</button>
        <div className="game-header">
          <h2>🚕 TF Taxi Runner</h2>
          <p>Weiche den Hindernissen aus und sammle Münzen!</p>
        </div>
        <div className="game-score">
          <div className="game-score-item">Score: <span>{Math.floor(score)}</span></div>
          <div className="game-score-item">Best: <span>{Math.floor(highScore)}</span></div>
        </div>
        <div className="game-canvas-wrapper" style={{ position: 'relative' }}>
          <canvas ref={canvasRef} width={750} height={350} />
          {gameState === 'start' && (
            <div className="game-start-overlay">
              <h3>🚕 TF Taxi Runner</h3>
              <p>⬆ Springen · ⬇ Schnell fallen · Leertaste zum Springen</p>
              <button className="btn btn-accent" onClick={startGame}>Los geht's!</button>
            </div>
          )}
          {gameState === 'over' && (
            <div className="game-over-overlay">
              <h3>Game Over! 💥</h3>
              <div className="final-score">Score: {Math.floor(score)}</div>
              <button className="btn btn-accent" onClick={startGame}>Nochmal spielen</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* =================== APP =================== */
function App() {
  const [showImpressum, setShowImpressum] = useState(false)
  const [showGame, setShowGame] = useState(false)
  const [showMobileNav, setShowMobileNav] = useState(false)

  useEffect(() => {
    document.body.style.overflow = (showImpressum || showGame || showMobileNav) ? 'hidden' : ''
  }, [showImpressum, showGame, showMobileNav])

  return (
    <div className="app">
      {!showImpressum && (
        <>
          <Header onMobileMenu={() => setShowMobileNav(true)} />
          {showMobileNav && <MobileNav onClose={() => setShowMobileNav(false)} />}
          <Hero />
          <About />
          <Services />
          <Drivers />
          <Contact />
          <Footer onImpressum={() => setShowImpressum(true)} />
        </>
      )}
      {showImpressum && (
        <Impressum
          onClose={() => setShowImpressum(false)}
          onGameUnlock={() => { setShowImpressum(false); setShowGame(true) }}
        />
      )}
      {showGame && <Game onClose={() => setShowGame(false)} />}
    </div>
  )
}

export default App
