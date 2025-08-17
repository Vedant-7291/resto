import React, { useRef } from 'react';
import { useGsap } from '../hooks/useGsap';
import { gsap } from 'gsap';

const Advantages = () => {
  const containerRef = useRef();

  const advantages = [
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>), title: "Lightning Fast", description: "Optimized performance for instant load times" },
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>), title: "Secure", description: "Enterprise-grade security protection" },
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>), title: "Customizable", description: "Tailored to your business needs" },
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>), title: "Reliable", description: "99.9% uptime guarantee" },
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>), title: "Scalable", description: "Grows with your business" },
    { icon: (<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>), title: "24/7 Support", description: "Always available when you need us" }
  ];

  const sectionRef = useGsap((gsap, el) => {
    gsap.set('.floating-card', { willChange: 'transform, filter' });

    // Title animation
    gsap.from('.section-title', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
      }
    });

    const cards = gsap.utils.toArray('.floating-card');

    // Reveal + floating animation
    cards.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        scale: 0.8,
        y: 80,
        filter: "blur(10px)",
        duration: 1,
        delay: i * 0.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: '.cards-container',
          start: 'top 80%',
        }
      });

      // Floating effect
      gsap.to(card, {
        y: `+=${i % 2 === 0 ? 12 : -12}`,
        duration: gsap.utils.random(3, 5),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Magnetic hover
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(card, {
          x: x * 0.05,
          y: y * 0.05,
          scale: 1.05,
          boxShadow: '0 25px 40px -10px rgba(138, 43, 226, 0.3)',
          duration: 0.3
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          x: 0, y: 0, scale: 1,
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          duration: 0.4
        });
      });
    });

    // Background slow rotation
    gsap.to('.bg-pattern', {
      rotation: 360,
      duration: 160,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center"
    });
  });

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="bg-pattern absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <svg width="800" height="800" viewBox="0 0 800 800" fill="none" className="opacity-5">
            <circle cx="400" cy="400" r="300" stroke="#8A2BE2" strokeWidth="1" strokeDasharray="10 10"/>
            <circle cx="400" cy="400" r="200" stroke="#4F46E5" strokeWidth="1" strokeDasharray="10 10"/>
            <circle cx="400" cy="400" r="100" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="10 10"/>
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="section-title text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            <span className="text-primary-purple">Key</span> Advantages
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Discover why leading businesses choose our platform
          </p>
        </div>

        {/* Responsive grid layout */}
        <div className="cards-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {advantages.map((adv, i) => (
            <div key={i}
              className="floating-card bg-white p-8 rounded-2xl border border-gray-200 shadow-md transition-all duration-300"
            >
              <div className="text-primary-purple mb-4 flex justify-center">
                {adv.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-center text-gray-900">{adv.title}</h3>
              <p className="text-gray-600 text-center">{adv.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;
