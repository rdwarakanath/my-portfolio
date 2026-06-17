import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const sectionRef = useRef(null);

  const achievements = [
    { label: "CGPA 9.26 / 10", context: "B.Tech CSE · Cyber Physical Systems · VIT Chennai" },
    { label: "7th Rank, Branch — Twice", context: "Merit certificate for securing 7th rank in CPS branch, two consecutive years" },
    { label: "Programme Representative", context: "Elected representative for CPS branch from 1st year — 2 consecutive years" },
    { label: "Vice President, Mathematics Club", context: "VIT Chennai Mathematics Club — elected VP" },
    { label: "2nd Prize — Ideathon, VIT Chennai", context: "Competed and placed in the institute-level ideathon" },
    { label: "JEE Mains — 95.35 Percentile", context: "Class XII · Santhanam Vidhyalaya, Tiruchirappalli" },
    { label: "100 / 100 in Computer Science", context: "Class XII AISSCE Board Examination — perfect score" },
    { label: "LeetCode — 220+ Problems", context: "DSA, recursion, sliding window · Pandas badge holder" },
    { label: "1st Prize — Channel Surf, Vinterbash", context: "Two consecutive years, school-level competition" },
    { label: "1st Prize — Sanskrit Drama (Twice)", context: "Sringeri Mutt & MGCV — performed and won" },
    { label: "Sanskrit Degree Holder", context: "" },
    { label: "General Proficiency Award", context: "Class 11 — school-level academic recognition" },
    { label: "Autographed Cricket Bat from Dinesh Karthik", context: "Received as appreciation — Class X" },
    { label: "Bronze Medal — District Philatelic Competition", context: "Virtual Stamp Collection category" }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.achievement-item');
    
    items.forEach((item, i) => {
      // Alternating slide-in
      const xOffset = i % 2 === 0 ? -40 : 40;
      
      gsap.fromTo(item,
        { opacity: 0, x: xOffset },
        {
          opacity: 1, 
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className="py-32 lg:py-40 section-amber-tint">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="chapter-marker mb-16">№ 04 — The Record</div>
        
        <div className="mb-20">
          <h2 className="font-display text-5xl lg:text-[64px] text-ink mb-6">The Record</h2>
          <div className="w-24 h-px bg-amber"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {achievements.map((item, i) => (
            <div key={i} className="achievement-item flex items-start gap-4 will-animate" style={{ opacity: 0 }}>
              <span className="text-amber mt-1">✦</span>
              <div>
                <h4 className="font-body font-bold text-lg text-ink">{item.label}</h4>
                {item.context && (
                  <p className="font-body text-sm text-ink-muted mt-1">{item.context}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
