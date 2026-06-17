import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useParallax } from '../hooks/useParallax';

export default function Hero() {
  const headlineRef = useRef(null);
  const sublineRef = useRef(null);
  const avatarParallax = useParallax(0.3);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    // Staggered word reveal for headline
    const words = headlineRef.current?.querySelectorAll('.hero-word');
    if (words && words.length > 0) {
      gsap.fromTo(words,
        { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 1.8, // After loader
        }
      );
    }

    // Subline fade in after headline
    gsap.fromTo(sublineRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, delay: 3.0, ease: 'power2.out' }
    );

    // Scroll indicator
    gsap.fromTo(scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, delay: 3.5 }
    );
  }, []);

  const headlineWords = [
    { text: '"I build backends', special: false },
    { text: 'that don\'t break,', special: false },
    { text: 'and automations', special: false },
    { text: 'that ', special: false, inline: true },
    { text: 'actually', special: true, inline: true },
    { text: ' work."', special: false, inline: true },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="w-full max-w-content mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center">
        {/* Left — 60% Headline */}
        <div className="w-full lg:w-[60%] pt-20 lg:pt-0">
          <div ref={headlineRef}>
            {/* Line 1 */}
            <div className="overflow-hidden">
              <span
                className="hero-word font-display block will-animate"
                style={{
                  fontSize: 'clamp(48px, 7vw, 96px)',
                  lineHeight: 1.05,
                  color: 'var(--ink)',
                  letterSpacing: '-0.02em',
                  opacity: 0,
                }}
              >
                "I build backends
              </span>
            </div>
            {/* Line 2 */}
            <div className="overflow-hidden">
              <span
                className="hero-word font-display block will-animate"
                style={{
                  fontSize: 'clamp(48px, 7vw, 96px)',
                  lineHeight: 1.05,
                  color: 'var(--ink)',
                  letterSpacing: '-0.02em',
                  opacity: 0,
                }}
              >
                that don't break,
              </span>
            </div>
            {/* Line 3 */}
            <div className="overflow-hidden">
              <span
                className="hero-word font-display block will-animate"
                style={{
                  fontSize: 'clamp(48px, 7vw, 96px)',
                  lineHeight: 1.05,
                  color: 'var(--ink)',
                  letterSpacing: '-0.02em',
                  opacity: 0,
                }}
              >
                and automations
              </span>
            </div>
            {/* Line 4 — with "actually" in amber italic */}
            <div className="overflow-hidden">
              <span
                className="hero-word font-display block will-animate"
                style={{
                  fontSize: 'clamp(48px, 7vw, 96px)',
                  lineHeight: 1.05,
                  color: 'var(--ink)',
                  letterSpacing: '-0.02em',
                  opacity: 0,
                }}
              >
                that{' '}
                <em style={{ color: 'var(--amber)', fontStyle: 'italic' }}>
                  actually
                </em>{' '}
                work."
              </span>
            </div>
          </div>

          {/* Subline */}
          <p
            ref={sublineRef}
            className="font-body mt-10 will-animate"
            style={{
              fontSize: '15px',
              color: 'var(--ink-muted)',
              opacity: 0,
            }}
          >
            — Dwarakanath R · VIT Chennai '28 · Open to Internships
          </p>
        </div>

        {/* Right — 40% Avatar */}
        <div className="w-full lg:w-[40%] flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div ref={avatarParallax} className="animate-float will-animate">
            <img
              src="/assets/avatar.png"
              alt="Dwarakanath R cartoon avatar"
              className="w-64 lg:w-80 xl:w-96 object-contain"
              style={{
                filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.1))',
              }}
              loading="lazy"
              width="384"
              height="384"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 will-animate"
        style={{ opacity: 0 }}
      >
        <div
          className="animate-ink-drip"
          style={{
            width: '1.5px',
            height: '60px',
            backgroundColor: 'var(--amber)',
          }}
        />
        <span
          className="font-body"
          style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--ink-muted)',
          }}
        >
          SCROLL
        </span>
      </div>
    </section>
  );
}
