import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useGsap } from '../hooks/useGsap'

const Navbar = () => {
    const navRef = useRef(null)
    const demoBtnRef = useRef(null)
  
    useGsap((el) => {
      gsap.from(el.querySelectorAll('li'), {
        opacity: 0,
        y: -20,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out'
      })
  
      gsap.from(demoBtnRef.current, {
        opacity: 0,
        x: 20,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
        delay: 0.5
      })
    })
  // ... (keep the same animation logic)

  return (
    <nav ref={navRef} className="fixed w-full z-50 bg-white bg-opacity-90 backdrop-blur-md py-4 px-6 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter text-black">
          <span className="text-primary-purple">GSAP</span> Site
        </div>
        <ul className="hidden md:flex space-x-8">
          <li className="hover:text-primary-purple transition-colors cursor-pointer text-black">Home</li>
          {/* ... (other nav items with text-black) */}
        </ul>
        <button 
          ref={demoBtnRef}
          className="bg-primary-purple hover:bg-purple-700 text-white px-6 py-2 rounded-full font-medium transition-colors shadow-lg shadow-purple-900/30"
        >
          Free Demo
        </button>
      </div>
    </nav>
  )
}

export default Navbar