import React, { useState } from 'react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from 'gsap'

const DemoForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const sectionRef = useGsap((gsap, el) => {
    gsap.from(el.querySelector('.demo-title'), {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    })
    
    gsap.from(el.querySelector('.demo-form'), {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: el.querySelector('.demo-form'),
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    })
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    if (sectionRef.current) {
      gsap.from(sectionRef.current.querySelector('.success-message'), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      })
    }
  }

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="demo-title text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Schedule a <span className="text-primary-purple">Free Demo</span>
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
            See our platform in action. Fill out the form and we'll contact you to schedule a demo.
          </p>
        </div>
        
        {submitted ? (
          <div className="success-message text-center p-8 bg-white rounded-xl border-2 border-primary-purple max-w-2xl mx-auto shadow-md">
            <svg className="w-16 h-16 text-primary-purple mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-bold mb-2 text-gray-900">Thank You!</h3>
            <p className="text-gray-700 mb-6">We've received your request and will contact you shortly to schedule your demo.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-primary-purple hover:bg-purple-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="demo-form bg-white p-8 rounded-xl border border-gray-300 max-w-2xl mx-auto shadow-md">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-800 font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-purple focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-800 font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-purple focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-gray-800 font-medium mb-2">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-purple focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-800 font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-gray-100 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-purple focus:border-transparent"
                />
              </div>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="bg-primary-purple hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-purple-900/30"
              >
                Schedule Demo
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

export default DemoForm