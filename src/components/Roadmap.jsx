import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Roadmap() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.roadmap-heading',
        { opacity: 0, y: 50, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.roadmap-sub',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.fromTo(
        '.roadmap-img',
        {
          opacity: 0,
          y: 80,
          scale: 0.9,
          filter: 'blur(8px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        },
      )

      gsap.to('.roadmap-img', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="roadmap" ref={sectionRef} className="bg-black roadmap-section">
      <div className="container-fluid">
        <h2 className="text-center roadmap-heading">
          <span>$Roadmap - </span> Idol Journey
        </h2>
        <p className="text-center text-white roadmap-sub">
          Fans don&apos;t follow the idol. Fans help create the idol.
        </p>

        <img
          src="/assets/images/roadmap.png"
          className="d-none d-md-block roadmap-img"
          width="95%"
          alt="Roadmap"
        />
        <img
          src="/assets/images/roadmap-mobile.png"
          className="d-md-none roadmap-img"
          width="95%"
          alt="Roadmap"
        />
      </div>
    </section>
  )
}

export default Roadmap
