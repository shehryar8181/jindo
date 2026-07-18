import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Community() {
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
        '.community-title',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
      )
        .fromTo(
          '.community-copy',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4',
        )
        .fromTo(
          '.community-icons img',
          { opacity: 0, scale: 0.5, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: 'back.out(2)',
          },
          '-=0.35',
        )
        .fromTo(
          '.community-email',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          '-=0.2',
        )
        .fromTo(
          '.last-nft-img',
          {
            opacity: 0,
            y: 100,
            scale: 0.85,
            filter: 'blur(12px)',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.3,
            ease: 'expo.out',
          },
          '-=0.9',
        )

      gsap.to('.last-nft-img', {
        yPercent: -10,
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
    <section id="community" ref={sectionRef} className="last-section">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-4">
            <h2 className="community-title">Community</h2>
            <p className="text-white community-copy">
              Join the global K‑culture Web3 movement.
              <br />
              Doge was cute. Shiba was loyal. JINDOGE creates.
              <br />
              Born in Korea. Made for the world.
              <br />
              Fans aren&apos;t followers. They are creators.
              <br />
              AI doesn&apos;t feel — JINDOGE does.
            </p>

            <div className="image-container community-icons">
              <a href="mailto:jindo@jindo.fun">
                <img src="/assets/images/contact.svg" alt="Contact" />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                <img src="/assets/images/twitter.svg" alt="Twitter" />
              </a>
            </div>

            <span className="text-white community-email">
              Contact jindo@jindo.fun
            </span>
          </div>

          <div
            className="col-md-8 d-flex align-items-end justify-content-center"
            style={{
              backgroundImage: "url('/assets/images/last-nft-bg.png')",
            }}
          >
            <img
              src="/assets/images/last-nft.png"
              className="last-nft-img"
              width="100%"
              height="100%"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Community
