import React, { useEffect, useRef, useState } from 'react'

/**
 * ScrollAssemble (robust)
 * - wires from top, monitor/tower visible on normal page-end scroll
 * - powerOn triggers via progress OR reaching bottom of page OR manual click
 * - fallback timer forces powerOn if user lingers at assemble area
 * - screen message fades+scales in when powered
 */
export default function ScrollAssemble({ dark = true }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const [forcePower, setForcePower] = useState(false)
  const [scrolledToFinal, setScrolledToFinal] = useState(false)
  const [reachedBottom, setReachedBottom] = useState(false)
  const fallbackTimer = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function onScroll() {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      const total = rect.height + vh
      const scrolled = Math.min(Math.max(vh - rect.top, 0), total)
      const p = Math.min(Math.max(scrolled / total, 0), 1)
      setProgress(p)

      // detect bottom of whole page
      const scrolledToPageBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60)
      setReachedBottom(scrolledToPageBottom)

      // if user is in the assemble section and lingers, start fallback timer
      const inSection = rect.top < vh && rect.bottom > 0
      if (inSection && !fallbackTimer.current && !forcePower) {
        // start a 2s fallback to force power (helps when threshold misses)
        fallbackTimer.current = setTimeout(() => {
          setForcePower(true)
          clearTimeout(fallbackTimer.current)
          fallbackTimer.current = null
        }, 2000)
      } else if (!inSection && fallbackTimer.current) {
        clearTimeout(fallbackTimer.current)
        fallbackTimer.current = null
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (fallbackTimer.current) {
        clearTimeout(fallbackTimer.current)
        fallbackTimer.current = null
      }
    }
  }, [forcePower])

  // stroke lengths for dash animation
  const wire1Len = 520
  const wire2Len = 480
  const wire3Len = 420

  // thresholds tuned for normal scrolling
  const showMonitor = progress > 0.5 || reachedBottom
  const showTower = progress > 0.66 || reachedBottom
  // powerOn triggers by progress OR reached bottom OR manual/timeout force
  const powerOn = progress > 0.78 || reachedBottom || forcePower

  // when powered, auto-center this section once so user sees final screen
  useEffect(() => {
    if (powerOn && ref.current && !scrolledToFinal) {
      try {
        ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      } catch (e) {}
      setScrolledToFinal(true)
    }
  }, [powerOn, scrolledToFinal])

  // small protection: if user reached bottom of page but power still not true, force it after short delay
  useEffect(() => {
    if (reachedBottom && !powerOn && !forcePower) {
      const t = setTimeout(() => setForcePower(true), 900)
      return () => clearTimeout(t)
    }
  }, [reachedBottom, powerOn, forcePower])

  const strokeColor = dark ? '#ffffff' : '#0b0b0b'
  const screenMessage = 'Thanks — waiting for your approval'

  // screen animation styles
  const screenTextStyle = {
    transformOrigin: '210px 70px',
    transition: 'opacity 360ms ease, transform 360ms cubic-bezier(.2,.9,.2,1)',
    opacity: powerOn ? 1 : 0,
    transform: powerOn ? 'scale(1)' : 'scale(0.96)'
  }

  return (
    <section ref={ref} className="scroll-assemble-section my-8 md:my-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-lg p-4 md:p-8 flex flex-col items-center">
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 1100 520" width="100%" height="auto" className="max-w-[1100px] assemble-svg" aria-hidden="true">
              {/* WIRES: draw from top down */}
              <path
                d="M550 8 C550 80, 460 120, 420 170 C380 220, 360 280, 400 340"
                fill="none"
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: wire1Len,
                  strokeDashoffset: Math.round(wire1Len * (1 - Math.min(progress * 1.05, 1))),
                  transition: 'stroke-dashoffset 100ms linear'
                }}
              />

              <path
                d="M380 8 C380 90, 500 140, 620 200 C740 260, 840 320, 920 360"
                fill="none"
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: wire2Len,
                  strokeDashoffset: Math.round(wire2Len * (1 - Math.min(Math.max((progress - 0.02) * 1.05, 0), 1))),
                  transition: 'stroke-dashoffset 100ms linear'
                }}
              />

              <path
                d="M760 8 C760 100, 700 150, 640 200 C580 250, 520 290, 480 340"
                fill="none"
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: wire3Len,
                  strokeDashoffset: Math.round(wire3Len * (1 - Math.min(Math.max((progress - 0.35) * 1.12, 0), 1))),
                  transition: 'stroke-dashoffset 100ms linear'
                }}
              />

              {/* MONITOR */}
              <g
                className="part-monitor"
                style={{
                  opacity: showMonitor ? 1 : 0,
                  transform: showMonitor ? 'translateY(0px)' : 'translateY(18px)',
                  transition: 'all 360ms cubic-bezier(.2,.9,.2,1)'
                }}
              >
                <rect x="300" y="300" width="500" height="220" rx="12" fill={dark ? '#071021' : '#ffffff'} stroke={strokeColor} strokeWidth="2" />

                {/* SCREEN (clickable to force) */}
                <rect
                  x="340"
                  y="350"
                  width="420"
                  height="140"
                  rx="10"
                  onClick={() => setForcePower(true)}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 300ms ease',
                    filter: powerOn ? 'drop-shadow(0 16px 34px rgba(11,87,255,0.14))' : 'none'
                  }}
                  fill={powerOn ? '#0b57ff' : (dark ? '#061122' : '#f8fafc')}
                />

                <rect x="470" y="470" width="160" height="12" rx="4" fill={dark ? '#0b1220' : '#e6e9ef'} />
              </g>

              {/* TOWER */}
              <g
                className="part-tower"
                style={{
                  opacity: showTower ? 1 : 0,
                  transform: showTower ? 'translateY(0px)' : 'translateY(18px)',
                  transition: 'all 360ms cubic-bezier(.2,.9,.2,1)'
                }}
              >
                <rect x="860" y="300" width="88" height="200" rx="12" fill={dark ? '#071025' : '#ffffff'} stroke={strokeColor} strokeWidth="2" />
                <circle cx="904" cy="340" r="6" fill={powerOn ? '#34D399' : '#374151'} />
                <rect x="874" y="380" width="60" height="8" rx="4" fill={dark ? '#071025' : '#f1f5f9'} />
              </g>

              {/* POWER DOT/GLOW */}
              <circle
                cx="640"
                cy="420"
                r={powerOn ? 12 : 6}
                fill={powerOn ? '#34D399' : (dark ? '#94a3b8' : '#475569')}
                style={{ transition: 'all 260ms ease' }}
              />
              <ellipse
                cx="640"
                cy="420"
                rx={powerOn ? 320 : 0}
                ry={powerOn ? 120 : 0}
                fill={powerOn ? (dark ? 'rgba(11,87,255,0.08)' : 'rgba(11,87,255,0.05)') : 'transparent'}
                style={{ transition: 'all 360ms ease' }}
              />

              {/* SCREEN MESSAGE: fades + scales into view */}
              <g transform="translate(340,350)" aria-hidden={!powerOn}>
                <rect x="0" y="0" width="420" height="140" rx="10" fill={powerOn ? 'rgba(11,87,255,0.115)' : 'transparent'} style={{ transition: 'fill 300ms ease' }} />
                <text
                  x="210"
                  y="78"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  style={{
                    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                    fontSize: 18,
                    fontWeight: 700,
                    fill: '#ffffff',
                    ...screenTextStyle
                  }}
                >
                  {screenMessage}
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-3 text-xs opacity-60">Tip: if message doesn't appear, scroll all the way down or click the monitor.</div>
        </div>
      </div>
    </section>
  )
}
