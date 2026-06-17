import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);
  const underlineRef = useRef(null);
  const proseRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Pull quote reveal
    gsap.fromTo(quoteRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 80%' },
      }
    );

    // Trichy underline draw on scroll
    gsap.fromTo(underlineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 70%' },
      }
    );

    // Prose lines clip-path reveal
    const proseLines = proseRef.current?.querySelectorAll('.prose-line');
    if (proseLines && proseLines.length > 0) {
      gsap.fromTo(proseLines,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0% 0 0 0)',
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: proseRef.current, start: 'top 80%' },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section || t.trigger === proseRef.current) t.kill();
      });
    };
  }, []);

  const proseParagraphs = [
    'Some engineers wait to be taught. I build.',
    '',
    'From Tiruchirappalli — a city that produces more engineers per square kilometre than almost anywhere else in India — I arrived at VIT Chennai with a 95th percentile JEE rank, a perfect score in Computer Science, and a Sanskrit degree that most engineers don\'t have.',
    '',
    'Now in my third year, I\'ve built production systems that real users hit daily: expense trackers running on PostgreSQL with greedy algorithms, file-transfer apps with self-destructing signed URLs, and automation pipelines running entirely on local LLMs to eliminate API costs.',
    '',
    'I\'m looking for a backend or AI automation internship where the problems are real and the systems actually matter.',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 lg:py-40 section-amber-tint"
    >
      <div className="max-w-content mx-auto px-6 lg:px-12">
        {/* Chapter Marker */}
        <div className="chapter-marker mb-16">№ 01 — Origin</div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left — Pull Quote (45%) */}
          <div className="w-full lg:w-[45%]">
            <blockquote
              ref={quoteRef}
              className="font-display italic will-animate"
              style={{
                fontSize: 'clamp(28px, 3.5vw, 42px)',
                lineHeight: 1.3,
                color: 'var(--ink)',
                opacity: 0,
              }}
            >
              "100 in CS. 95th JEE percentile.{' '}
              <span className="relative inline-block">
                Trichy
                <span
                  ref={underlineRef}
                  className="absolute bottom-0 left-0 w-full will-animate"
                  style={{
                    height: '2px',
                    backgroundColor: 'var(--amber)',
                    transformOrigin: 'left',
                    transform: 'scaleX(0)',
                  }}
                />
              </span>{' '}
              kid building systems in Chennai."
            </blockquote>
          </div>

          {/* Right — Prose (55%) */}
          <div className="w-full lg:w-[55%]" ref={proseRef}>
            {proseParagraphs.map((text, i) => {
              if (text === '') return <div key={i} className="h-5" />;
              return (
                <p
                  key={i}
                  className="prose-line font-body will-animate"
                  style={{
                    fontSize: '17px',
                    lineHeight: 1.8,
                    color: 'var(--ink)',
                    opacity: 0,
                  }}
                >
                  {text}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
