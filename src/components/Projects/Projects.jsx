import ProjectSpread from './ProjectSpread';

export default function Projects() {
  const projectsData = [
    {
      title: 'PayBait',
      tagline: '"Split bills, not friendships."',
      description: 'A full-stack group expense manager built for real trips with real people.\nPostgreSQL-backed with a 6-table schema, greedy debt-simplification algorithm that cuts settlement transactions by ~60%, Redis-backed rate limiting, and a real-time debounced invite system.\n\nTested with 8 users across 3 live trips tracking 15+ shared expenses.',
      stats: [
        { value: '60%', label: 'fewer transactions' },
        { value: '8 users', label: 'live tested' },
        { value: '~0', label: 'plaintext passwords' }
      ],
      tech: ['Python', 'Flask', 'PostgreSQL', 'Redis', 'Gunicorn', 'Supabase'],
      images: [
        '/assets/paybait-dashboard.png',
        '/assets/paybait-invite.png',
        '/assets/paybait-results.png',
        '/assets/paybait-qr.png'
      ],
      liveUrl: 'https://paybait.onrender.com',
      githubUrl: 'https://github.com/rdwarakanath',
      dark: false,
      inverted: false,
      isAutomation: false
    },
    {
      title: 'LetsTransfer',
      tagline: '"Files that self-destruct in 10 minutes."',
      description: 'Authentication-free cross-device file sharing via QR codes.\nSigned URLs expire in 10 minutes. 50MB limit with format whitelisting.\nAutomated cron-based cleanup keeps storage overhead near zero.\nClient-side validation catches ~90% of invalid uploads before server rejection.\n\nNo login. No account. Scan and receive.',
      stats: [
        { value: '10 min', label: 'auto-expiry' },
        { value: '90%', label: 'uploads caught client-side' },
        { value: '0', label: 'accounts needed' }
      ],
      tech: ['Node.js', 'Vercel Serverless', 'Supabase Storage', 'Signed URLs'],
      images: [
        '/assets/letstransfer-1.png',
        '/assets/letstransfer-2.png'
      ],
      liveUrl: 'https://qr-file-transfer-sigma.vercel.app/',
      githubUrl: 'https://github.com/rdwarakanath',
      dark: false,
      inverted: true,
      isAutomation: false
    },
    {
      title: 'Automation\nPlatform',
      tagline: '"Zero external API cost. All local."',
      description: 'Three interlocked automation workflows built on n8n, running entirely on self-hosted Ollama LLMs — no paid API calls, no cloud dependency.\n\nMeetBot on Telegram reduced meeting-scheduling round trips from ~4 emails to 1 bot command. A RAG pipeline over Supabase pgvector answers document queries with local embeddings. An email summarizer classifies and consolidates daily event emails into structured reports automatically.',
      stats: [
        { value: '3', label: 'self-hosted workflows' },
        { value: '1 cmd', label: 'replaces 4 emails' },
        { value: '10+', label: 'saved ComfyUI configs' }
      ],
      tech: ['n8n', 'Ollama', 'Supabase pgvector', 'Gmail API', 'Telegram Bot API'],
      images: [
        '/assets/automation-1.png',
        '/assets/automation-2.png'
      ],
      liveUrl: '#',
      githubUrl: 'https://github.com/rdwarakanath',
      dark: true,
      inverted: false,
      isAutomation: true
    },
    {
      title: 'Design Style\nExplorer',
      tagline: '"Because \'generate and ship\' isn\'t enough."',
      description: 'A structured design decision framework for frontend developers and AI-assisted builders. Two exploration systems: a Style Explorer covering 10 design languages (minimalism, glassmorphism, brutalism, cyberpunk, editorial, and more), and a Category Explorer mapping real-world product categories to their best visual combinations.\n\nBuilt entirely in vanilla HTML/CSS/JS with a shared rendering architecture and dynamic innerHTML injection. No framework needed.',
      tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'Dynamic Rendering'],
      images: [
        '/assets/design-style-explorer.png',
        '/assets/design-finance-category.png'
      ],
      liveUrl: '#',
      githubUrl: 'https://github.com/rdwarakanath',
      dark: false,
      inverted: true,
      isAutomation: false
    }
  ];

  return (
    <section id="projects">
      {projectsData.map((project, index) => (
        <ProjectSpread key={index} project={project} index={index} />
      ))}
    </section>
  );
}
