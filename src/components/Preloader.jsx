import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useSmoothScroll } from '../context/SmoothScroll'

const CRITICAL_ASSETS = [
  '/assets/images/logo.svg',
  '/assets/images/jindo-1.png',
  '/assets/images/nft-1.png',
  '/assets/images/shine.png',
  '/favicon.svg',
]

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(true)
    img.onerror = () => resolve(false)
    img.src = src
  })
}

function Preloader({ onComplete }) {
  const lenis = useSmoothScroll()
  const rootRef = useRef(null)
  const barRef = useRef(null)
  const percentRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const finishedRef = useRef(false)

  useEffect(() => {
    if (lenis) lenis.stop()
    document.documentElement.classList.add('is-loading')

    return () => {
      document.documentElement.classList.remove('is-loading')
    }
  }, [lenis])

  useEffect(() => {
    let cancelled = false
    let loaded = 0

    const updateProgress = (value) => {
      if (cancelled) return
      const next = Math.min(100, Math.round(value))
      setProgress(next)
      if (barRef.current) {
        gsap.to(barRef.current, {
          scaleX: next / 100,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
        })
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${next}%`
      }
    }

    const exitPreloader = () => {
      if (cancelled || finishedRef.current || !rootRef.current) return
      finishedRef.current = true

      updateProgress(100)

      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          document.documentElement.classList.remove('is-loading')
          if (lenis) lenis.start()
          onComplete?.()
        },
      })

      tl.to('.preloader-brand, .preloader-bar-wrap, .preloader-percent, .preloader-label', {
        opacity: 0,
        y: -24,
        duration: 0.45,
        stagger: 0.05,
      }).to(
        rootRef.current,
        {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.85,
          ease: 'expo.inOut',
        },
        '-=0.15',
      )
    }

    const load = async () => {
      const start = performance.now()
      updateProgress(0)

      // Wait for React paint so section images exist in the DOM
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      await new Promise((resolve) => setTimeout(resolve, 50))

      const fontPromise = document.fonts?.ready ?? Promise.resolve()

      const domImages = Array.from(document.images)
        .map((img) => img.currentSrc || img.src)
        .filter(Boolean)
      const assets = [...new Set([...CRITICAL_ASSETS, ...domImages])]

      await fontPromise
      if (!cancelled) updateProgress(12)

      await Promise.all(
        assets.map(async (src) => {
          await preloadImage(src)
          loaded += 1
          const ratio = loaded / Math.max(assets.length, 1)
          updateProgress(12 + ratio * 83)
        }),
      )

      if (document.readyState !== 'complete') {
        await new Promise((resolve) => {
          window.addEventListener('load', resolve, { once: true })
        })
      }

      if (!cancelled) updateProgress(100)

      const elapsed = performance.now() - start
      const minTime = 900
      const wait = Math.max(0, minTime - elapsed)
      await new Promise((resolve) => setTimeout(resolve, wait))

      exitPreloader()
    }

    load()

    return () => {
      cancelled = true
    }
  }, [lenis, onComplete])

  return (
    <div ref={rootRef} className="preloader" aria-busy="true" aria-live="polite">
      <div className="preloader-inner">
        <img
          src="/assets/images/logo.svg"
          alt="JINDOGE"
          className="preloader-brand"
        />
        <p className="preloader-label">Loading the idol...</p>
        <div className="preloader-bar-wrap">
          <div ref={barRef} className="preloader-bar" />
        </div>
        <span ref={percentRef} className="preloader-percent">
          {progress}%
        </span>
      </div>
    </div>
  )
}

export default Preloader
