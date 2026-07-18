import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Daily() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.daily-title',
        { opacity: 0, x: -70, clipPath: 'inset(0 40% 0 0)' },
        {
          opacity: 1,
          x: 0,
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.daily-text-img',
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.daily-card',
        {
          opacity: 0,
          x: 90,
          rotateY: -20,
          transformPerspective: 1000,
          scale: 0.92,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.daily-card-inner',
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.daily-card',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.to('.daily-card', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="daily-section">
      <div className="container-fluid">
        <div className="row gy-4">
          <div className="col-md-6">
            <h2 className="daily-title">
              Daily Lyric <br /> Feed Example
            </h2>
            <img
              src="/assets/images/text-2.png"
              className="daily-text-img"
              width="70%"
              alt=""
            />
          </div>

          <div className="col-md-6">
            <div
              className="card border-0 daily-card"
              style={{
                backgroundImage: "url('/assets/images/daily-1.png')",
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="card-content d-flex align-items-center justify-content-end">
                <img
                  src="/assets/images/daily-2.png"
                  className="daily-card-inner"
                  width="40%"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Daily
