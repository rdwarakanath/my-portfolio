import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger reveal hook
 * Default: fade up from y:30, opacity 0→1
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      from = { opacity: 0, y: 30 },
      to = { opacity: 1, y: 0 },
      duration = 0.7,
      ease = 'power2.out',
      start = 'top 80%',
      stagger = 0,
      children = false,
      delay = 0,
      toggleActions = 'play none none none',
    } = options;

    const targets = children ? el.children : el;

    gsap.fromTo(targets, from, {
      ...to,
      duration,
      ease,
      stagger,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === el) {
          trigger.kill();
        }
      });
    };
  }, []);

  return ref;
}

/**
 * Clip-path text reveal (bottom-up wipe)
 */
export function useClipReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      start = 'top 80%',
      stagger = 0.08,
      duration = 0.7,
      children = true,
      delay = 0,
    } = options;

    const targets = children ? el.children : el;

    gsap.fromTo(targets,
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration,
        ease: 'power2.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === el) {
          trigger.kill();
        }
      });
    };
  }, []);

  return ref;
}

export default useScrollReveal;
