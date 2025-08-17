import React from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'

const Banner = () => {
  const bannerRef = useGsap((gsap, el) => {
    // ... (keep the same animation logic)
     
    gsap.from(el.querySelector('img'), {
      scale: 1.2,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        toggleActions: 'play none none none',
        markers: false // Set to true for debugging, then false for production
      }
    })

    gsap.from(el.querySelector('h1'), {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    })
  
  })

  return (
    <section className="relative h-screen pt-16 overflow-hidden bg-white">
      <img 
        ref={bannerRef}
        src="https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=2232&auto=format&fit=crop" 
        alt="Banner" 
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
        <h1 className="text-5xl md:text-7xl font-bold text-center px-4 text-white">
          <span className="text-primary-purple">Animate</span> Your Digital Presence
        </h1>
      </div>
    </section>
  )
}

export default Banner