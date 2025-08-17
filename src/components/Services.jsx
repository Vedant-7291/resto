import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins
gsap.registerPlugin(ScrollTrigger)

const Services = () => {
  const services = [
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Web Development",
      description: "Enterprise-grade websites with React, Next.js, and headless CMS solutions.",
      features: ["SSR/SSG", "Web Performance", "SEO Optimized"]
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Web Development",
      description: "Enterprise-grade websites with React, Next.js, and headless CMS solutions.",
      features: ["SSR/SSG", "Web Performance", "SEO Optimized"]
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Web Development",
      description: "Enterprise-grade websites with React, Next.js, and headless CMS solutions.",
      features: ["SSR/SSG", "Web Performance", "SEO Optimized"]
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Web Development",
      description: "Enterprise-grade websites with React, Next.js, and headless CMS solutions.",
      features: ["SSR/SSG", "Web Performance", "SEO Optimized"]
    },
    // ... (other services with same structure)
  ]

  const sectionRef = useRef()
  const cardsRef = useRef()

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation (will stay after animating)
      gsap.from(".section-header > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      })

      // Cards animation (will stay after animating)
      gsap.from(".service-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      })

      // CTA button animation (will stay after animating)
      gsap.from(".cta-button", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 70%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      })
    }, sectionRef)

    return () => ctx.revert() // Cleanup
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="section-header text-center mb-20">
          <span className="inline-block mb-4 text-primary-purple font-semibold tracking-wider">
            OUR SOLUTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Comprehensive <span className="text-primary-purple">Digital Services</span>
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
            End-to-end solutions designed to scale with your business needs.
          </p>
        </div>
        
        <div ref={cardsRef} className="services-grid grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div className="text-center">
          <button className="cta-button bg-primary-purple hover:bg-purple-700 text-white px-10 py-4 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl shadow-purple-900/20 hover:shadow-purple-900/30 text-lg">
            View All Services
            <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// Extracted ServiceCard component for better performance
const ServiceCard = ({ icon, title, description, features }) => (
  <div className="service-card bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-primary-purple transition-all duration-500 hover:scale-[1.02] group">
    <div className="text-primary-purple mb-6 transition-transform duration-500 group-hover:-translate-y-2">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 text-gray-900">{title}</h3>
    <p className="text-gray-700 mb-6">{description}</p>
    
    <ul className="space-y-3 mb-8">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start text-gray-700">
          <svg className="w-5 h-5 mr-2 mt-0.5 text-primary-purple flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {feature}
        </li>
      ))}
    </ul>

    <a href="#" className="inline-flex items-center text-primary-purple font-medium group-hover:text-purple-700 transition-colors">
      Learn more
      <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </a>
  </div>
)

export default Services