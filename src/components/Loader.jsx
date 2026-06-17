import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const avatarRef = useRef(null);
  const lineRef = useRef(null);
  const nameRef = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Fade out loader
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut',
          onComplete: () => {
            setVisible(false);
            if (onComplete) onComplete();
          },
        });
      },
    });

    // Avatar springs in
    tl.fromTo(avatarRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }
    );

    // Amber line draws left-to-right
    tl.fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    );

    // Name letters stagger in
    const letters = nameRef.current?.querySelectorAll('span');
    if (letters && letters.length > 0) {
      tl.fromTo(letters,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.04, duration: 0.4, ease: 'power2.out' },
        '-=0.3'
      );
    }

    // Hold for a beat
    tl.to({}, { duration: 0.3 });

    return () => tl.kill();
  }, [onComplete]);

  if (!visible) return null;

  const nameText = 'DWARAKANATH R';

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Avatar */}
      <img
        ref={avatarRef}
        src="/assets/avatar.png"
        alt="Dwarakanath R"
        className="w-32 h-32 object-contain will-animate"
        style={{ transform: 'scale(0)', opacity: 0 }}
      />

      {/* Amber Line */}
      <div
        ref={lineRef}
        className="mt-6 will-animate"
        style={{
          width: '120px',
          height: '2px',
          backgroundColor: 'var(--amber)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
        }}
      />

      {/* Name */}
      <div
        ref={nameRef}
        className="mt-4 font-display text-2xl tracking-wider"
        style={{ color: 'var(--ink)', letterSpacing: '0.15em' }}
      >
        {nameText.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block will-animate"
            style={{ opacity: 0 }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
}
