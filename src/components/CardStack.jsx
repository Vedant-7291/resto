import React, { useRef, useState } from 'react';
import { useGsap } from '../hooks/useGsap';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins
gsap.registerPlugin(ScrollTrigger);

const CardStack = () => {
  const containerRef = useRef();
  const [activeCard, setActiveCard] = useState(null);
  const rippleRefs = useRef([]);

  const cards = [
    { 
      title: "3D Perspective", 
      description: "Depth effects with realistic shadows",
      color: "from-purple-500 to-indigo-600"
    },
    { 
      title: "Magnetic Hover", 
      description: "Cards subtly follow your cursor",
      color: "from-pink-500 to-rose-600"
    },
    { 
      title: "Dynamic Gradients", 
      description: "Backgrounds shift with scroll position",
      color: "from-amber-500 to-orange-600"
    },
    { 
      title: "Smooth Transitions", 
      description: "Buttery animations at 60fps",
      color: "from-emerald-500 to-teal-600"
    },
    { 
      title: "Mobile Optimized", 
      description: "Perfect on all devices",
      color: "from-blue-500 to-cyan-600"
    },
    { 
      title: "Accessible", 
      description: "Works for all users",
      color: "from-violet-500 to-fuchsia-600"
    }
  ];

  const sectionRef = useGsap((gsap, el) => {
    // Set up perspective for 3D effects
    gsap.set('.card-container', { perspective: 1000 });
    gsap.set('.card-stack', { transformStyle: 'preserve-3d' });

    // Initial setup for cards
    const cardElements = gsap.utils.toArray('.card');
    rippleRefs.current = rippleRefs.current.slice(0, cardElements.length);

    // 3D stack effect
    gsap.set(cardElements, {
      rotationY: (i) => i * -5,
      rotationX: (i) => i * 2,
      z: (i) => i * -40,
      x: (i) => i * 10,
      transformOrigin: "50% 100%",
      boxShadow: (i) => `0 ${10 + i * 5}px ${15 + i * 10}px rgba(0,0,0,${0.1 + i * 0.05})`
    });

    // Horizontal scroll gallery on desktop
    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": () => {
        // Pin the container
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "+=300%",
          pin: true,
          anticipatePin: 1,
          scrub: 0.5
        });

        // Horizontal scroll animation
        gsap.to(cardElements, {
          xPercent: -100 * (cardElements.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: ".card-stack",
            start: "top top",
            end: "+=300%",
            scrub: 0.5,
            pin: true
          }
        });

        // Parallax layers
        gsap.to(".parallax-bg-1", {
          y: -200,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });

        gsap.to(".parallax-bg-2", {
          y: -100,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5
          }
        });
      }
    });

    // Floating animation when not scrolling
    cardElements.forEach((card, i) => {
      const floatAnimation = gsap.to(card, {
        y: i % 2 === 0 ? -15 : 15,
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true
      });

      ScrollTrigger.create({
        trigger: card,
        onEnter: () => floatAnimation.pause(),
        onLeaveBack: () => floatAnimation.play(),
        once: false
      });
    });

    // Magnetic hover effect
    cardElements.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        if (ScrollTrigger.isScrolling()) return;
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(card, {
          x: x * 0.3,
          y: y * 0.3,
          rotationY: x * 0.05,
          rotationX: -y * 0.05,
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out"
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          x: 0,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)"
        });
      });
    });
  });

  // Ripple effect on click
  const handleCardClick = (index, e) => {
    setActiveCard(index === activeCard ? null : index);
    
    const ripple = rippleRefs.current[index];
    if (!ripple) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    gsap.killTweensOf(ripple);
    gsap.set(ripple, { x, y, scale: 0, opacity: 1 });
    gsap.to(ripple, {
      scale: 2,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });
  };

  // Dynamic gradient based on scroll
  const calculateGradient = () => {
    if (typeof window === 'undefined') return 'from-gray-900 via-purple-900 to-violet-900';
    
    const scrollY = window.scrollY;
    const docHeight = document.body.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollPercent = scrollY / (docHeight - windowHeight);
    
    const hue = Math.round(scrollPercent * 360);
    return `from-gray-900 via-[hsl(${hue},80%,40%)] to-violet-900`;
  };

  return (
    <section 
      ref={sectionRef} 
      className={`relative min-h-screen w-full overflow-hidden bg-gradient-to-b ${calculateGradient()}`}
    >
      {/* Parallax background layers */}
      <div className="parallax-bg-1 absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')]"></div>
      </div>
      
      <div className="parallax-bg-2 absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDMwKSI+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+')]"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Mind-Blowing
            </span> Card Effects
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-xl">
            Scroll horizontally on desktop or vertically on mobile to experience the magic
          </p>
        </div>

        <div 
          ref={containerRef}
          className="card-container h-[80vh] lg:h-[120vh] w-full flex items-center justify-center"
        >
          <div className="card-stack relative w-full h-full flex lg:flex-row flex-col items-center justify-center gap-8 lg:gap-16 p-4 lg:p-8">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`card relative w-full lg:w-96 h-64 rounded-3xl p-8 flex flex-col justify-center items-center cursor-pointer transition-all duration-300 ${
                  activeCard === index ? 'z-50' : 'z-10'
                } bg-gradient-to-br ${card.color} shadow-xl backdrop-blur-sm`}
                onClick={(e) => handleCardClick(index, e)}
                tabIndex="0"
                aria-label={`Card ${index + 1}: ${card.title} - ${card.description}`}
              >
                {/* Ripple effect element */}
                <div
                  ref={(el) => (rippleRefs.current[index] = el)}
                  className="absolute w-20 h-20 bg-white rounded-full pointer-events-none opacity-0"
                  style={{ transform: 'translate(-50%, -50%)' }}
                />
                
                <h3 className={`text-2xl font-bold mb-4 text-white ${
                  activeCard === index ? 'scale-110' : ''
                } transition-transform duration-300`}>
                  {card.title}
                </h3>
                <p className={`text-gray-200 text-center ${
                  activeCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } transition-all duration-300`}>
                  {card.description}
                </p>
                
                {/* Focus state indicator */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent pointer-events-none transition-all duration-300 group-focus:border-white" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardStack;