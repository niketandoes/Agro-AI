import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiCompass, FiCpu, FiMonitor } from 'react-icons/fi';
import { HiOutlineCpuChip } from 'react-icons/hi2';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#020617] overflow-hidden py-16 px-4 z-10">
      
      {/* Background Subtle Grid & Neon Glows */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-[#22C55E]/5 blur-[90px] pointer-events-none" />
      <div className="absolute -right-32 -bottom-32 w-96 h-96 rounded-full bg-[#06B6D4]/5 blur-[90px] pointer-events-none" />

      {/* Floating small particles inside footer background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#22C55E]/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${40 + (i % 2) * 30}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.7, 0.2]
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/[0.06]">
          
          {/* Column 1: Company Profile (Takes 5 cols) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#06B6D4] flex items-center justify-center shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2C6 2 2 6 2 12 C2 18 6 22 12 22 C18 22 22 18 22 12 Z" fill="none" />
                  <path d="M12 22v-10h10" opacity="0.5" />
                  <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                </svg>
              </div>
              <span className="text-[#F9FAFB] font-bold text-sm tracking-wider uppercase font-mono">AGROAI ROVER</span>
            </Link>

            {/* Display Project Title & Tagline details as approved by user */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono font-bold text-[#F9FAFB]/80 leading-normal uppercase">
                AI-Based Swarm Agro Rover for Real-Time Soil Examination, Smart Irrigation and Precision Fertilizer Management
              </h3>
              <p className="text-[11px] font-medium text-[#22C55E] italic">
                "From Soil to Solution — Autonomous Intelligence for Sustainable Farming."
              </p>
              <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm">
                AgroAI Rover utilizes advanced edge AI, Swarm coordination, and precise hardware actuation to detect diseases, optimize water resources, and reduce fertilizer waste.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links (Takes 2 cols) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#F9FAFB] uppercase tracking-wider">Navigation</h4>
            <div className="flex flex-col gap-2.5 text-xs text-[#9CA3AF]">
              <Link to="/" className="hover:text-[#22C55E] transition-colors">Home</Link>
              <Link to="/technology" className="hover:text-[#22C55E] transition-colors">Technology Showcase</Link>
              <Link to="/dashboard" className="hover:text-[#22C55E] transition-colors">Farmer Dashboard</Link>
              <Link to="/disease-detection" className="hover:text-[#22C55E] transition-colors">AI Plant Doctor</Link>
            </div>
          </div>

          {/* Column 3: Tech Ecosystem (Takes 2.5 cols) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#F9FAFB] uppercase tracking-wider">Technology</h4>
            <div className="flex flex-col gap-2.5 text-xs text-[#9CA3AF]">
              <span className="hover:text-[#06B6D4] transition-colors cursor-default">Computer Vision</span>
              <span className="hover:text-[#06B6D4] transition-colors cursor-default">Deep Learning ML</span>
              <span className="hover:text-[#06B6D4] transition-colors cursor-default">IoT Sensor Nodes</span>
              <span className="hover:text-[#06B6D4] transition-colors cursor-default">Precision Agriculture</span>
            </div>
          </div>

          {/* Column 4: Contact Links (Takes 2.5 cols) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#F9FAFB] uppercase tracking-wider">Contact & Connect</h4>
            <div className="flex flex-col gap-3 text-xs text-[#9CA3AF]">
              <a href="mailto:support@agroairover.com" className="flex items-center gap-2 hover:text-[#22C55E] transition-colors">
                <FiMail /> support@agroairover.com
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#22C55E] transition-colors">
                <FiGithub /> Github Repository
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#22C55E] transition-colors">
                <FiLinkedin /> LinkedIn Network
              </a>
              <a href="https://agroairover.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#22C55E] transition-colors">
                <FiCompass /> Portfolio Demo
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Metadata & Animated Rover Graphic */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#9CA3AF] font-medium font-mono uppercase tracking-wider">
          <span>Built with AI, ML, Computer Vision, and Precision Agriculture</span>
          
          {/* Animated Driving Rover Element */}
          <div className="flex items-center gap-3 relative overflow-hidden h-7 w-40 border border-white/5 bg-white/[0.01] rounded-lg px-2">
            <motion.div
              className="flex items-center gap-1.5 text-cyan-400 absolute"
              animate={{ x: [-20, 150] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            >
              {/* Micro Rover SVG */}
              <svg width="14" height="12" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="4" y="6" width="16" height="8" rx="2" fill="#020617" />
                <circle cx="6" cy="16" r="3" />
                <circle cx="12" cy="16" r="3" />
                <circle cx="18" cy="16" r="3" />
                <line x1="12" y1="6" x2="12" y2="2" />
                <circle cx="12" cy="1" r="1" />
              </svg>
              <span className="text-[8px] tracking-widest text-[#22C55E]">PATROLLING...</span>
            </motion.div>
          </div>
          
          <span>© {new Date().getFullYear()} AGROAI ROVER. All Rights Reserved.</span>
        </div>

      </div>
    </footer>
  );
}
