import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  accentColor: string;
  glowShadow: string;
  links: {
    github: string;
    live?: string;
  };
}

const projects: Project[] = [
  {
    title: 'Zenith: AI-Assisted Developer Security Tooling',
    description: 'Built an AI-assisted security tool with a FastAPI service, CLI, VS Code extension, and pre-commit hook to detect secrets. Integrated the OSV API to check vulnerable dependencies. Combined regex checks with a locally running Phi-3-mini LLM via Ollama for on-device review of flagged secrets.',
    tags: ['Python', 'FastAPI', 'Ollama', 'CLI', 'VS Code'],
    image: '/image.png',
    accentColor: '#22d3ee',
    glowShadow: '0 0 28px -4px rgba(34, 211, 238, 0.35), 0 0 12px rgba(34, 211, 238, 0.2)',
    links: { github: 'https://github.com/Cy-nape/ZENITH-V2.0.git', live: 'https://github.com/Cy-nape/ZENITH-V2.0/releases/tag/v0.1.0' }
  },
  {
    title: 'Resume Builder: Containerized Web Application',
    description: 'Built a full-stack app using React/TypeScript and Flask with Docker Compose and Nginx. Integrated the Gemini API for resume feedback, bullet-point rewriting, and skill matching. Built a Dockerized LaTeX compilation workflow with isolated workspaces, enforced timeouts, and automatic cleanup.',
    tags: ['React', 'TypeScript', 'Python', 'Flask', 'Docker', 'Gemini API'],
    image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80',
    accentColor: '#60a5fa',
    glowShadow: '0 0 28px -4px rgba(96, 165, 250, 0.35), 0 0 12px rgba(96, 165, 250, 0.2)',
    links: { github: 'https://github.com/Cy-nape/Make-it-and-crack-it-Dockerized-LaTeX-Resume-Builder.git' }
  },
  {
    title: 'MANDIBHAV: Agricultural Price Analytics Platform',
    description: 'Built a Python data pipeline that collects live government data from a REST API and loads it into a PostgreSQL star schema with Fact and Dimension tables, using retry handling. Used SQL Window Functions (LAG, RANK, STDDEV) to calculate volatility and analyze MSP gaps. Cleaned data using Pandas and deployed an interactive Metabase dashboard via Docker.',
    tags: ['Python', 'SQL', 'PostgreSQL', 'Pandas', 'Metabase'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    accentColor: '#34d399',
    glowShadow: '0 0 28px -4px rgba(52, 211, 153, 0.35), 0 0 12px rgba(52, 211, 153, 0.2)',
    links: { github: 'https://github.com/Cy-nape/MANDIBHAV.git' }
  },
  {
    title: 'Image Steganography Web App',
    description: 'Built a steganography pipeline that hides messages in images using LSB embedding and Huffman compression, with an optional AES-256-GCM encryption layer for secure mode. Secured a Flask REST API with JWT and API key authentication, bcrypt password hashing, and rate-limited login. Fixed a server-side storage leak and added upload validation; verified the app with 9 automated tests.',
    tags: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Cryptography', 'HTML/CSS/JS'],
    image: '/imagestegnography.png',
    accentColor: '#a78bfa',
    glowShadow: '0 0 28px -4px rgba(167, 139, 250, 0.35), 0 0 12px rgba(167, 139, 250, 0.2)',
    links: { github: 'https://github.com/Cy-nape/Image-Steganography.git', live: 'https://image-steganography-tawny.vercel.app/' }
  },
  {
    title: 'DataScan: Privacy-Preserving DLP CLI Tool',
    description: 'Built a lightweight Python DLP CLI that recursively scans files for credentials, financial data, and PII using regex, Verhoeff (Aadhaar), Luhn (cards), and Shannon entropy. Enforces zero-leak in-memory masking and outputs Rich tables or CI-ready JSON with severity-based exit codes, verified by 25 pytest cases.',
    tags: ['Python', 'CLI', 'Rich', 'DLP', 'Pytest', 'CI/CD'],
    image: '/datascan.png',
    accentColor: '#2dd4bf',
    glowShadow: '0 0 28px -4px rgba(45, 212, 191, 0.35), 0 0 12px rgba(45, 212, 191, 0.2)',
    links: { github: 'https://github.com/Cy-nape/DataScan-DLP-Tool' }
  }
];

export default function Projects() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Featured Projects</h2>
        <p className="text-zinc-400 max-w-2xl text-lg mx-auto">
          A selection of my recent work spanning full-stack web development, AI tooling, and data engineering.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: reducedMotion ? 0.15 : 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHovered(false);
        }
      }}
      style={{
        boxShadow: isHovered ? project.glowShadow : undefined,
        borderColor: isHovered ? `${project.accentColor}88` : undefined,
      }}
      className="relative group flex flex-col glass rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
    >
      {/* Balanced lightning border trace on hover */}
      {isHovered && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden p-[1.5px] z-20"
            style={{
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          >
            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={reducedMotion ? undefined : { repeat: Infinity, duration: 2.8, ease: 'linear' }}
              className="absolute -inset-[100%]"
              style={{
                background: `conic-gradient(from 0deg, transparent 0deg 210deg, ${project.accentColor} 285deg, #ffffff 320deg, ${project.accentColor} 348deg, transparent 360deg)`,
              }}
            />
          </div>

          {!reducedMotion && (
            <svg
              aria-hidden="true"
              viewBox="0 0 360 440"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-20"
              style={{ filter: `drop-shadow(0 0 4px ${project.accentColor})` }}
            >
              <motion.rect
                x="1.5"
                y="1.5"
                width="357"
                height="437"
                rx="15"
                fill="none"
                stroke={project.accentColor}
                strokeWidth="1.75"
                strokeDasharray="65 255"
                animate={{ strokeDashoffset: [0, -640] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
                opacity={0.75}
              />
              <motion.path
                d="M 24 2.5 L 110 5 L 145 1.5 L 220 4.5 L 265 2 L 336 3"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeDasharray="36 160"
                animate={{ strokeDashoffset: [0, -240], opacity: [0.35, 0.85, 0.35] }}
                transition={{
                  strokeDashoffset: { repeat: Infinity, duration: 1.7, ease: 'linear' },
                  opacity: { repeat: Infinity, duration: 1.1, repeatType: 'mirror', ease: 'easeInOut' },
                }}
              />
              <motion.path
                d="M 336 437.5 L 250 434.5 L 210 438.5 L 140 435 L 95 438 L 24 437"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeDasharray="36 160"
                animate={{ strokeDashoffset: [0, -240], opacity: [0.35, 0.85, 0.35] }}
                transition={{
                  strokeDashoffset: { repeat: Infinity, duration: 1.9, delay: 0.25, ease: 'linear' },
                  opacity: { repeat: Infinity, duration: 1.1, repeatType: 'mirror', ease: 'easeInOut' },
                }}
              />
            </svg>
          )}
        </>
      )}

      <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-300" />
      </div>

      <div className="relative z-10 flex flex-col flex-grow p-6">
        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{project.title}</h3>
        <p className="text-zinc-400 text-sm mb-6 flex-grow line-clamp-4 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 text-xs font-medium text-zinc-300 bg-white/5 rounded-md border border-white/5">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 rounded">
              <GithubIcon size={16} />
              <span>Source</span>
            </a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 rounded">
              <ExternalLink size={16} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
