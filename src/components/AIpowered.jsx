import React from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'
import ai from '../assets/ai.webp'

const AIPowered = () => {
  // ... (keep the same features array)
   const features = [
    "Predictive analytics for smarter decisions",
    "Automated workflows to save time",
    "Natural language processing capabilities",
    "Real-time data processing and insights",
    "Customizable AI models for your needs"
  ]

  const sectionRef = useGsap((gsap, el) => {
    // ... (keep the same animation logic)
     const aiImage = el.querySelector('.ai-image')
    const aiText = el.querySelector('.ai-text')
    const aiFeatures = el.querySelectorAll('.ai-feature')

    if (!aiImage || !aiText || !aiFeatures) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
    
    tl.from(aiImage, {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)'
    })
    .from(aiText, {
      x: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)'
    }, '-=0.4')
    
    gsap.from(aiFeatures, {
      opacity: 0,
      x: 30,
      stagger: 0.1,
      duration: 0.6,
      scrollTrigger: {
        trigger: el.querySelector('.ai-features'),
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
  })

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="ai-image">
          <img 
            src={ai} 
            alt="AI Powered" 
            className="rounded-xl s w-full h-auto"
          />
        </div>
        <div className="ai-text">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            <span className="text-primary-purple">AI-Powered</span> Platform
          </h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Our platform leverages advanced artificial intelligence to deliver insights and automation that transform your business operations.
          </p>
          
          <div className="ai-features space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="ai-feature flex items-start">
                <div className="bg-primary-purple rounded-full p-1 mr-4 mt-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-600">{feature}</p>
              </div>
            ))}
          </div>
          
          <button className="mt-8 bg-primary-purple hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-purple-900/30">
            Explore AI Features
          </button>
        </div>
      </div>
    </section>
  )
}

export default AIPowered