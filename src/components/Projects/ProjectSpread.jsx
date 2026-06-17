import { useRef } from 'react';
import StatCallout from './StatCallout';
import TechStamp from './TechStamp';
import ScreenshotCollage from './ScreenshotCollage';
import SVGFlowDiagram from './SVGFlowDiagram';
import useScrollReveal, { useClipReveal } from '../../hooks/useScrollReveal';

export default function ProjectSpread({ project, index }) {
  const sectionRef = useRef(null);
  
  // Custom hooks for reveals
  const headerRef = useClipReveal({ duration: 0.8, delay: 0.1 });
  const descRef = useClipReveal({ duration: 0.7, stagger: 0.08, delay: 0.3 });
  
  const { title, tagline, description, stats, images, tech, dark, inverted, isAutomation } = project;
  
  const bgClass = dark ? 'section-dark' : 'section-light grain';
  const textClass = dark ? 'text-white' : 'text-ink';
  const mutedClass = dark ? 'text-white/60' : 'text-ink-muted';
  
  // Layout ordering based on inverted flag
  const ContentCol = () => (
    <div className={`w-full lg:w-1/2 flex flex-col justify-center ${inverted ? 'lg:pl-12' : 'lg:pr-12'}`}>
      <div ref={headerRef}>
        <h2 className={`font-display text-7xl lg:text-[96px] leading-[0.95] mb-6 ${textClass} tracking-tight`}>
          {title.split('\n').map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h2>
      </div>
      
      <p className="font-body text-xl lg:text-2xl text-amber italic mb-8 will-animate" style={{ opacity: 0 }}>
        {tagline}
      </p>
      
      <div ref={descRef} className="mb-12">
        {description.split('\n\n').map((para, i) => (
          <p key={i} className={`font-body text-base lg:text-lg leading-[1.9] mb-6 ${textClass}`}>
            {para}
          </p>
        ))}
      </div>
      
      {/* Links */}
      <div className="flex gap-6 mb-16 will-animate" style={{ opacity: 0 }}>
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="font-mono text-sm text-amber link-amber">
          [ View Live → ]
        </a>
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="font-mono text-sm text-amber link-amber">
          [ GitHub → ]
        </a>
      </div>

      {/* Stats */}
      {stats && (
        <div className="flex flex-wrap justify-between gap-6 mb-16">
          {stats.map((stat, i) => (
            <StatCallout key={i} value={stat.value} label={stat.label} dark={dark} />
          ))}
        </div>
      )}
      
      {/* Tech Stamps */}
      <div className="flex flex-wrap gap-3 will-animate" style={{ opacity: 0 }}>
        {tech.map((item, i) => (
          <TechStamp key={i} name={item} dark={dark} />
        ))}
      </div>
    </div>
  );

  const MediaCol = () => (
    <div className={`w-full lg:w-1/2 flex flex-col justify-center min-h-[500px] mt-16 lg:mt-0 ${inverted ? 'lg:pr-12' : 'lg:pl-12'}`}>
      {isAutomation ? (
        <SVGFlowDiagram triggerRef={sectionRef} />
      ) : (
        <ScreenshotCollage images={images} triggerRef={sectionRef} />
      )}
      
      {isAutomation && images && images.length > 0 && (
        <div className="mt-12 flex gap-4 overflow-hidden">
          {images.map((img, i) => (
             <img key={i} src={img} alt="Automation Screenshot" className="w-1/2 object-cover rounded shadow-lg opacity-80 hover:opacity-100 transition-opacity" />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div ref={sectionRef} className={`w-full min-h-screen py-24 lg:py-32 flex flex-col ${bgClass}`}>
      <div className="w-full max-w-content mx-auto px-6 lg:px-12 flex flex-col flex-grow">
        {/* Only show chapter marker on first project */}
        {index === 0 && (
          <div className="chapter-marker mb-16">№ 03 — The Work</div>
        )}
        
        <div className={`flex flex-col ${inverted ? 'lg:flex-row-reverse' : 'lg:flex-row'} flex-grow`}>
          <ContentCol />
          <MediaCol />
        </div>
      </div>
    </div>
  );
}
