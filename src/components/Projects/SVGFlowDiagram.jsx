import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function SVGFlowDiagram({ triggerRef }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!triggerRef?.current || !svgRef.current) return;

    // Get all paths (connecting lines)
    const paths = svgRef.current.querySelectorAll('.flow-line');
    // Get all nodes
    const nodes = svgRef.current.querySelectorAll('.flow-node');
    // Get all labels
    const labels = svgRef.current.querySelectorAll('.flow-label');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top 60%',
        toggleActions: 'play none none none',
      }
    });

    // Set up paths for draw animation
    paths.forEach(path => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    // Set initial states
    gsap.set(nodes, { opacity: 0, scale: 0.8 });
    gsap.set(labels, { opacity: 0, y: 10 });

    // Animate flow sequentially
    nodes.forEach((node, i) => {
      // 1. Reveal Node
      tl.to(node, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
      
      // 2. Reveal Label (200ms after node starts)
      tl.to(labels[i], { opacity: 1, y: 0, duration: 0.3 }, '-=0.2');

      // 3. Draw connecting line to next node (if it exists)
      if (i < paths.length) {
        tl.to(paths[i], { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' });
      }
    });

  }, [triggerRef]);

  return (
    <div className="w-full my-16 overflow-hidden flex justify-center">
      <svg ref={svgRef} width="100%" viewBox="0 0 800 120" className="max-w-[800px]">
        {/* Lines */}
        <path className="flow-line" d="M 120 60 L 220 60" fill="none" stroke="var(--amber)" strokeWidth="2" />
        <path className="flow-line" d="M 320 60 L 420 60" fill="none" stroke="var(--amber)" strokeWidth="2" />
        <path className="flow-line" d="M 520 60 L 620 60" fill="none" stroke="var(--amber)" strokeWidth="2" />

        {/* Node 1: Gmail */}
        <g>
          <rect className="flow-node" x="20" y="30" width="100" height="60" rx="8" fill="transparent" stroke="var(--amber)" strokeWidth="2" />
          <text className="flow-label font-mono" x="70" y="65" fill="var(--amber)" fontSize="14" textAnchor="middle">Gmail</text>
        </g>

        {/* Node 2: n8n */}
        <g>
          <rect className="flow-node" x="220" y="30" width="100" height="60" rx="8" fill="transparent" stroke="var(--amber)" strokeWidth="2" />
          <text className="flow-label font-mono" x="270" y="65" fill="var(--amber)" fontSize="14" textAnchor="middle">n8n</text>
        </g>

        {/* Node 3: Ollama */}
        <g>
          <rect className="flow-node" x="420" y="30" width="100" height="60" rx="8" fill="transparent" stroke="var(--amber)" strokeWidth="2" />
          <text className="flow-label font-mono" x="470" y="65" fill="var(--amber)" fontSize="14" textAnchor="middle">Ollama</text>
        </g>

        {/* Node 4: Supabase/TG */}
        <g>
          <rect className="flow-node" x="620" y="20" width="160" height="80" rx="8" fill="transparent" stroke="var(--amber)" strokeWidth="2" />
          <text className="flow-label font-mono" x="700" y="55" fill="var(--amber)" fontSize="14" textAnchor="middle">Supabase /</text>
          <text className="flow-label font-mono" x="700" y="75" fill="var(--amber)" fontSize="14" textAnchor="middle">Telegram Bot</text>
        </g>
      </svg>
    </div>
  );
}
