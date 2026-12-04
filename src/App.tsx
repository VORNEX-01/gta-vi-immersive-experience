import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight,
  MapPin, Menu, X, ChevronRight,
} from 'lucide-react'
import SceneLayer from './SceneLayer'

type Character = {
  id: string
  name: string
  surname: string
  role: string
  tag: string
  image: string
  bio: string
  detail: string
}

const characters: Character[] = [
  {
    id: '01', name: 'JASON', surname: 'DUVAL', role: 'THE KEYS / THE OLD ROUTINE',
    tag: 'A MAN LOOKING FOR AN EXIT',
    image: '/images/jason.webp',
    bio: 'A former soldier who found his way into the Keys working for local drug runners. Jason wants a quieter life, but the people around him keep making that difficult.',
    detail: 'His connection to Brian and his growing partnership with Lucia pull him toward a score with consequences far beyond the money.',
  },
  {
    id: '02', name: 'LUCIA', surname: 'CAMINOS', role: 'VICE CITY / A NEW PLAN',
    tag: 'FRESH OUT. ALL IN.',
    image: '/images/lucia.webp',
    bio: 'After serving time at Leonida Penitentiary, Lucia is out with a clearer idea of what she wants. She is done leaving her future to chance.',
    detail: 'The good life she imagines for her family will take more than luck. Jason may be part of the plan, if she can trust him.',
  },
  {
    id: '03', name: 'CAL', surname: 'HAMPTON', role: 'THE KEYS / THE SIGNAL',
    tag: 'ALWAYS WATCHING THE FEED',
    image: '/images/cal.webp',
    bio: "Jason's friend and one of Brian's associates. Cal prefers the safety of home, where he can monitor Coast Guard communications and make sense of the noise.",
    detail: 'He sees patterns where other people see static, though not every signal is worth following.',
  },
  {
    id: '04', name: 'BOOBIE', surname: 'IKE', role: 'VICE CITY / THE EMPIRE',
    tag: 'A LOCAL NAME WITH REAL WEIGHT',
    image: '/images/boobie.webp',
    bio: 'A Vice City fixture who turned street connections into a legitimate business empire spanning real estate, nightlife and a recording studio.',
    detail: "His partnership with Dre'Quan Priest and Only Raw Records is a major part of his next move.",
  },
  {
    id: "05", name: "DRE'QUAN", surname: "PRIEST", role: "VICE CITY / THE MUSIC BUSINESS",
    tag: 'THE NEXT RECORD COULD CHANGE EVERYTHING',
    image: '/images/drequan.webp',
    bio: "A hustler with his eyes on the music industry. Dre'Quan has been working toward a real career in music long before the opportunity arrived.",
    detail: 'With Real Dimez signed to Only Raw Records, he is trying to turn local momentum into something much bigger.',
  },
  {
    id: '06', name: 'REAL DIMEZ', surname: 'BAE-LUXE & ROXY', role: 'VICE CITY / THE CULTURE',
    tag: 'TWO FRIENDS. ONE FEED.',
    image: '/images/realdimez.webp',
    bio: 'Bae-Luxe and Roxy have been friends since high school. Their music and relentless social presence have turned local notoriety into a growing audience.',
    detail: 'After an early hit and a deal with Only Raw Records, the duo are looking for their next moment.',
  },
  {
    id: '07', name: 'RAUL', surname: 'BAUTISTA', role: 'LEONIDA / THE NEXT SCORE',
    tag: 'EXPERIENCE HAS A PRICE',
    image: '/images/raul.webp',
    bio: 'A seasoned bank robber with confidence, charm and a taste for high-risk opportunities. Raul is always looking for people willing to go further.',
    detail: 'His appetite for bigger scores keeps raising the stakes for everyone in his orbit.',
  },
  {
    id: '08', name: 'BRIAN', surname: 'HEDER', role: 'THE KEYS / THE OLD GUARD',
    tag: 'THE BUSINESS NEVER REALLY STOPS',
    image: '/images/brian.webp',
    bio: 'A veteran smuggler from the Keys who still moves product through his boat yard with his wife Lori. Brian has been around long enough to delegate the dirty work.',
    detail: 'He gives Jason a place to stay, with local jobs and favors attached.',
  },
]

type Place = {
  id: string
  name: string
  subtitle: string
  image: string
  description: string
  atmosphere: string
}

