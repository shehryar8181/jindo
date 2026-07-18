import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const tokenStats = [
  { label: 'Name', value: 'JINDOGE' },
  { label: 'Symbol', value: '$JINDOGE' },
  { label: 'Supply', value: '1B' },
]

const utilities = [
  { icon: '/assets/images/icon-5.svg', label: 'Fan rewards' },
  { icon: '/assets/images/icon-7.svg', label: 'NFT / membership tiers' },
  { icon: '/assets/images/icon-8.svg', label: 'Artist growth participation' },
  { icon: '/assets/images/icon-9.svg', label: 'Special events & drops' },
]

function Token() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.fromTo(
        '.token-heading',
        { opacity: 0, y: 60, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
      )
        .fromTo(
          '.token-sub',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45',
        )
        .fromTo(
          '.token-stat',
          {
            opacity: 0,
            y: 50,
            rotateX: -25,
            transformPerspective: 800,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.75,
            stagger: 0.01,
            ease: 'back.out(1.5)',
          },
          '-=0.3',
        )
        .fromTo(
          '.token-actions button',
          { opacity: 0, scale: 0.8, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.01,
            ease: 'back.out(1.8)',
          },
          '-=0.2',
        )
        .fromTo(
          '.utility',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.15',
        )
        .fromTo(
          '.utility-card',
          { opacity: 0, y: 60, scale: 0.85 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.05,
            ease: 'power3.out',
          },
          '-=0.35',
        )

      gsap.utils.toArray('.utility-card').forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -14 : 14,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="token" ref={sectionRef} className="bg-black token-section">
      <div className="container-fluid">
        <div className="token-content">
          <h2 className="text-center token-heading">
            <span>$JINDOGE</span> Token
          </h2>
          <p className="text-white text-center token-sub">
            The Token of Music, Culture & Community
          </p>

          <div className="row gy-5 align-items-center card-container">
            {tokenStats.map((stat) => (
              <div className="col-md-4" key={stat.label}>
                <div className="theme_border token-stat text-center d-flex flex-column align-items-center justify-content-center">
                  <span>{stat.label}</span>
                  <h4>{stat.value}</h4>
                </div>
              </div>
            ))}

            <div className="col-12">
              <div className="theme_border token-stat text-center d-flex flex-column align-items-center justify-content-center">
                <span>Contract</span>
                <h4>3GXAx48DWf23rjcwDMBPtnC51FvpBVQXu4</h4>
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-center button-container mt-4 token-actions">
            <button className="btn-1">BUY</button>
            <button className="btn-2">CHART</button>
          </div>

          <h2 className="utility text-center">Utility</h2>

          <div className="row gy-4 align-items-center">
            {utilities.map((item) => (
              <div className="col-6 col-md-3" key={item.label}>
                <div className="theme_border second utility-card text-center d-flex flex-column align-items-center justify-content-center">
                  <img src={item.icon} alt="" />
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Token
