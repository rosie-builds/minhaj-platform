import { useId } from 'react'
import type { Course } from '../lib/types'

/**
 * Course cover art.
 *
 * One art direction for every course: a deep, tinted field built from the
 * course accent, a subject motif drawn as hairline geometry, and the course
 * glyph set large and cropped. Rendered as inline SVG so it stays crisp at any
 * density, needs no image request, and cannot break on a GitHub Pages sub-path.
 */
export function CourseCover({ course, className }: { course: Course; className?: string }) {
  const raw = useId()
  const uid = raw.replace(/:/g, '')
  const tint = `tint-${uid}`
  const glow = `glow-${uid}`
  const fade = `fade-${uid}`
  const dots = `dots-${uid}`
  const sheen = `sheen-${uid}`

  return (
    <svg
      viewBox="0 0 480 270"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={tint} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={course.accent} stopOpacity="0.92" />
          <stop offset="62%" stopColor={course.accent} stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0b0d12" stopOpacity="0.98" />
        </linearGradient>
        <radialGradient id={glow} cx="0.78" cy="0.12" r="0.9">
          <stop offset="0%" stopColor={course.accent} stopOpacity="0.55" />
          <stop offset="70%" stopColor={course.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="45%" stopColor="#0b0d12" stopOpacity="0" />
          <stop offset="100%" stopColor="#0b0d12" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern id={dots} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#ffffff" opacity="0.10" />
        </pattern>
      </defs>

      <rect width="480" height="270" fill="#0d0f15" />
      <rect width="480" height="270" fill={`url(#${tint})`} />
      <rect width="480" height="270" fill={`url(#${glow})`} />
      <rect width="480" height="270" fill={`url(#${sheen})`} />

      <g
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.30"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motif(course.categoryId)}
      </g>

      <rect width="480" height="270" fill={`url(#${dots})`} />
      <rect width="480" height="270" fill={`url(#${fade})`} />

      <text
        direction="ltr"
        x="26"
        y="250"
        fontFamily="El Messiri, IBM Plex Sans Arabic, sans-serif"
        fontSize="122"
        fontWeight="700"
        fill="#ffffff"
        fillOpacity="0.16"
        letterSpacing="-3"
      >
        {course.glyph}
      </text>
    </svg>
  )
}

/** Hairline subject geometry, one motif per subject. */
function motif(categoryId: string) {
  switch (categoryId) {
    case 'cat-programming':
      return (
        <>
          <path d="M150 84 L118 135 L150 186" />
          <path d="M330 84 L362 135 L330 186" />
          <path d="M196 112 h56 M196 135 h104 M196 158 h38" />
        </>
      )
    case 'cat-design':
      return (
        <>
          <path d="M58 214 C 150 44, 268 244, 424 74" />
          <circle cx="150" cy="158" r="42" />
          <circle cx="336" cy="112" r="66" />
          <path d="M336 46 v132 M270 112 h132" strokeOpacity="0.12" />
        </>
      )
    case 'cat-business':
      return (
        <>
          <path d="M84 200 h312" />
          <path d="M120 200 V132 M180 200 V96 M240 200 V150 M300 200 V78 M360 200 V116" />
          <path d="M84 62 h312 M84 84 h312" strokeOpacity="0.10" />
        </>
      )
    case 'cat-languages':
      return (
        <>
          <path d="M92 74 h150 a18 18 0 0 1 18 18 v56 a18 18 0 0 1 -18 18 h-104 l-32 26 v-26 a18 18 0 0 1 -14 -18 v-56 a18 18 0 0 1 18 -18 z" />
          <path d="M246 118 h142 a18 18 0 0 1 18 18 v50 a18 18 0 0 1 -18 18 h-12 v24 l-30 -24 h-100 a18 18 0 0 1 -18 -18 v-50 a18 18 0 0 1 18 -18 z" strokeOpacity="0.16" />
          <path d="M118 110 h92 M118 136 h60" strokeOpacity="0.14" />
        </>
      )
    case 'cat-data':
      return (
        <>
          <path d="M80 206 h320" />
          <path d="M120 206 V164 M172 206 V136 M224 206 V170 M276 206 V112 M328 206 V84" />
          <path d="M120 150 L172 122 L224 140 L276 92 L328 66" strokeOpacity="0.34" />
          <circle cx="276" cy="92" r="4" fill="#ffffff" fillOpacity="0.35" stroke="none" />
          <circle cx="328" cy="66" r="4" fill="#ffffff" fillOpacity="0.35" stroke="none" />
        </>
      )
    case 'cat-marketing':
      return (
        <>
          <path d="M104 150 L206 108 v84 z" />
          <path d="M104 130 v40" />
          <path d="M242 106 a56 56 0 0 1 0 88" strokeOpacity="0.3" />
          <path d="M278 86 a92 92 0 0 1 0 128" strokeOpacity="0.18" />
          <path d="M314 66 a128 128 0 0 1 0 168" strokeOpacity="0.1" />
        </>
      )
    case 'cat-security':
      return (
        <>
          <path d="M240 58 l96 34 v62 c0 44 -40 70 -96 88 c-56 -18 -96 -44 -96 -88 v-62 z" />
          <path d="M240 118 l30 30 -30 30 -30 -30 z" strokeOpacity="0.18" />
          <path d="M204 148 h72" strokeOpacity="0.12" />
        </>
      )
    default:
      return (
        <>
          <path d="M96 214 C 176 214, 176 62, 256 62 C 336 62, 336 214, 416 214" />
          <path d="M60 138 h360" strokeOpacity="0.14" />
          <path d="M256 62 v152" strokeOpacity="0.14" />
        </>
      )
  }
}
