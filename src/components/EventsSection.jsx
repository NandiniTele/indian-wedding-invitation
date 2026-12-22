// Event cards ported from wedding-invitation-2/src/components/CelebrationsSection.jsx
// (peacock dome arch, line-art drawing animation), with per-event doodles, pillar vines
// and a flowering hedge added on top. Styles live under
// "Event cards" in index.css; the SVG symbols they reference are in EventsDefs.jsx.
import { useEffect, useId, useRef, useState } from 'react'
import c from '../weddingConfig'
import { Mandala, Toran } from './Deco'
import EventsDefs from './EventsDefs'

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

// '2027-02-02' -> 'TUE · 02 FEB 2027'
function formatDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number)
  if (!y || !m || !d) return iso || ''
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return `${DAYS[day]} · ${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`
}

const mapsLink = (place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`

const DOME_RIBS = [
  { qx: 120, endX: 92, delay: '0.12s' },
  { qx: 135, endX: 114, delay: '0.14s' },
  { qx: 150, endX: 136, delay: '0.16s' },
  { qx: 165, endX: 158, delay: '0.18s' },
  { qx: 180, endX: 180, delay: '0.20s' },
  { qx: 195, endX: 202, delay: '0.21s' },
  { qx: 210, endX: 224, delay: '0.23s' },
  { qx: 225, endX: 246, delay: '0.25s' },
  { qx: 240, endX: 268, delay: '0.27s' },
]

const SCALLOPS = Array.from({ length: 16 }, (_, i) => ({
  x: 86 + i * 12,
  delay: `${(0.29 + i * 0.018).toFixed(2)}s`,
}))

const CORNICE_DOTS = Array.from({ length: 13 }, (_, i) => ({
  cx: 96 + i * 14,
  delay: `${(0.58 + i * 0.018).toFixed(2)}s`,
}))

const DIYAS = Array.from({ length: 13 }, (_, i) => ({
  x: 48 + i * 21,
  delay: `${(0.81 + i * 0.018).toFixed(2)}s`,
}))

function EventIcon({ type }) {
  const cls = 'ico draw -mt-1 mb-[2px] h-[62px] w-[62px]'
  switch (type) {
    case 'rings':
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="26" cy="40" r="13" pathLength="1" style={{ '--d': '0.05s' }} />
          <circle cx="40" cy="40" r="13" pathLength="1" style={{ '--d': '0.29s' }} />
          <path d="M40 27 L35 21 L40 14 L45 21 Z" pathLength="1" style={{ '--d': '0.53s' }} />
          <path d="M35 21 H45" pathLength="1" style={{ '--d': '0.77s' }} />
          <path d="M50 12 L54 8 M52 17 H57 M47 9 V4" pathLength="1" style={{ '--d': '1.01s' }} />
        </svg>
      )
    case 'mehendi':
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M44 8 L56 20 L26 46 L18 46 L18 38 Z" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M40 14 L50 24" pathLength="1" style={{ '--d': '0.20s' }} />
          <path d="M18 46 L12 52" pathLength="1" style={{ '--d': '0.35s' }} />
          <path d="M12 52 C6 58 14 63 20 58 C25 54 31 57 30 61" pathLength="1" style={{ '--d': '0.50s' }} />
          <circle cx="36" cy="57" r="1.5" pathLength="1" style={{ '--d': '0.65s' }} />
          <circle cx="42" cy="54" r="1.5" pathLength="1" style={{ '--d': '0.80s' }} />
          <path d="M8 20 C14 16 18 20 16 26 C12 26 8 24 8 20Z" pathLength="1" style={{ '--d': '0.95s' }} />
          <path d="M14 30 C18 30 20 34 18 38" pathLength="1" style={{ '--d': '1.10s' }} />
        </svg>
      )
    case 'haldi':
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M8 34 H56 C54 48 44 54 32 54 C20 54 10 48 8 34 Z" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M24 54 L22 59 H42 L40 54" pathLength="1" style={{ '--d': '0.18s' }} />
          <path d="M16 34 C20 27 44 27 48 34" pathLength="1" style={{ '--d': '0.32s' }} />
          <circle cx="24" cy="22" r="5" pathLength="1" style={{ '--d': '0.45s' }} />
          <circle cx="24" cy="22" r="2" pathLength="1" style={{ '--d': '0.58s' }} />
          <circle cx="36" cy="18" r="6" pathLength="1" style={{ '--d': '0.72s' }} />
          <circle cx="36" cy="18" r="2.4" pathLength="1" style={{ '--d': '0.85s' }} />
          <circle cx="47" cy="25" r="4" pathLength="1" style={{ '--d': '0.98s' }} />
          <path d="M14 42 C20 46 26 46 32 44" pathLength="1" style={{ '--d': '1.12s' }} />
        </svg>
      )
    case 'sangeet':
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 28 V44 C14 52 46 52 46 44 V28" pathLength="1" style={{ '--d': '0.05s' }} />
          <ellipse cx="30" cy="28" rx="16" ry="5" pathLength="1" style={{ '--d': '0.18s' }} />
          <path d="M14 32 L22 48 L30 33 L38 48 L46 32" pathLength="1" style={{ '--d': '0.32s' }} />
          <path d="M53 8 V24" pathLength="1" style={{ '--d': '0.45s' }} />
          <circle cx="50" cy="24" r="3" pathLength="1" style={{ '--d': '0.58s' }} />
          <path d="M53 8 L59 11" pathLength="1" style={{ '--d': '0.72s' }} />
          <path d="M8 8 V17" pathLength="1" style={{ '--d': '0.85s' }} />
          <circle cx="6" cy="17" r="2.4" pathLength="1" style={{ '--d': '0.98s' }} />
          <path d="M8 8 L13 10" pathLength="1" style={{ '--d': '1.12s' }} />
        </svg>
      )
    case 'mandap':
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 58 V26 M50 58 V26" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M10 26 H54" pathLength="1" style={{ '--d': '0.22s' }} />
          <path d="M12 26 C12 14 26 10 32 4 C38 10 52 14 52 26" pathLength="1" style={{ '--d': '0.39s' }} />
          <path d="M14 31 Q23 39 32 31 Q41 39 50 31" pathLength="1" style={{ '--d': '0.56s' }} />
          <path d="M24 58 H40 L37 52 H27 Z" pathLength="1" style={{ '--d': '0.74s' }} />
          <path d="M32 51 C26 45 30 40 32 34 C34 40 38 45 32 51Z" pathLength="1" style={{ '--d': '0.91s' }} />
          <circle cx="32" cy="3" r="1.6" pathLength="1" style={{ '--d': '1.08s' }} />
        </svg>
      )
    case 'diya':
    default:
      return (
        <svg className={cls} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 42 Q32 60 50 42 Z" pathLength="1" style={{ '--d': '0.05s' }} />
          <path d="M28 51 L26 58 H38 L36 51" pathLength="1" style={{ '--d': '0.29s' }} />
          <path d="M32 40 C26 32 30 24 32 16 C34 24 38 32 32 40Z" pathLength="1" style={{ '--d': '0.53s' }} />
          <path d="M14 18 L10 14 M50 18 L54 14 M32 8 V3 M20 10 L18 6 M44 10 L46 6" pathLength="1" style={{ '--d': '0.77s' }} />
          <path d="M8 30 L12 30 M10 28 V32 M52 30 H56 M54 28 V32" pathLength="1" style={{ '--d': '1.01s' }} />
        </svg>
      )
  }
}

// Event doodle that appears as if painted on in a few broad brush strokes.
// A mask of thick white strokes (with ragged, displaced edges) sweeps across the
// picture left-right-left; a final fill guarantees nothing is left unpainted.
// Animation starts with the card's `play` class (see "Painted doodle" in index.css).
const PAINT_STROKES = [
  { d: 'M-30 22 Q150 6 330 26', delay: '0.55s' },
  { d: 'M330 62 Q150 48 -30 66', delay: '0.80s' },
  { d: 'M-30 102 Q150 88 330 106', delay: '1.05s' },
  { d: 'M330 142 Q150 128 -30 146', delay: '1.30s' },
  { d: 'M-30 180 Q150 166 330 184', delay: '1.55s' },
]

function PaintedImage({ src, alt }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="paint my-2 block h-auto w-full max-w-[280px]" viewBox="0 0 300 190" role="img" aria-label={alt}>
      <defs>
        <filter id={`rough-${id}`} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="22" />
        </filter>
        <mask id={`paint-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="190">
          <g filter={`url(#rough-${id})`}>
            {PAINT_STROKES.map((s, i) => (
              <path key={i} className="paint-stroke" d={s.d} pathLength="1" strokeWidth="52" style={{ '--d': s.delay }} />
            ))}
          </g>
          <rect className="paint-fill" width="300" height="190" fill="#fff" style={{ '--d': '2.15s' }} />
        </mask>
      </defs>
      <image href={src} width="300" height="190" preserveAspectRatio="xMidYMid meet" mask={`url(#paint-${id})`} />
    </svg>
  )
}

