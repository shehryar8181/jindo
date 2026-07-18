import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from '../context/SmoothScroll'

gsap.registerPlugin(ScrollTrigger)

function Navbar() {
  const navRef = useRef(null)
  const lenis = useSmoothScroll()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 },
      )
    }, navRef)

    return () => ctx.revert()
  }, [])

  const scrollTo = (e, target) => {
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.4 })
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className="navbar navbar-expand-lg position-absolute top-0 left-0 w-100 p-0"
      style={{ zIndex: 1000 }}
    >
      <div className="container-fluid align-items-center align-items-md-end py-0">
        <a
          className="navbar-brand"
          href="#hero"
          onClick={(e) => scrollTo(e, '#hero')}
        >
          <img src="/assets/images/logo.svg" className="logo-img" alt="JINDOGE" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav d-flex align-items-center">
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="#about"
                onClick={(e) => scrollTo(e, '#about')}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="#token"
                onClick={(e) => scrollTo(e, '#token')}
              >
                $JINDOGE
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link active fw-bold"
                href="#roadmap"
                onClick={(e) => scrollTo(e, '#roadmap')}
              >
                Roadmap
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link fw-semibold"
                href="#community"
                onClick={(e) => scrollTo(e, '#community')}
              >
                Community
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
