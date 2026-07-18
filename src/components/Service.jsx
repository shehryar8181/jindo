import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const serviceImages = [
  '/assets/images/jin-1.png',
  '/assets/images/jin-2.png',
  '/assets/images/jin-3.png',
  '/assets/images/jin-4.png',
  '/assets/images/jin-5.png',
]

function Service() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-title',
        { opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.service-container img:not(.service-spacer)',
        { opacity: 0, y: 70, scale: 0.85, rotate: -4 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.service-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.img-one',
        { opacity: 0, x: -60, y: 40 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.text-one',
        { opacity: 0, scale: 0.7, rotate: -8 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.6)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.to('.img-one', {
        yPercent: -12,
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
    <section ref={sectionRef} className="service-section bg-white">
      <div className="container-fluid">
        <div className="row flex-column-reverse flex-md-row">
          <div className="col-md-5 position-relative">
            <h2 className="text-dark text-nowrap d-none d-md-block service-title">
              What JINDOGE Does
            </h2>
            <div className="image-container d-flex justify-content-end">
              <img
                src="/assets/images/nft-4.png"
                className="position-absolute img-one"
                style={{ left: 0, bottom: '-45%' }}
                width="100%"
                alt=""
              />
              <img src="/assets/images/text-1.png" className="text-one" alt="" />
            </div>
          </div>

          <div className="col-md-7 service-container">
            <h2 className="text-dark text-nowrap d-md-none service-title">
              What JINDOGE Does
            </h2>
            <img
              src="/assets/images/jin-1.png"
              className="d-none d-md-block service-spacer"
              style={{ visibility: 'hidden' }}
              width="100%"
              alt=""
            />
            {serviceImages.map((src) => (
              <img key={src} src={src} width="100%" alt="" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Service