const places: Place[] = [
  { id: '01', name: 'VICE CITY', subtitle: 'THE NEON CAPITAL', image: '/images/vice-city-live.webp', description: 'A city of bright coastlines, crowded streets and a nightlife that never seems to clock out.', atmosphere: 'NEON / MONEY / MOMENTUM' },
  { id: '02', name: 'LEONIDA KEYS', subtitle: 'THE SOUTHERN EDGE', image: '/images/keys.webp', description: 'A chain of islands where the water is clear, the roads run long and old connections still matter.', atmosphere: 'SALT AIR / BOATYARDS / OLD DEALS' },
  { id: '03', name: 'PORT GELLHORN', subtitle: 'THE GULF SIDE', image: '/images/port-gellhorn.webp', description: 'A quieter coastal town with a rougher edge and a very different rhythm from Vice City.', atmosphere: 'GULF COAST / SMALL TOWN / BIG PLANS' },
  { id: '04', name: 'AMBROSIA', subtitle: 'INDUSTRIAL LEONIDA', image: '/images/ambrosia.webp', description: 'An industrial landscape where smoke stacks, working streets and the local economy share the same skyline.', atmosphere: 'INDUSTRY / HARD WORK / HEAT' },
  { id: '05', name: 'GRASSRIVERS', subtitle: 'THE WETLANDS', image: '/images/grassrivers.webp', description: 'A wild stretch of the state where the landscape opens up and the city feels a long way away.', atmosphere: 'WETLANDS / WILDLIFE / BACK ROADS' },
  { id: '06', name: 'MOUNT KALAGA', subtitle: 'NATIONAL PARK', image: '/images/mount-kalaga.webp', description: 'A change of pace: forest, water and open country far from the neon glow of the coast.', atmosphere: 'FOREST / RIVERS / OPEN COUNTRY' },
]

