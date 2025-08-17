import React, { useRef } from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'
import hero from '../assets/hero.png'

const Hero = () => {
  const heroRef = useRef(null)
  
  useGsap((gsap) => {
    const heroSection = heroRef.current
    if (!heroSection) return

    const heroText = heroSection.querySelector('.hero-text')
    const heroImage = heroSection.querySelector('.hero-image')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
    
    tl.from(heroText, {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)'
    })
    .from(heroImage, {
      x: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)'
    }, '-=0.4')
  })
  return (
    <section ref={heroRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="hero-text">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Transform Your <span className="text-primary-purple">Business</span> With Our Solutions
          </h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            We provide cutting-edge technology solutions that drive growth and efficiency. Our platform is designed to scale with your business needs.
          </p>
          <button className="bg-primary-purple hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-purple-900/30">
            Get Started
          </button>
        </div>
        <div className="hero-image">
          <img 
            src={hero} 
            alt="Hero" 
            className="rounded-xl  w-full h-auto"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero