import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function ScreenshotCollage({ images, triggerRef }) {
  const collageRef = useRef(null);

  useEffect(() => {
    if (!triggerRef?.current || !collageRef.current) return;

    const imgs = collageRef.current.querySelectorAll('img');
    if (!imgs.length) return;

    // Different slide-in directions for collage feel
    imgs.forEach((img, i) => {
      let x = 0, y = 0;
      if (i === 0) { x = -40; y = -20; }
      else if (i === 1) { x = 40; y = 20; }
      else { y = 40; }

      gsap.fromTo(img,
        { opacity: 0, x, y },
        {
          opacity: 1, x: 0, y: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          }
        }
      );
    });
  }, [triggerRef]);

  // Setup styles based on number of images for staggered collage
  const getStyles = (index, total) => {
    if (total === 1) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%' };
    
    // Default collage for PayBait (3+ images)
    if (total >= 3) {
      if (index === 0) return { top: '10%', left: '0%', width: '60%', zIndex: 10, transform: 'rotate(-2deg)' };
      if (index === 1) return { top: '40%', right: '5%', width: '55%', zIndex: 20, transform: 'rotate(1.5deg)' };
      if (index === 2) return { bottom: '0%', left: '20%', width: '65%', zIndex: 30, transform: 'rotate(0deg)' };
      return { display: 'none' }; // Hide extras if >3 for this specific collage style
    }
    
    // Fallback for 2 images
    if (index === 0) return { top: '15%', left: '10%', width: '65%', zIndex: 10, transform: 'rotate(-1deg)' };
    return { bottom: '15%', right: '10%', width: '65%', zIndex: 20, transform: 'rotate(1deg)' };
  };

  return (
    <div ref={collageRef} className="screenshot-collage">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Screenshot ${i + 1}`}
          className="will-animate"
          style={{ ...getStyles(i, images.length), opacity: 0 }}
          loading="lazy"
        />
      ))}
    </div>
  );
}
