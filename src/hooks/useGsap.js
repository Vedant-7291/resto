import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for GSAP animations with ScrollTrigger
 * @param {(gsap: GSAP, el: HTMLElement) => void} animation - Animation function
 * @param {Array} dependencies - Dependencies for the effect
 * @returns {React.RefObject} Ref to attach to the target element
 */
export const useGsap = (animation, dependencies = []) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Create a context for cleanup
    let ctx = gsap.context(() => {
      if (typeof animation === 'function') {
        animation(gsap, element);
      }

      // 🌌 Background parallax effect
      gsap.to('.bg-pattern', {
        y: -100, // moves up slower than scroll
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",   // when section enters viewport
          end: "bottom top",     // until section leaves
          scrub: true,           // smooth scroll-linked animation
        }
      });
    }, element); // Scope selector to the element

    return () => {
      ctx.revert(); // Proper cleanup of all GSAP animations and ScrollTriggers
    };
  }, dependencies);

  return ref;
};