const navItems = [
  { id: 'story', label: 'THE STORY' },
  { id: 'people', label: 'THE PEOPLE' },
  { id: 'world', label: 'THE STATE' },
  { id: 'after-dark', label: 'AFTER DARK' },
  { id: 'radio', label: 'THE AIRWAVES' },
  { id: 'night-run', label: 'NIGHT RUN' },
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const visible = new Set<HTMLElement>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const node = entry.target as HTMLElement
        if (entry.isIntersecting) visible.add(node)
        else visible.delete(node)
      })
    }, { rootMargin: '100px 0px' })
    targets.forEach((node) => observer.observe(node))
    let frame = 0
    const update = () => {
      frame = 0
      const center = window.innerHeight * 0.5
      visible.forEach((node) => {
        const rect = node.getBoundingClientRect()
        const speed = Number(node.dataset.parallax || 0.05)
        const offset = (rect.top + rect.height * 0.5 - center) * -speed
        node.style.setProperty('--parallax-y', offset.toFixed(1) + 'px')
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('story')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      setScrolled(window.scrollY > 50)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActive(current.target.id)
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const close = () => setMenuOpen(false)
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return <header className={'site-header ' + (scrolled ? 'is-scrolled ' : '') + (menuOpen ? 'menu-open' : '')}>
    <a className="brand" href="#top" onClick={close} aria-label="VICE. Return to top"><span className="brand-symbol">V</span><span className="brand-name">VICE<span>.</span></span></a>
    <nav className="main-nav" aria-label="Main navigation">
      {navItems.map((item) => <a key={item.id} href={'#' + item.id} onClick={close} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}
    </nav>
    <a className="header-index" href="#world">FIELD GUIDE <span>01 / 06</span></a>
    <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X/> : <Menu/>}</button>
    <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
      {navItems.map((item) => <a key={item.id} href={'#' + item.id} onClick={close}>{item.label}<ChevronRight size={15}/></a>)}
    </nav>
    <div className="scroll-progress" style={{ transform: 'scaleX(' + progress / 100 + ')' }} />
  </header>
}

function CharacterExplorer() {
  const [selected, setSelected] = useState(0)
  const person = characters[selected]
  const previous = () => setSelected((value) => (value - 1 + characters.length) % characters.length)
  const next = () => setSelected((value) => (value + 1) % characters.length)

  return <div className="character-explorer" data-reveal>
    <div className="character-stage">
      <div className="character-stage-image" key={person.id}>
        <img src={person.image} alt={person.name + ' ' + person.surname} loading="lazy" decoding="async" />
        <div className="character-stage-shade"/>
        <span className="stage-number">{person.id} <i>/ 08</i></span>
        <span className="stage-stamp">LEONIDA / PERSONNEL INDEX</span>
      </div>
      <div className="character-stage-copy" key={person.id + '-copy'} aria-live="polite" aria-atomic="true">
        <div className="character-meta"><span>SUBJECT FILE / {person.id}</span><span>LEONIDA DATABASE</span></div>
        <p className="character-role">{person.role}</p>
        <h3>{person.name}<br/><em>{person.surname}</em></h3>
        <p className="character-tag">{person.tag}</p>
        <p className="character-bio">{person.bio}</p>
        <p className="character-detail">{person.detail}</p>
        <div className="character-controls">
          <span>SELECTED SUBJECT <b>{String(selected + 1).padStart(2, '0')} / 08</b></span>
          <div><button onClick={previous} aria-label="Previous character"><ArrowLeft size={17}/></button><button onClick={next} aria-label="Next character"><ArrowRight size={17}/></button></div>
        </div>
      </div>
    </div>
    <div className="character-selector" role="group" aria-label="Choose a character">
      {characters.map((item, index) => <button key={item.id} className={selected === index ? 'is-active' : ''} onClick={() => setSelected(index)} aria-pressed={selected === index}>
        <span className="selector-image"><img src={item.image} alt="" loading="lazy" decoding="async"/><i>{item.id}</i></span>
        <span className="selector-name">{item.name}</span>
        <span className="selector-role">{item.surname || 'LEONIDA'}</span>
      </button>)}
    </div>
  </div>
}

function WorldExplorer() {
  const [selected, setSelected] = useState(0)
  const place = places[selected]
  return <div className="world-explorer" data-reveal>
    <div className="world-feature" key={place.id} aria-live="polite" aria-atomic="true">
      <img src={place.image} alt={place.name + ' landscape'} loading="lazy" decoding="async" />
      <div className="world-feature-shade"/>
      <div className="world-feature-top"><span>LEONIDA FIELD GUIDE / {place.id}</span><span><MapPin size={13}/> {place.name}</span></div>
      <div className="world-feature-copy">
        <p>{place.subtitle}</p>
        <h3>{place.name}</h3>
        <span>{place.description}</span>
        <b>{place.atmosphere}</b>
      </div>
      <span className="world-feature-watermark">{place.id}</span>
    </div>
    <div className="world-selector" role="group" aria-label="Explore Leonida regions">
      {places.map((item, index) => <button key={item.id} className={selected === index ? 'is-active' : ''} onClick={() => setSelected(index)} aria-pressed={selected === index}>
        <span>{item.id}</span><b>{item.name}</b><ArrowUpRight size={15}/>
      </button>)}
    </div>
  </div>
}

function AtmosphereExperience() {
  const [mode, setMode] = useState<'day' | 'night'>('night')
  return <section id="atmosphere" className={'atmosphere-section ' + mode} data-atmosphere>
    <div className="atmosphere-backdrop" /><div className="atmosphere-vignette" /><div className="atmosphere-grain" />
    <div className="atmosphere-top"><span>LEONIDA / ATMOSPHERIC STUDY</span><span>FIELD NOTE 06 - 24</span></div>
    <div className="atmosphere-content" data-reveal>
      <p className="eyebrow"><span className="eyebrow-line" /> ONE CITY. TWO DIFFERENT WORLDS.</p>
      <h2>{mode === 'day' ? <>THE HEAT<br/>OF THE <em>DAY.</em></> : <>THE GLOW<br/>OF THE <em>NIGHT.</em></>}</h2>
      <p>{mode === 'day' ? 'Sunlight on the water. Heat rising off the streets. A city that wears its confidence in full view.' : 'Neon in the haze. Reflections on wet pavement. The same streets, seen through a different kind of light.'}</p>
      <div className="atmosphere-switch" role="group" aria-label="Change the city atmosphere">
        <button className={mode === 'day' ? 'active' : ''} onClick={() => setMode('day')} aria-pressed={mode === 'day'}><span className="switch-sun"/> DAY SHIFT</button>
        <button className={mode === 'night' ? 'active' : ''} onClick={() => setMode('night')} aria-pressed={mode === 'night'}><span className="switch-moon"/> NIGHT SHIFT</button>
      </div>
    </div>
    <div className="atmosphere-orbit orbit-a"/><div className="atmosphere-orbit orbit-b"/>
    <div className="atmosphere-bottom"><span>LIGHT CHANGES EVERYTHING</span><span>VICE CITY / LEONIDA</span></div>
  </section>
}

function LeonidaRadio() {
  const [selected, setSelected] = useState(0)
  const [scanning, setScanning] = useState(false)
  const signals = [
    { name: 'VICE CITY', frequency: '88.4', zone: 'COASTAL TRANSMISSION', line: 'THE CITY IS WIDE AWAKE.', copy: 'Neon on the water. Engines in the distance. Somewhere, another night is getting started.', image: '/images/vice-city-live.webp', code: 'VC-884' },
    { name: 'LEONIDA KEYS', frequency: '104.2', zone: 'SOUTHERN RELAY', line: 'NOTHING STAYS BURIED.', copy: 'Salt in the air, old boats at the docks, and stories that travel farther than the tide.', image: '/images/keys.webp', code: 'LK-104' },
    { name: 'PORT GELLHORN', frequency: '91.6', zone: 'GULF COAST RELAY', line: 'THE QUIET HAS A SOUND.', copy: 'A slower stretch of coastline. A different kind of trouble. The signal is still coming through.', image: '/images/port-gellhorn.webp', code: 'PG-916' },
    { name: 'GRASSRIVERS', frequency: '107.3', zone: 'INLAND FIELD SIGNAL', line: 'OUT HERE, YOU LISTEN.', copy: 'Water, wind and open country. The city feels distant, but Leonida never really goes quiet.', image: '/images/grassrivers.webp', code: 'GR-107' },
  ]
  const signal = signals[selected]
  useEffect(() => {
    if (!scanning) return
    const timer = window.setTimeout(() => setScanning(false), 850)
    return () => window.clearTimeout(timer)
  }, [scanning, selected])
  return <section className="radio-section" id="radio">
    <div className="radio-backdrop" style={{ backgroundImage: 'url(' + signal.image + ')' }} key={signal.image}/>
    <div className="radio-shade"/>
    <div className="radio-topline"><span>LEONIDA PUBLIC FREQUENCY</span><span>INDEPENDENT SIGNAL NETWORK / 24 HRS</span></div>
    <div className="radio-layout">
      <div className="radio-editorial" data-reveal>
        <p className="eyebrow"><span className="eyebrow-line"/> TUNE INTO THE STATE</p>
        <h2>THE CITY<br/>HAS A <em>VOICE.</em></h2>
        <p className="radio-lede">Every place has a frequency. Every frequency has a story. Find yours somewhere on the dial.</p>
        <div className="radio-now" aria-live="polite">
          <div className="radio-disc"><span/><i/><b/></div>
          <div><small>NOW RECEIVING</small><strong>{signal.name}</strong><span>{signal.zone}</span></div>
        </div>
      </div>
        <div className="radio-field-card" aria-label="Live radio coverage map">
          <div className="radio-field-head"><span>LIVE COVERAGE / LEONIDA</span><b><i/> NETWORK ACTIVE</b></div>
          <div className="radio-field-visual">
            <svg viewBox="0 0 320 150" role="img" aria-label="Schematic map showing four radio relay stations">
              <path d="M12 102 L65 82 106 103 151 54 196 70 245 30 306 48 M20 25 L76 45 119 22 174 45 221 18 294 12 M44 140 L91 112 146 132 198 101 255 119 300 94" className="field-map-road"/>
              <path d="M160 75 L76 45 M160 75 L245 30 M160 75 L196 70 M160 75 L91 112" className="field-map-link"/>
              <circle cx="160" cy="75" r="36" className="field-map-ring"/><circle cx="160" cy="75" r="23" className="field-map-ring inner"/><circle cx="160" cy="75" r="4" className="field-map-core"/>
              {[[76,45],[245,30],[196,70],[91,112]].map((p,i)=><g key={i} className={'field-map-node '+(selected===i?'active':'')}><circle cx={p[0]} cy={p[1]} r="7"/><circle cx={p[0]} cy={p[1]} r="2.5"/></g>)}
            </svg>
            <span className="field-map-caption">RELAY NETWORK / SCHEMATIC ONLY</span>
          </div>
          <div className="radio-field-stats"><div><small>ACTIVE RELAYS</small><b>04 <i>/ 04</i></b></div><div><small>CURRENT SOURCE</small><b>{signal.code}</b></div><div><small>FREQUENCY</small><b>{signal.frequency} <i>MHz</i></b></div></div>
        </div>
      <div className="radio-console" data-reveal>
        <div className="radio-console-head"><span><i/> SIGNAL LOCKED</span><span>{signal.code} / 0{selected+1}</span></div>
        <div className="radio-frequency"><strong>{signal.frequency}</strong><span>FM</span><small>MHz</small></div>
        <div className={"radio-wave " + (scanning ? "is-scanning" : "")} aria-hidden="true">{Array.from({length:42}).map((_,i)=><i key={i} style={{'--bar':(12+((i*17+selected*13)%58))+'px','--delay':(i%13)*-.11+'s'} as React.CSSProperties}/>)}</div>
        <div className="radio-console-rule"/>
        <p className="radio-transmission">{signal.line}</p>
        <p className="radio-description">{signal.copy}</p>
        <div className="radio-dial-label"><span>SELECT A FREQUENCY</span><span>88 TO 108 MHz</span></div>
        <div className="radio-stations">{signals.map((item,index)=><button key={item.code} className={selected===index?'active':''} onClick={()=>{setSelected(index);setScanning(false)}} aria-pressed={selected===index}><small>{item.frequency}</small><b>{item.name}</b><i/></button>)}</div>
        <button className={'radio-scan '+(scanning?'scanning':'')} disabled={scanning} onClick={()=>{setSelected((selected+1)%signals.length);setScanning(true)}}><span>{scanning?'LOCKING FREQUENCY...':'SCAN NEXT FREQUENCY'}</span><b>{scanning?'...':'GO'}</b></button>
      </div>
    </div>
    <div className="radio-bottomline"><span>NO STATIC. JUST STORIES.</span><span>TRANSMITTING ACROSS LEONIDA</span></div>
  </section>
}
function NightRun() {
  const [route, setRoute] = useState(0)
  const [briefing, setBriefing] = useState(false)
  const routes = [
    { id:'01', name:'NEON RUN', zone:'VICE CITY / OCEAN DRIVE', type:'URBAN / HIGH INTENSITY', time:'02:17 AM', distance:'08.4 MI', risk:'HIGH', color:'#f28bb8', image:'/images/vice-city-live.webp', title:'THE CITY NEVER BLINKS.', copy:'Cut through the electric heart of Vice City. Bright streets, restless traffic and a skyline that never lets you disappear.', path:'M35 220 C90 205 92 100 170 120 S260 240 315 170 S410 70 470 100', points:[[35,220],[170,120],[315,170],[470,100]] },
    { id:'02', name:'COASTLINE', zone:'LEONIDA KEYS / SOUTHBOUND', type:'COASTAL / OPEN ROAD', time:'04:42 AM', distance:'16.8 MI', risk:'MEDIUM', color:'#e8b47d', image:'/images/keys.webp', title:'FOLLOW THE LAST LIGHT.', copy:'Leave the noise behind. A long stretch of coastal road, dark water on either side and nowhere you need to be.', path:'M35 80 C95 90 110 200 185 170 S275 65 330 130 S415 210 470 185', points:[[35,80],[185,170],[330,130],[470,185]] },
    { id:'03', name:'OFF THE GRID', zone:'GRASSRIVERS / INLAND', type:'WILDERNESS / LOW VISIBILITY', time:'05:36 AM', distance:'21.2 MI', risk:'UNKNOWN', color:'#a9c49b', image:'/images/grassrivers.webp', title:'NO SIGNAL. NO WITNESSES.', copy:'Take the backroads into the wetlands. The horizon opens up, the signal fades and every turn feels like a different world.', path:'M35 185 C100 185 110 65 190 105 S260 230 330 190 S405 75 470 90', points:[[35,185],[190,105],[330,190],[470,90]] },
  ]
  const item = routes[route]
  return <section className="night-run" id="night-run">
    <div className="run-image" style={{backgroundImage:'url('+item.image+')'}} key={item.image}/>
    <div className="run-overlay"/>
    <div className="run-top"><span>LEONIDA / ROUTE PLANNER</span><span>FIELD SIMULATION / LIVE</span></div>
    <div className="run-heading" data-reveal><p className="eyebrow"><span className="eyebrow-line"/> YOUR NIGHT. YOUR CALL.</p><h2>CHOOSE<br/>YOUR <em>ROUTE.</em></h2><p>Three ways through Leonida. No perfect route. Just the one you choose.</p></div>
    <div className="run-console" data-reveal>
      <div className="run-map">
        <div className="run-map-grid"/>
        <div className="run-map-label label-a">LEONIDA / STATE MAP</div><div className="run-map-label label-b">NORTH / UP</div>
        <svg viewBox="0 0 500 280" role="img" aria-label={'Abstract route map for '+item.name}>
          <defs><filter id="routeGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <path d="M18 45 L80 20 130 55 185 25 245 48 300 18 365 48 480 28 M10 130 L80 110 140 140 205 105 265 135 330 100 400 130 485 95 M20 240 L90 210 155 250 220 205 290 240 355 205 420 245 485 210 M90 8 L105 80 80 150 120 270 M220 12 L235 75 205 150 250 270 M360 8 L345 80 385 160 350 270" className="map-roads"/>
          <path d={item.path} className="map-route" style={{stroke:item.color}}/>
          {item.points.map((point,index)=><g key={index} className="map-point" style={{'--point-delay':index*.22+'s'} as React.CSSProperties}><circle cx={point[0]} cy={point[1]} r="11"/><circle cx={point[0]} cy={point[1]} r="3.5"/><text x={point[0]} y={point[1]-17}>{String(index+1).padStart(2,'0')}</text></g>)}
        </svg>
        <div className="run-map-coord">LAT 25 N / LONG 80 W<br/>VISUAL ROUTE STUDY</div>
        <div className="run-map-stamp">V</div>
      </div>
      <div className="run-details">
        <div className="run-detail-top"><span>AVAILABLE ROUTES / 03</span><span>SELECT DESTINATION</span></div>
        <div className="run-options">{routes.map((r,index)=><button key={r.id} className={route===index ? "selected" : ""} onClick={()=>{setRoute(index);setBriefing(false)}} aria-pressed={route===index}><span>{r.id}</span><b>{r.name}</b><small>{r.zone}</small><i>OPEN</i></button>)}</div>
        <div className="run-selected" aria-live="polite">
          <div className="run-selected-meta"><span>{item.type}</span><span style={{color:item.color}}>/ {item.risk} RISK</span></div>
          <h3>{item.title}</h3><p>{item.copy}</p>
          <div className="run-stats"><div><small>LOCAL TIME</small><b>{item.time}</b></div><div><small>ROUTE LENGTH</small><b>{item.distance}</b></div><div><small>CONDITIONS</small><b>{item.risk}</b></div></div>
        </div>
        <button className="run-launch" onClick={()=>setBriefing(!briefing)}><span>{briefing?'CLOSE FIELD BRIEF':'OPEN FIELD BRIEF'}</span><b>{briefing ? 'CLOSE' : 'OPEN'}</b></button>
        {briefing&&<div className="run-brief"><span>FIELD BRIEF / {item.id}</span><p>{item.copy} This is a fan-made visual route concept, not an in-game mission or confirmed map route.</p></div>}
      </div>
    </div>
    <div className="run-bottom"><span>ROUTE DATA / CREATIVE FAN CONCEPT</span><span>THE LONG WAY IS SOMETIMES THE POINT.</span></div>
  </section>
}
function SignalTrace() {
  const [found, setFound] = useState<number[]>([])
  const signals = [
    { id: 1, place: 'VICE CITY / OCEAN DRIVE', freq: '104.7 FM', clue: 'A voice beneath the neon.' },
    { id: 2, place: 'LEONIDA KEYS / SOUTH POINT', freq: '91.3 FM', clue: 'Something is riding the static.' },
    { id: 3, place: 'GRASSRIVERS / DEEP COUNTRY', freq: '88.6 FM', clue: 'Where the signal gets thin.' },
  ]
  const done = found.length === 3
  return <div className="signal-trace" id="signal-trace" data-reveal>
    <div className="signal-trace-head"><div><p className="eyebrow">UNLISTED FREQUENCIES / BONUS ACTIVITY</p><h3>FIND THE <em>SIGNAL.</em></h3></div><b>{String(found.length).padStart(2,'0')} / 03 <small>TRACES FOUND</small></b></div>
    <p className="signal-intro">Three transmissions are buried across Leonida. Tune in to each frequency and piece together the message. A fan-made discovery, hidden in plain sight.</p>
    <div className="signal-cards">{signals.map((s) => {const active=found.includes(s.id);return <button key={s.id} className={'signal-card '+(active?'is-found':'')} onClick={()=>setFound(v=>v.includes(s.id)?v:[...v,s.id])} aria-pressed={active}><small>TRACE / 0{s.id}</small><strong>{active?s.freq:'---.- FM'}</strong><b>{s.place}</b><span>{active?s.clue:'TAP TO SCAN FREQUENCY'}</span><i>{active?'TRANSMISSION CAPTURED':'INITIATE SCAN +'}</i></button>})}</div>
    <div className={'signal-decode '+(done?'is-complete':'')} aria-live="polite"><small>{done?'INCOMING TRANSMISSION / DECODED':'ENCRYPTED TRANSMISSION / LOCKED'}</small><strong>{done?'THE CITY IS ONLY THE BEGINNING.':'SIGNAL / / /'}</strong><span>{done?'ALL THREE SIGNALS RECOVERED.':'RECOVER ALL THREE SIGNALS TO DECODE THE MESSAGE.'}</span></div>
  </div>
}
function FieldNotes() {
  const notes = [
    { no: '01', title: 'THE NEON COAST', tag: 'VICE CITY', image: '/images/vice-city-live.webp', size: 'wide' },
    { no: '02', title: 'WHERE THE ROAD ENDS', tag: 'LEONIDA KEYS', image: '/images/keys.webp', size: '' },
    { no: '03', title: 'A DIFFERENT KIND OF QUIET', tag: 'MOUNT KALAGA', image: '/images/mount-kalaga.webp', size: '' },
    { no: '04', title: 'BUILT ON THE EDGE', tag: 'AMBROSIA', image: '/images/ambrosia.webp', size: '' },
    { no: '05', title: 'BEYOND THE CITY LIMITS', tag: 'GRASSRIVERS', image: '/images/grassrivers.webp', size: 'tall' },
    { no: '06', title: 'THE OTHER SIDE OF LEONIDA', tag: 'PORT GELLHORN', image: '/images/port-gellhorn.webp', size: '' },
  ]
  return <section id="field-notes" className="field-notes section-pad" data-atmosphere="notes">
    <div className="section-index" data-reveal><span>06</span><i/> VISUAL FIELD NOTES</div>
    <div className="field-notes-heading" data-reveal><div><p className="eyebrow">POSTCARDS FROM THE EDGE</p><h2>NO TWO<br/>PLACES <em>ALIKE.</em></h2></div><div className="editorial-aside"><p>Six corners of one restless state. Take a closer look at the places that give Leonida its character.</p><div className="editorial-art art-archive" aria-hidden="true"><i/><i/><b/><span/></div><div className="editorial-index"><span>VISUAL ARCHIVE / 06 FRAMES</span><b>06 <small>POSTCARDS COLLECTED</small></b><em>SCROLL TO EXPLORE THE COLLECTION</em></div></div></div>
    <div className="field-notes-grid">
      {notes.map((note) => <figure key={note.no} className={'field-note ' + note.size} data-reveal>
        <img src={note.image} alt={note.tag + ' landscape'} loading="lazy" decoding="async"/><div className="field-note-shade"/>
        <span className="field-note-number">{note.no} / 06</span>
        <figcaption><small>{note.tag}</small><b>{note.title}</b></figcaption><span className="field-note-cross">+</span>
      </figure>)}
    </div>
    <SignalTrace/>
    <div className="field-notes-foot"><span>LEONIDA / VISUAL ARCHIVE</span><span>COLLECT MOMENTS. NOT MILES.</span></div>
  </section>
}
function App() {
  useReveal()
  useParallax()

  return <div className="site-shell">
    <a className="skip-link" href="#main">SKIP TO CONTENT</a>
    <Header/>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-image" data-parallax="0.035"/>
        <div className="hero-tint"/>
        <SceneLayer/>
        <div className="hero-grain"/>
        <div className="hero-topline"><span>VICE CITY / LEONIDA, USA</span><span>LEONIDA / FIELD REPORT <i/></span></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"/> THE SUNSHINE STATE. THE SHADY SIDE.</p>
          <h1><span>WELCOME TO</span><strong>VICE<br/><em>CITY</em><b>.</b></strong></h1>
          <p className="hero-description">A place built on bright lights,<br/>bad decisions and second chances.</p>
          <div className="hero-actions">
            <a className="round-link" href="#story"><span><ArrowDown size={18}/></span><b>ENTER LEONIDA</b></a>
          </div>
        </div>
        <div className="hero-bottomline"><span>AN UNOFFICIAL FAN EXPERIENCE</span><span>ONE STATE. A THOUSAND STORIES.</span><a href="#story">SCROLL TO EXPLORE <b>&#8595;</b></a></div>
        <div className="hero-side-label">A STATE BUILT ON CONTRAST</div>
        
        <div className="state-ticker" aria-label="Regions of Leonida"><div className="ticker-track">{Array.from({ length: 2 }).map((_, index) => <span key={index}>VICE CITY <i>/</i> LEONIDA KEYS <i>/</i> PORT GELLHORN <i>/</i> AMBROSIA <i>/</i> GRASSRIVERS <i>/</i> MOUNT KALAGA <i>/</i></span>)}</div></div>
      </section>

      <section className="story-section section-pad" id="story">
        <div className="section-index" data-reveal><span>01</span><i/> THE PREMISE</div>
        <div className="story-heading" data-reveal>
          <div><p className="eyebrow">PARADISE IS A MATTER OF PERSPECTIVE</p><h2>THE SUN IS<br/>BRIGHTER <em>HERE.</em></h2></div>
          <div className="story-aside"><p className="story-intro">So are the consequences. In Leonida, every bright idea casts a long shadow - and every easy score comes with a price.</p><div className="editorial-art art-story" aria-hidden="true"><i/><b/><span/></div>
          <div className="story-aside-index"><span>LEONIDA / QUICK READ</span><b>01 <i>STATE</i></b><div><span>06</span><small>REGIONS TO EXPLORE</small></div><div><span>08</span><small>CHARACTER FILES</small></div><div><span>03</span><small>WAYS THIS CAN GO WRONG</small></div></div></div>
        </div>
        <div className="story-frame" data-reveal>
          <div className="story-frame-image"><img src="/images/hero-jason-lucia.webp" alt="Jason and Lucia in Leonida" decoding="async" data-parallax="0.035"/><span className="frame-index">VICE CITY / TWO SIDES OF THE SAME COIN</span></div>
          <div className="story-frame-copy">
            <span className="story-kicker">JASON DUVAL & LUCIA CAMINOS</span>
            <h3>TOGETHER<br/>IS A <em>RISK.</em></h3>
            <p>When a job goes wrong, Jason and Lucia find themselves caught in a criminal conspiracy stretching across Leonida. Getting out means relying on each other, even when trust is the hardest thing to hold onto.</p>
            <a className="text-link" href="#people">MEET THE PEOPLE <ArrowRight size={15}/></a>
            <div className="story-frame-foot"><span>02 LEADS</span><span>ONE BAD TURN</span></div>
          </div>
        </div>
      </section>

      <section className="people-section section-pad" id="people">
        <div className="section-index" data-reveal><span>02</span><i/> THE PEOPLE</div>
        <div className="section-heading-row" data-reveal><div><p className="eyebrow">NOBODY IS JUST PASSING THROUGH</p><h2>EVERYBODY<br/>WANTS <em>SOMETHING.</em></h2></div><div className="editorial-aside"><p>Eight files. Different ambitions. One state that has a way of putting everyone in the same frame.</p><div className="editorial-art art-cast" aria-hidden="true"><i/><i/><i/><b/><span/></div><div className="editorial-index"><span>THE CAST / 01 - 08</span><div className="cast-markers">{Array.from({length:8},(_,i)=><i key={i} className={i<2?"lead":""}/>)}</div><b>08 <small>CHARACTER FILES</small></b><em>SELECT A FILE TO OPEN THE DOSSIER</em></div></div></div>
        <CharacterExplorer/>
      </section>

      <section className="world-section section-pad" id="world">
        <div className="section-index" data-reveal><span>03</span><i/> THE STATE OF LEONIDA</div>
        <div className="section-heading-row world-heading" data-reveal><div><p className="eyebrow">SIX PLACES. SIX DIFFERENT TEMPOS.</p><h2>DON'T JUST<br/>SEE THE <em>COAST.</em></h2></div><div className="editorial-aside"><p>Leave the neon behind. Follow the roads, the water and the stories that keep unfolding beyond Vice City.</p><div className="editorial-art art-world" aria-hidden="true"><i/><i/><i/><b/><span/></div><div className="editorial-index"><span>FIELD GUIDE / LEONIDA</span><div className="region-route"><i/><i/><i/><i/><i/><i/></div><b>06 <small>REGIONS / ONE STATE</small></b><em>VICE CITY / THE OUTER REACHES</em></div></div></div>
        <WorldExplorer/>
      </section>

      <section className="after-dark" id="after-dark">
        <div className="after-dark-image" data-parallax="0.035"/>
        <div className="after-dark-overlay"/>
        <div className="after-dark-copy" data-reveal>
          <div className="section-index"><span>04</span><i/> AFTER DARK</div>
          <p className="eyebrow">VICE CITY / 02:17 AM</p>
          <h2>THE NIGHT<br/>IS <em>WIDE OPEN.</em></h2>
          <p>When the sun drops, the city changes its rhythm. The lights get louder. The choices get worse. And the best stories rarely happen before midnight.</p>
          <a className="text-link" href="#street-life">TAKE THE LONG WAY <ArrowRight size={16}/></a>
        </div>
        <div className="after-dark-coordinate">VICE CITY<br/>NIGHT SHIFT</div>
        <div className="after-dark-caption">NO CURFEW / NO CLEAN GETAWAYS</div>
      </section>

      <AtmosphereExperience/>

      <section className="street-section section-pad" id="street-life">
        <div className="section-index" data-reveal><span>05</span><i/> BETWEEN THE LANDMARKS</div>
        <div className="section-heading-row street-heading" data-reveal><div><p className="eyebrow">LOOK CLOSER</p><h2>THE WORLD<br/>DOES NOT <em>POSE.</em></h2></div><div className="editorial-aside"><p>It keeps moving when you look away. The details are what make a place feel lived in.</p><div className="editorial-art art-street" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><b/><span/></div><div className="editorial-index"><span>OBSERVATION LOG / STREET LEVEL</span><div className="street-signal"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><b>24/7 <small>THE CITY NEVER HOLDS STILL</small></b><em>KEEP YOUR EYES OPEN</em></div></div></div>
        <div className="street-gallery">
          <figure className="street-large" data-reveal><img src="/images/grassrivers.webp" alt="The open country of Leonida" loading="lazy" data-parallax="0.04"/><figcaption><span>01 / OUTSIDE THE CITY</span><b>THE WILD SIDE</b></figcaption></figure>
          <figure data-reveal><img src="/images/port-gellhorn.webp" alt="Port Gellhorn" loading="lazy" data-parallax="0.04"/><figcaption><span>02 / GULF COAST</span><b>PORT GELLHORN</b></figcaption></figure>
          <figure data-reveal><img src="/images/keys.webp" alt="Leonida Keys" loading="lazy" data-parallax="0.04"/><figcaption><span>03 / SOUTHERN EDGE</span><b>THE KEYS</b></figcaption></figure>
        </div>
      </section>

      <FieldNotes/>
      <LeonidaRadio/>
      <NightRun/>

      <section className="finale">
        <div className="finale-bg"/>
        <div className="finale-content" data-reveal><p className="eyebrow">END OF THE ROAD? NOT EVEN CLOSE.</p><h2>SEE YOU<br/><em>IN VICE.</em></h2><a href="#top" className="round-link"><span><ArrowUpRight size={18}/></span><b>RUN IT BACK</b></a></div>
        <span className="finale-coordinate">LEONIDA / END OF TRANSMISSION</span>
      </section>
    </main>
    <footer className="site-footer">
      <div className="footer-top"><span>AN UNOFFICIAL FAN-MADE EXPERIENCE</span><span>LEONIDA / 2026</span></div>
      <div className="footer-word">VICE<span>.</span></div>
      <div className="footer-bottom">
        <div className="legal"><p>AN INDEPENDENT FAN-MADE VISUAL EXPERIENCE.</p><p>ALL GAME CHARACTERS AND RELATED MATERIALS BELONG TO THEIR RESPECTIVE OWNERS.</p></div>
        <a className="creator" href="https://www.linkedin.com/in/vornex01" target="_blank" rel="noopener noreferrer"><small>DESIGNED & BUILT BY</small><strong>VORNEX <ArrowUpRight size={20}/></strong><span>CONNECT ON LINKEDIN</span></a>
      </div>
      <div className="footer-bar"><span>VORNEX / 2026</span><span>BUILT TO BE EXPERIENCED, NOT JUST VIEWED.</span><span>NOT AN OFFICIAL ROCKSTAR WEBSITE.</span></div>
    </footer>
  </div>
}

export default App








