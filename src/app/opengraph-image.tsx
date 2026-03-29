import { ImageResponse } from 'next/og'

export const runtime     = 'edge'
export const alt         = 'MalaKai Mathins — Developer Portfolio'
export const size        = { width: 1200, height: 630 }
export const contentType = 'image/png'

// ─── Font loader ──────────────────────────────────────────────────────────────
// Fetches the WOFF2 URL from Google Fonts CSS API, then loads the binary.
// Returns null on any network failure so the image still renders with a
// system-font fallback.

async function loadGoogleFont(
  family: string,
  weight: number,
): Promise<ArrayBuffer | null> {
  try {
    const cssUrl =
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}` +
      `:wght@${weight}&display=block`

    const css = await fetch(cssUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible)' },
    }).then(r => r.text())

    // Extract the first woff2 src URL
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('woff2'\)/)
    if (!match?.[1]) return null

    return fetch(match[1]).then(r => r.arrayBuffer())
  } catch {
    return null
  }
}

// ─── Image ────────────────────────────────────────────────────────────────────

export default async function Image() {
  const [syneData, dmSansData] = await Promise.all([
    loadGoogleFont('Syne',    800),
    loadGoogleFont('DM Sans', 400),
  ])

  type FontConfig = NonNullable<
    ConstructorParameters<typeof ImageResponse>[1]
  >['fonts']

  const fonts: FontConfig = []
  if (syneData)   fonts.push({ name: 'Syne',    data: syneData,   weight: 800, style: 'normal' })
  if (dmSansData) fonts.push({ name: 'DM Sans', data: dmSansData, weight: 400, style: 'normal' })

  const headingFont = syneData   ? 'Syne'    : 'sans-serif'
  const bodyFont    = dmSansData ? 'DM Sans' : 'sans-serif'

  const CYAN   = '#6ee7f7'
  const CYAN20 = 'rgba(110,231,247,0.20)'
  const CYAN06 = 'rgba(110,231,247,0.06)'

  return new ImageResponse(
    (
      <div
        style={{
          width:           1200,
          height:          630,
          display:         'flex',
          backgroundColor: '#0a0a0a',
          position:        'relative',
          overflow:        'hidden',
        }}
      >
        {/* ── Top-right radial glow ── */}
        <div
          style={{
            position:        'absolute',
            top:             -150,
            right:           -150,
            width:           550,
            height:          550,
            borderRadius:    '50%',
            backgroundImage: `radial-gradient(circle, ${CYAN06} 0%, transparent 65%)`,
            display:         'flex',
          }}
        />

        {/* ── Faint outer rectangle (decorative) ── */}
        <div
          style={{
            position: 'absolute',
            bottom:   -60,
            right:    -60,
            width:    320,
            height:   320,
            border:   `1px solid rgba(110,231,247,0.06)`,
            display:  'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom:   -30,
            right:    -30,
            width:    220,
            height:   220,
            border:   `1px solid rgba(110,231,247,0.04)`,
            display:  'flex',
          }}
        />

        {/* ── Main content column ── */}
        <div
          style={{
            display:       'flex',
            flexDirection: 'column',
            justifyContent:'center',
            padding:       '80px 100px',
            flex:          1,
          }}
        >
          {/* Cyan accent line */}
          <div
            style={{
              width:           48,
              height:          2,
              backgroundColor: CYAN,
              marginBottom:    40,
            }}
          />

          {/* Section label */}
          <div
            style={{
              fontFamily:    bodyFont,
              fontSize:      13,
              letterSpacing: '0.35em',
              color:         'rgba(255,255,255,0.28)',
              textTransform: 'uppercase',
              marginBottom:  30,
              display:       'flex',
            }}
          >
            Developer Portfolio
          </div>

          {/* Name — two-tone split */}
          <div
            style={{
              display:       'flex',
              flexDirection: 'column',
              marginBottom:  32,
              lineHeight:    0.88,
            }}
          >
            <span
              style={{
                fontFamily:    headingFont,
                fontSize:      108,
                fontWeight:    800,
                color:         '#ffffff',
                letterSpacing: '-0.03em',
                lineHeight:    1,
              }}
            >
              MalaKai
            </span>
            <span
              style={{
                fontFamily:    headingFont,
                fontSize:      108,
                fontWeight:    800,
                color:         'rgba(255,255,255,0.22)',
                letterSpacing: '-0.03em',
                lineHeight:    1,
              }}
            >
              Mathins
            </span>
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontFamily:    bodyFont,
              fontSize:      21,
              color:         'rgba(255,255,255,0.45)',
              letterSpacing: '0.04em',
              marginBottom:  44,
              display:       'flex',
            }}
          >
            Full Stack Developer · Game Developer · South Africa
          </div>

          {/* Tech pills */}
          <div style={{ display: 'flex', flexDirection: 'row', gap: 10 }}>
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Unreal Engine'].map(tech => (
              <div
                key={tech}
                style={{
                  fontFamily:    bodyFont,
                  fontSize:      12,
                  padding:       '6px 16px',
                  border:        `1px solid ${CYAN20}`,
                  color:         'rgba(110,231,247,0.65)',
                  borderRadius:  2,
                  display:       'flex',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* ── Large "M" watermark (right side) ── */}
        <div
          style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            width:          260,
            overflow:       'hidden',
          }}
        >
          <span
            style={{
              fontFamily:    headingFont,
              fontSize:      340,
              fontWeight:    800,
              color:         'rgba(255,255,255,0.025)',
              letterSpacing: '-0.06em',
              lineHeight:    1,
              userSelect:    'none',
            }}
          >
            M
          </span>
        </div>

        {/* ── Bottom gradient border ── */}
        <div
          style={{
            position:        'absolute',
            bottom:          0,
            left:            0,
            right:           0,
            height:          2,
            backgroundImage: `linear-gradient(90deg, ${CYAN} 0%, rgba(110,231,247,0) 60%)`,
            display:         'flex',
          }}
        />

        {/* ── Domain ── */}
        <div
          style={{
            position:      'absolute',
            bottom:        44,
            right:         64,
            fontFamily:    'monospace',
            fontSize:      12,
            color:         'rgba(255,255,255,0.16)',
            letterSpacing: '0.14em',
            display:       'flex',
          }}
        >
          malakaimathins.dev
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  )
}
