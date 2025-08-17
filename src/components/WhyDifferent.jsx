import React from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'

const WhyDifferent = () => {
  const specialties = [
    {
      title: "AI-Driven Insights",
      description: "Our proprietary algorithms uncover hidden opportunities in your data."
    },
    {
      title: "Seamless Integration",
      description: "Works with your existing tools and workflows effortlessly."
    },
    {
      title: "User-Centric Design",
      description: "Intuitive interfaces that require minimal training."
    },
    {
      title: "Continuous Innovation",
      description: "Regular updates with new features and improvements."
    }
  ]

  const sectionRef = useGsap((gsap, el) => {
    // Title animation
    gsap.from(el.querySelector('.wd-title'), {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
    
    // Cards animation
    gsap.from(el.querySelectorAll('.floating-card'), {
      y: 100,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: el.querySelector('.cards-container'),
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    })
  })
  return (
    <section ref={sectionRef} className="py-20 px-6 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="wd-title text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Why We're <span className="text-primary-purple">Different</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Our unique approach sets us apart from traditional solutions.
          </p>
        </div>
        
        <div className="cards-container grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {specialties.map((specialty, index) => (
            <div 
              key={index} 
              className="floating-card bg-white p-8 rounded-xl border border-gray-200 hover:border-primary-purple transition-colors shadow-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary-purple text-2xl mb-4">0{index + 1}</div>
              <h3 className="text-xl font-bold mb-2 text-black">{specialty.title}</h3>
              <p className="text-gray-600">{specialty.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary-purple rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-primary-purple rounded-full opacity-10 blur-3xl" />
      </div>
    </section>
  )
}

export default WhyDifferent