import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SkillCard from './SkillCard';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const container = containerRef.current;
      let pin;

      if (isDesktop && sectionRef.current && containerRef.current) {
        const scrollWidth = container.scrollWidth - window.innerWidth;
        pin = gsap.to(container, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${scrollWidth}`,
          }
        });
      }

      const cards = container.querySelectorAll('.skill-card');
      
      cards.forEach((card) => {
        // Progress bars
        const bars = card.querySelectorAll('.progress-bar-fill');
        if (bars.length) {
          gsap.to(bars, {
            width: (i, el) => `${el.dataset.percentage}%`,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: (isDesktop && pin) ? {
              trigger: card,
              containerAnimation: pin,
              start: 'left 80%',
              toggleActions: 'play none none none',
            } : {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          });
        }

        // Stamps
        const stamps = card.querySelectorAll('.tech-stamp');
        if (stamps.length) {
          gsap.to(stamps, {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: (isDesktop && pin) ? {
              trigger: card,
              containerAnimation: pin,
              start: 'left 80%',
              toggleActions: 'play none none none',
            } : {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none',
            }
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillData = [
    {
      title: 'Languages',
      type: 'languages',
      bgClass: 'section-light grain',
      data: [
        { label: 'Python', level: 'Expert', percentage: 85 },
        { label: 'C++', level: 'Advanced', percentage: 75 },
        { label: 'Java', level: 'Proficient', percentage: 60 },
      ]
    },
    {
      title: 'Backend & Databases',
      type: 'stamps',
      bgClass: 'bg-[#FDFBF7] grain', 
      data: [
        'Flask / Python', 'PostgreSQL', 'MySQL',
        'Supabase', 'Redis', 'psycopg2',
        'Connection Pools', 'Gunicorn', 'PBKDF2 Auth'
      ]
    },
    {
      title: 'AI & Automation',
      type: 'stamps',
      bgClass: 'bg-[#F5E6C8] grain', 
      data: [
        'n8n Workflows', 'Ollama LLMs', 'ComfyUI API',
        'RAG Pipelines', 'pgvector', 'LLM Integration',
        'Telegram Bots', 'Gmail API', 'Google Calendar'
      ]
    },
    {
      title: 'Tools',
      type: 'stamps',
      bgClass: 'section-light grain',
      data: [
        'Git', 'Vercel', 'Render', 'Pandas', 'NumPy',
        'Flask-Limiter', 'Webhook Design', 'Docker'
      ]
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="overflow-hidden">
      <div className="absolute top-12 left-6 lg:left-12 z-10">
        <div className="chapter-marker">№ 02 — Arsenal</div>
      </div>
      
      <div ref={containerRef} className="horizontal-scroll-container">
        {skillData.map((card, i) => (
          <SkillCard
            key={i}
            title={card.title}
            type={card.type}
            data={card.data}
            bgClass={card.bgClass}
          />
        ))}
      </div>
    </section>
  );
}
