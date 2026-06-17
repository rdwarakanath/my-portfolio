import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const taglineRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });

    // Headline slide up
    tl.fromTo(headlineRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );

    // Tagline fade in
    tl.fromTo(taglineRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    );

    // Links stagger in
    const links = linksRef.current?.querySelectorAll('a');
    if (links && links.length) {
      tl.fromTo(links,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      );
    }
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative min-h-screen flex flex-col justify-center items-center section-light grain">
      {/* Decorative top amber rule */}
      <div className="absolute top-0 left-0 w-full h-px bg-amber opacity-30"></div>

      <div className="max-w-content w-full px-6 lg:px-12 flex flex-col items-center text-center">
        
        <h2 
          ref={headlineRef} 
          className="font-display text-5xl lg:text-[80px] leading-tight text-ink mb-6 will-animate"
          style={{ opacity: 0 }}
        >
          Looking for a backend<br />or AI automation intern?
        </h2>
        
        <p 
          ref={taglineRef} 
          className="font-display italic text-3xl lg:text-[40px] text-amber mb-16 will-animate"
          style={{ opacity: 0 }}
        >
          "Let's build something that works."
        </p>

        <div ref={linksRef} className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          <a href="mailto:rdwarakanath07@gmail.com" className="font-body text-base lg:text-lg text-ink link-amber will-animate" style={{ opacity: 0 }}>
            rdwarakanath07@gmail.com
          </a>
          <a href="https://github.com/rdwarakanath" target="_blank" rel="noreferrer" className="font-body text-base lg:text-lg text-ink link-amber will-animate" style={{ opacity: 0 }}>
            github.com/rdwarakanath
          </a>
          <a href="https://linkedin.com/in/dwarakanathr" target="_blank" rel="noreferrer" className="font-body text-base lg:text-lg text-ink link-amber will-animate" style={{ opacity: 0 }}>
            linkedin.com/in/dwarakanathr
          </a>
        </div>

      </div>

      {/* Footer Avatar */}
      <div className="absolute bottom-16 right-6 lg:right-16 animate-wave origin-bottom-right">
        <img 
          src="/assets/avatar.png" 
          alt="Dwarakanath waving" 
          className="w-32 lg:w-[200px] object-contain drop-shadow-lg"
          loading="lazy" 
        />
      </div>

      {/* Footer Line */}
      <div className="absolute bottom-6 w-full text-center">
        <p className="font-body text-xs text-ink-muted">
          Built by Dwarakanath R · VIT Chennai · 2026
        </p>
      </div>
    </section>
  );
}
