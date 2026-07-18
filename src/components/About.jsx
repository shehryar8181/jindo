import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function About() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.about-row', sectionRef.current)

      rows.forEach((row, index) => {
        const image = row.querySelector('img')
        const card = row.querySelector('.card')
        const mobileCopy = row.querySelector('.about-mobile-copy')
        const fromLeft = index % 2 === 0

        if (image) {
          gsap.fromTo(
            image,
            {
              opacity: 0,
              x: fromLeft ? -80 : 80,
              scale: 0.88,
              filter: 'blur(10px)',
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        }

        if (card) {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              x: fromLeft ? 90 : -90,
              rotateY: fromLeft ? 18 : -18,
              transformPerspective: 1000,
            },
            {
              opacity: 1,
              x: 0,
              rotateY: 0,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        }

        if (mobileCopy) {
          gsap.fromTo(
            mobileCopy,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: mobileCopy,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        }
      })

      gsap.to('.about-glow', {
        scale: 1.25,
        opacity: 0.9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section overflow-hidden py-5"
    >
      <div className="row gy-4 flex-column-reverse flex-md-row align-items-center about-row">
        <div className="col-md-5">
          <img src="/assets/images/nft-2.png" className="about-one" alt="" />
        </div>

        <div className="col-md-7 right-m">
          <div
            className="card rounded-md-5"
            style={{
              background: 'linear-gradient(90deg, #501930 0%, #2A181F 100%)',
              padding: '4rem',
            }}
          >
            <h2 className="mb-md-4 text-center text-md-start">
              About <span>JINDOGE</span>
            </h2>
            <p className="text-white d-none d-md-block">
              An AI Musician With a Korean Soul
            </p>
            <p className="text-white d-none d-md-block">
              JINDOGE is inspired by Korea&apos;s legendary Jindo dog — a symbol of
              loyalty, spirit, and national pride.
            </p>
            <p className="text-white d-none d-md-block">
              Reborn as an AI musician, he creates lyrics, melodies, and stories in
              real time.
            </p>
            <p className="text-white d-none d-md-block">
              In a world ruled by algorithms, JINDOGE protects emotion, culture, and
              creativity.
            </p>
          </div>
          <p
            className="text-white d-md-none pt-4 px-3 text-center about-mobile-copy"
            style={{ lineHeight: 2 }}
          >
            An AI Musician With a Korean Soul
            <br />
            <br />
            JINDOGE is inspired by Korea&apos;s legendary Jindo dog — a symbol of
            loyalty, spirit, and national pride.
            <br />
            <br />
            Reborn as an AI musician, he creates lyrics, melodies, and stories in
            real time.
            <br />
            <br />
            In a world ruled by algorithms, JINDOGE protects emotion, culture, and
            creativity.
          </p>
        </div>
      </div>

      <div className="row mt-5 mt-md-0 align-items-center position-relative about-row">
        <div className="col-md-7 left-m justify-content-between">
          <div
            className="card rounded-md-5"
            style={{
              background: 'linear-gradient(90deg, #501930 0%, #2A181F 100%)',
              padding: '4rem',
            }}
          >
            <h2 className="mb-md-4 text-center text-md-start">
              Lore <span>The Story</span>
            </h2>
            <p className="text-white d-none d-md-block">
              When AI Calculates, JINDO Feels
            </p>
            <p className="text-white d-none d-md-block">
              K‑POP was built on passion, discipline, and emotion — not automation.
            </p>
            <p className="text-white d-none d-md-block">
              In the age of AI, JINDOGE rises to prove that music is heart, not data.
            </p>
          </div>

          <p
            className="text-white d-md-none pt-4 px-3 text-center about-mobile-copy"
            style={{ lineHeight: 2 }}
          >
            When AI Calculates, JINDO Feels
            <br />
            <br />
            K‑POP was built on passion, discipline, and emotion — not automation.
            <br />
            <br />
            In the age of AI, JINDOGE rises to prove that music is heart, not data.
          </p>
        </div>

        <div className="col-md-4" style={{ padding: '4rem' }}>
          <img
            src="/assets/images/nft-3.png"
            className="about-two"
            style={{ position: 'relative', zIndex: 10 }}
            width="100%"
            alt=""
          />
          <div
            className="about-glow"
            style={{
              background:
                'radial-gradient(50% 50% at 50% 50%, #FF0970 0%, rgba(255, 9, 112, 0) 100%)',
              filter: 'blur(200px)',
              height: '600px',
              width: '600px',
              position: 'absolute',
              bottom: 0,
              right: 0,
            }}
          />
        </div>
      </div>
    </section>
  )
}

export default About
