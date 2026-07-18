import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Hero({ isReady = false }) {
  const sectionRef = useRef(null)
  const brandRef = useRef(null)
  const titleRef = useRef(null)
  const copyRef = useRef(null)
  const buttonsRef = useRef(null)
  const nftWrapRef = useRef(null)
  const nftRef = useRef(null)
  const shineRef = useRef(null)
  const cardsRef = useRef(null)
  const overlayRef = useRef(null)

  useLayoutEffect(() => {
    if (!isReady) return

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.theme_border') ?? []
      const buttons = buttonsRef.current?.querySelectorAll('button') ?? []

      gsap.set([brandRef.current, titleRef.current, copyRef.current, buttons, cards], {
        opacity: 0,
      })
      gsap.set(brandRef.current, { y: 60, scale: 0.92, filter: 'blur(12px)' })
      gsap.set(titleRef.current, { y: 80, clipPath: 'inset(100% 0 0 0)' })
      gsap.set(copyRef.current, { y: 40 })
      gsap.set(buttons, { y: 36, scale: 0.9 })
      gsap.set(nftWrapRef.current, { opacity: 0 })
      gsap.set(nftRef.current, {
        y: 120,
        scale: 0.7,
        rotate: -8,
        filter: 'blur(16px)',
      })
      gsap.set(shineRef.current, { opacity: 0, scale: 1.35, rotate: -12 })
      gsap.set(cards, { x: 80, rotateY: 35, transformPerspective: 900 })
      gsap.set(overlayRef.current, { scaleY: 1, transformOrigin: 'top' })

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.to(overlayRef.current, {
        scaleY: 0,
        duration: 1.1,
        ease: 'expo.inOut',
      })
        .to(
          brandRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.2,
          },
          '-=0.55',
        )
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.05,
          },
          '-=0.75',
        )
        .to(
          copyRef.current,
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.55',
        )
        .to(
          buttons,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'back.out(1.7)',
          },
          '-=0.45',
        )
        .to(nftWrapRef.current, { opacity: 1, duration: 0.3 }, '-=1.1')
        .to(
          nftRef.current,
          {
            y: 0,
            scale: 1,
            rotate: 0,
            filter: 'blur(0px)',
            duration: 1.35,
            ease: 'expo.out',
          },
          '-=1.1',
        )
        .to(
          shineRef.current,
          { opacity: 0.85, scale: 1, rotate: 0, duration: 1.4 },
          '-=1.2',
        )
        .to(
          cards,
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=1',
        )

      gsap.to(nftRef.current, {
        y: '+=18',
        duration: 3.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 2.2,
      })

      gsap.to(shineRef.current, {
        rotate: '+=8',
        scale: 1.06,
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 2,
      })

      gsap.to(cards, {
        y: (i) => (i % 2 === 0 ? -10 : 10),
        duration: 2.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.25, from: 'random' },
        delay: 2.4,
      })

      gsap.to(nftWrapRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      gsap.to(shineRef.current, {
        yPercent: -25,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(sectionRef.current.querySelector('.left-side'), {
        yPercent: 12,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [isReady])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section overflow-hidden position-relative"
    >
      <div ref={overlayRef} className="hero-intro-overlay" aria-hidden="true" />

      <div className="h-100 d-flex flex-column flex-md-row">
        <div className="left-side left-m h-100 d-flex flex-column justify-content-center">
          <div ref={brandRef}>
            <img
              src="/assets/images/jindo-1.png"
              style={{ pointerEvents: 'none' }}
              width="100%"
              alt="JINDOGE"
            />
          </div>

          <div>
            <h1 ref={titleRef}>
              The First AI K‑POP <br /> Idol on Web3
            </h1>
            <p ref={copyRef} className="text-center text-md-start">
              Born from Korean culture. Powered by AI. <br />
              JINDOGE is not just a meme — he writes, composes, and creates music
              every day.
            </p>
          </div>

          <div ref={buttonsRef} className="d-flex flex-wrap button-container">
            <button className="btn-1">BUY $JINDOGE</button>
            <button className="btn-2">Follow JINDOGE on X</button>
            <button className="btn-2">Join the Fan Community</button>
          </div>
        </div>

        <div
          ref={nftWrapRef}
          className="hero-nft-wrap position-absolute"
          style={{ bottom: '0%', left: '53%', transform: 'translateX(-50%)' }}
        >
          <img
            ref={nftRef}
            src="/assets/images/nft-1.png"
            className="hero-center-img"
            alt=""
          />
        </div>

        <img
          ref={shineRef}
          src="/assets/images/shine.png"
          className="position-absolute w-100 hero-shine"
          style={{ top: '-40%', right: '0%', pointerEvents: 'none' }}
          alt=""
        />

        <div
          ref={cardsRef}
          className="right-side right-m d-flex align-items-start justify-content-end"
        >
          <div className="rs rs-one d-flex flex-column">
            <div className="theme_border d-flex flex-column align-items-center justify-content-center">
              <img src="/assets/images/icon.svg" alt="" />
              <span className="text-center">Community‑powered Idol</span>
            </div>

            <div className="theme_border text-center d-flex flex-column align-items-center justify-content-center">
              <img src="/assets/images/icon-2.svg" alt="" />
              <span className="text-center">Meme × Music × Culture Token</span>
            </div>
          </div>

          <div className="rs d-flex flex-column">
            <div className="theme_border d-flex flex-column align-items-center justify-content-center">
              <img src="/assets/images/icon-3.svg" alt="" />
              <span className="text-center">AI K‑POP Artist</span>
            </div>

            <div className="theme_border d-flex flex-column align-items-center justify-content-center">
              <img src="/assets/images/icon-4.svg" alt="" />
              <span className="text-center">Daily Korean Lyrics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