// Per-event flower palette (echoing the PDF borders), used by the pillar vines and the hedge.
const PLANTS = {
  mehendi: { flower: 'rose', c1: '#e58aa5', c2: '#c4567a', leaf: '#6f8f3a', leaf2: '#55752b' }, // pink roses
  rings: { flower: 'blossom', c1: '#4a8ae0', c2: '#a9cdf5', leaf: '#5f8a45', leaf2: '#476e33' }, // blue blossoms
  haldi: { flower: 'marigold', c1: '#f39a1e', c2: '#ffcf40', leaf: '#5d8a32', leaf2: '#456c25' }, // marigolds
  mandap: { flower: 'rose', c1: '#d42a48', c2: '#9e1030', leaf: '#4f7d36', leaf2: '#3b6228' }, // red roses
}

// Hedge of bushes of different sizes across the whole base of the card (x, y, w, h in the
// 360×120 bottom artwork; each bush's base sits on the ground line near y=118).
const HEDGE = [
  [-18, 60, 100, 59], [54, 78, 68, 40], [98, 68, 86, 50], [150, 82, 62, 36],
  [178, 68, 86, 50], [240, 78, 68, 40], [278, 60, 100, 59], [16, 88, 52, 31], [292, 88, 52, 31],
]

// Small seeded random generator, so each event gets its own (but stable) flower layout
function seeded(str) {
  let h = 2166136261
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

function Hedge({ type, seed }) {
  const p = PLANTS[type] || PLANTS.mandap
  const rand = seeded(seed)
  // Flowers go anywhere inside an ellipse that sits well within each bush's dome
  // (centre 50%/66% of the bush, radii 34%/24%), so none poke out past the leaves.
  const flowers = HEDGE.map(([x, y, w, h]) =>
    Array.from({ length: 2 + Math.floor(rand() * 3) }, () => {
      const a = rand() * Math.PI * 2
      const d = Math.sqrt(rand()) // even spread across the ellipse, not bunched at the centre
      return {
        x: x + w * (0.5 + Math.cos(a) * d * 0.34),
        y: y + h * (0.66 + Math.sin(a) * d * 0.24),
        r: 3 + rand() * 2.6,
      }
    }),
  )
  return (
    <g className="f">
      {/* each bush, then its own flowers, so bushes in front cover flowers of bushes behind */}
      {HEDGE.map(([x, y, w, h], i) => (
        <g key={i}>
          <use href="#bushSym" x={x} y={y} width={w} height={h} />
          {flowers[i].map((f, j) => (
            <Flower key={j} type={p.flower} x={f.x} y={f.y} r={f.r} c1={p.c1} c2={p.c2} />
          ))}
        </g>
      ))}
    </g>
  )
}

const VINE_LEAVES = [[23, 7, 55], [27, 21, -25], [19, 29, 35], [7, 39, -55], [3, 53, 25], [11, 61, -35]]
const VINE_FLOWERS = [[25, 14, 3.8], [5, 46, 3.8], [13, 26, 2.2], [17, 57, 2.2]]

// Flower vine running up a pillar (fills its box with the repeating vine-<type> pattern)
function Vine({ type, side }) {
  const id = PLANTS[type] ? type : 'mandap'
  return (
    // The <span> stretches top-to-bottom; an absolutely positioned <svg> on its own would not
    // (it keeps a default 150px height), which cut the vine short.
    <span className={`vine ${side}`} aria-hidden="true">
      <svg className="block h-full w-full">
        <rect width="100%" height="100%" fill={`url(#vine-${id})`} />
      </svg>
    </span>
  )
}

function Flower({ type, x, y, r, c1, c2 }) {
  if (type === 'marigold')
    return (
      <g transform={`translate(${x} ${y})`}>
        <circle r={r} fill={c1} stroke="#c96a0a" strokeWidth="0.8" strokeDasharray="2 1.4" />
        <circle r={r * 0.72} fill={c2} stroke="#e08a14" strokeWidth="0.7" strokeDasharray="1.6 1.2" />
        <circle r={r * 0.42} fill={c1} />
        <circle r={r * 0.16} fill="#a5520a" />
      </g>
    )
  if (type === 'blossom')
    return (
      <g transform={`translate(${x} ${y})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={r * 0.52} rx={r * 0.55} ry={r * 0.34} transform={`rotate(${a})`} fill={c1} stroke={c2} strokeWidth="0.6" />
        ))}
        <circle r={r * 0.28} fill="#f6d36b" />
      </g>
    )
  // rose
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={c1} />
      <circle r={r * 0.64} fill={c2} />
      <path d={`M${-r * 0.32} 0 a${r * 0.32} ${r * 0.32} 0 1 1 ${r * 0.32} ${r * 0.32}`} fill="none" stroke={c1} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  )
}

// Vine patterns, rendered once per section and referenced by each pillar's vine.
function PlantDefs() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden" width="0" height="0">
      <defs>
        {/* Vine tile (30×64 px) that repeats down each pillar, winding left-right around it */}
        {Object.entries(PLANTS).map(([type, p]) => (
          <pattern key={type} id={`vine-${type}`} patternUnits="userSpaceOnUse" width="30" height="64">
            <path d="M15 0 C29 10 29 22 15 32 C1 42 1 54 15 64" fill="none" stroke={p.leaf2} strokeWidth="1.5" strokeLinecap="round" />
            {VINE_LEAVES.map(([x, y, a], i) => (
              <ellipse key={i} cx={x} cy={y} rx="4.6" ry="2.1" transform={`rotate(${a} ${x} ${y})`} fill={i % 2 ? p.leaf : p.leaf2} />
            ))}
            {VINE_FLOWERS.map(([x, y, r], i) => (
              <Flower key={i} type={p.flower} x={x} y={y} r={r} c1={p.c1} c2={p.c2} />
            ))}
          </pattern>
        ))}
      </defs>
    </svg>
  )
}


function Peacock({ transform, tailDur, headDur }) {
  return (
    <g className="f pkart" transform={transform}>
      {/* halo in the background colour so the peacock sits cleanly over the arch lines */}
      <use href="#pkPath" fill="#fbf3e2" stroke="#fbf3e2" strokeWidth="16" strokeLinejoin="round" />
      <use href="#pkPath" clipPath="url(#pkMidClip)" />
      <g transform="translate(0 570)">
        <g>
          <animateTransform
            attributeName="transform"
            type="skewX"
            values="-2.4;2.4;-2.4"
            dur={tailDur}
            repeatCount="indefinite"
            calcMode="spline"
            keySplines=".45 0 .55 1;.45 0 .55 1"
          />
          <g transform="translate(0 -570)">
            <use href="#pkPath" clipPath="url(#pkTailClip)" />
          </g>
        </g>
      </g>
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 395 255;0 395 255;-7 395 255;3 395 255;0 395 255"
          keyTimes="0;.55;.7;.82;1"
          dur={headDur}
          repeatCount="indefinite"
        />
        <use href="#pkPath" clipPath="url(#pkHeadClip)" />
      </g>
    </g>
  )
}

function EventCard({ event, flip }) {
  const cardRef = useRef(null)
  const [play, setPlay] = useState(() => typeof IntersectionObserver === 'undefined')

  // Start the line-drawing animation when the card scrolls into view
  useEffect(() => {
    if (play) return
    const el = cardRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPlay(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [play])

  // Track whether the card is on screen right now, so the backdrop mandala only turns while visible
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = cardRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={cardRef}
      style={{ '--ev': event.accent || '#ecd59a', '--title': event.titleColor || '#701c32' }}
      className={`ev relative grid w-full min-w-0 max-w-[380px] grid-cols-[minmax(0,1fr)] ${flip ? 'flip' : ''} ${play ? 'play' : ''} ${inView ? 'inview' : ''}`}
    >
      {/* Top dome & peacock arch */}
      <svg
        className="art draw pointer-events-none relative z-[2] block h-auto w-full overflow-visible"
        viewBox="0 -16 360 227"
        aria-hidden="true"
      >
        <path d="M180 -12 C176 4 174 18 176 30 H184 C186 18 184 4 180 -12 Z" pathLength="1" style={{ '--d': '0.05s' }} />
        <ellipse cx="180" cy="35" rx="8" ry="4" pathLength="1" style={{ '--d': '0.07s' }} />
        <path d="M169 41 H191" pathLength="1" style={{ '--d': '0.09s' }} />
        <path d="M84 120 C84 54 130 41 180 41 C230 41 276 54 276 120" pathLength="1" style={{ '--d': '0.10s' }} />

        {DOME_RIBS.map((rib, idx) => (
          <path key={idx} d={`M180 44 Q${rib.qx} 76 ${rib.endX} 113`} pathLength="1" style={{ '--d': rib.delay }} />
        ))}

        {SCALLOPS.map((sc, idx) => (
          <path key={idx} d={`M${sc.x} 122 Q${sc.x + 6} 109 ${sc.x + 12} 122`} pathLength="1" style={{ '--d': sc.delay }} />
        ))}

        {CORNICE_DOTS.map((dot, idx) => (
          <ellipse key={idx} cx={dot.cx} cy="128" rx="4.6" ry="2.4" pathLength="1" style={{ '--d': dot.delay }} />
        ))}

        {DIYAS.map((diya, idx) => (
          <g key={idx}>
            <path className="f diya" d={`M${diya.x} 150 Q${diya.x + 6} 159 ${diya.x + 12} 150 Z`} />
            <path
              d={`M${diya.x} 150 Q${diya.x + 6} 159 ${diya.x + 12} 150 Z M${diya.x + 6} 149 C${diya.x + 4} 146 ${diya.x + 6} 144 ${diya.x + 6} 142`}
              pathLength="1"
              style={{ '--d': diya.delay }}
            />
          </g>
        ))}

        <path d="M80 122 H280 V134 H80 Z" pathLength="1" style={{ '--d': '1.05s' }} />
        <path d="M82 134 H278 V142 H82 Z" pathLength="1" style={{ '--d': '1.07s' }} />
        <path d="M86 138 H274" pathLength="1" style={{ '--d': '1.09s' }} />
        <path d="M70 142 H290 L332 160 H28 Z" pathLength="1" style={{ '--d': '1.10s' }} />
        <path d="M28 160 H332 V168 H28 Z" pathLength="1" style={{ '--d': '1.12s' }} />
        <path d="M36 168 V176 H60 V168 M300 168 V176 H324 V168" pathLength="1" style={{ '--d': '1.14s' }} />
        <path d="M40 176 V211 M56 176 V211 M304 176 V211 M320 176 V211" pathLength="1" style={{ '--d': '1.16s' }} />
        <path d="M56 208 C56 188 68 176 98 168" pathLength="1" style={{ '--d': '1.18s' }} />
        <path d="M304 208 C304 188 292 176 262 168" pathLength="1" style={{ '--d': '1.20s' }} />
        <path d="M62 196 C64 184 74 177 90 172" pathLength="1" style={{ '--d': '1.21s' }} />
        <path d="M298 196 C296 184 286 177 270 172" pathLength="1" style={{ '--d': '1.23s' }} />

        <Peacock transform="translate(62 150) scale(-0.21 0.21) translate(-431 -556)" tailDur="4.8s" headDur="3.4s" />
        <Peacock transform="translate(238 57) scale(0.13 0.13) translate(-431 -556)" tailDur="6.2s" headDur="4.1s" />
      </svg>

      {/* Details between the twin pillars */}
      {/* Layering: top art (peacocks) and bottom art (plants, bushes) z-2 sit in front of the body + pillar vines z-1 */}
      <div className="body relative z-[1] grid justify-items-center gap-[3px] text-center">
        <span className="pillar l" aria-hidden="true" />
        <span className="pillar r" aria-hidden="true" />
        <Vine type={event.icon} side="l" />
        <Vine type={event.icon} side="r" />

        <EventIcon type={event.icon} />

        <div className="font-cinzel text-[0.68rem] tracking-[0.2em] text-ev-gold">{formatDate(event.date)}</div>

        <h3
          className="mt-[2px] whitespace-pre-line font-script font-normal text-maroon"
          style={event.titleColor ? { color: event.titleColor } : undefined}
        >
          {event.name}
        </h3>

        {event.image && <PaintedImage src={event.image} alt={`${event.name} illustration`} />}

        {/* Details, with the hero's spinning mandala sized to sit behind just this text block */}
        <div className="relative isolate grid w-full justify-items-center gap-[3px] py-2">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square h-[125%] max-h-[260px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] [&_svg]:[stroke:var(--ev-ink)]"
            aria-hidden="true"
          >
            <Mandala className="ev-spin h-full w-full" />
          </div>

        <span className="mt-1 mb-[6px] h-px w-[46px] bg-[var(--ev)]" aria-hidden="true" />

        {/* --ev-ink = the icon's colour (see index.css) */}
        <div className="whitespace-pre-line font-cinzel text-[0.95rem] tracking-[0.06em] text-[var(--ev-ink)]">{event.time}</div>

        <div className="place whitespace-pre-line text-[1rem] leading-[1.3] text-[var(--ev-ink)]">{event.venue}</div>

        {event.tagline && (
          <div className="mt-[2px] whitespace-pre-line text-[1rem] font-bold italic text-[var(--ev-ink)]">
            {event.tagline}
          </div>
        )}
        </div>

        {event.venue && (
          <a
            className="ev-btn mt-[10px] inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-[var(--title)] bg-transparent px-[14px] py-[9px] font-cinzel text-[0.68rem] tracking-[0.14em] text-[var(--title)] uppercase no-underline transition-colors hover:bg-[var(--title)] hover:text-ivory"
            target="_blank"
            rel="noopener noreferrer"
            href={event.mapHref || mapsLink(event.venue)}
          >
            View on Map
          </a>
        )}
      </div>

      {/* Bottom pedestal, palms & bushes */}
      <svg
        className="art draw pointer-events-none relative z-[2] block h-auto w-full overflow-visible"
        viewBox="0 0 360 120"
        aria-hidden="true"
      >
        <path d="M40 0 V96 M56 0 V96 M304 0 V96 M320 0 V96" pathLength="1" style={{ '--d': '0.05s' }} />
        <path d="M34 96 H62 V106 H34 Z M298 96 H326 V106 H298 Z" pathLength="1" style={{ '--d': '0.35s' }} />
        <path d="M6 114 H354" pathLength="1" style={{ '--d': '0.65s' }} />
        <path d="M40 118 H320" pathLength="1" style={{ '--d': '0.95s' }} />

      </svg>

      {/* Flowering hedge across the base. Its own SVG (not ".draw"), so the flowers keep their
          fills instead of being turned into gold outlines by the line-drawing styles. */}
      <svg
        className="art pointer-events-none absolute bottom-0 left-0 z-[2] block h-auto w-full overflow-visible"
        viewBox="0 0 360 120"
        aria-hidden="true"
      >
        <Hedge type={event.icon} seed={event.name} />
      </svg>
    </article>
  )
}

export default function EventsSection() {
  const events = c.events || []
  if (!events.length) return null
  const { heading = 'The Celebrations', lead = '' } = c.eventsIntro || {}

  return (
    <section className="events-sec paper text-maroon relative overflow-hidden">
      <EventsDefs />
      <PlantDefs />
      <Toran />
      <div className="mx-auto grid w-full max-w-[560px] min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[14px] px-[6px] pt-20 pb-16 text-center">
        <svg className="h-[28px] w-[180px] max-w-full text-ev-gold" aria-hidden="true">
          <use href="#div" />
        </svg>

        <h2 className="font-cinzel text-[1.35rem] tracking-[0.12em] text-ev-gold uppercase">{heading}</h2>

        {lead && <p className="max-w-[36ch] text-[1.1rem] italic">{lead}</p>}

        <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-[46px] pt-[10px]">
          {events.map((event, i) => (
            <EventCard key={event.name + i} event={event} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
