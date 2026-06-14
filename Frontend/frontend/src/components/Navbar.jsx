import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight } from 'react-icons/fi';
import { HiOutlineCpuChip } from 'react-icons/hi2';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Technology', path: '/technology' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Rover', path: '/rover' },
    { name: 'AI Plant Doctor', path: '/disease-detection' }
  ];

  return (
    <>
      {/* ─── Floating Hamburger Button (always visible) ─── */}
      <button
        onClick={() => setMenuOpen(true)}
        className="fixed top-6 right-6 z-50 w-12 h-12 rounded-xl bg-[#111827]/80 border border-white/[0.1] backdrop-blur-xl flex flex-col items-center justify-center gap-[5px] cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.15)] hover:border-[#22C55E]/30 transition-all duration-300 hover:scale-105 active:scale-95 group"
        style={{ display: menuOpen ? 'none' : 'flex' }}
      >
        {/* Three animated lines */}
        <span
          className="block w-5 h-[2px] bg-[#F9FAFB] rounded-full group-hover:bg-[#22C55E] transition-colors duration-300"
        />
        <span
          className="block w-4 h-[2px] bg-[#9CA3AF] rounded-full group-hover:bg-[#22C55E] transition-colors duration-300"
        />
        <span
          className="block w-5 h-[2px] bg-[#F9FAFB] rounded-full group-hover:bg-[#22C55E] transition-colors duration-300"
        />
      </button>

      {/* ─── Full-screen Slide-out Menu Panel ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60]"
          >
            {/* Dark Overlay */}
            <div
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            />

            {/* Slide-in Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] h-full bg-[#0a0f1d]/95 border-l border-white/[0.08] backdrop-blur-2xl shadow-2xl flex flex-col"
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
                <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#06B6D4] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M4 10h16M10 4v16M14 4v16M4 14h16" opacity="0.3" stroke="currentColor" />
                      <path d="M12 2C6 2 2 6 2 12 C2 18 6 22 12 22 C18 22 22 18 22 12 C22 6 18 2 12 2 Z" fill="none" />
                      <path d="M12 22 C12 22 12 12 12 2 C12 12 22 12 22 12" opacity="0.5" />
                      <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[#F9FAFB] font-bold text-xs tracking-wider uppercase block font-mono">AgroAI Rover</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block relative">
                        <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-75" />
                      </span>
                      <span className="text-[8px] text-[#22C55E] font-bold tracking-widest font-mono uppercase">ONLINE</span>
                    </div>
                  </div>
                </Link>

                {/* Close Button */}
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/10 cursor-pointer transition-all duration-200"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex-grow overflow-y-auto p-6 space-y-8">
                <div>
                  <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider">Navigation</span>
                  <div className="flex flex-col gap-2 mt-4">
                    {navLinks.map((link, i) => {
                      const isActive = location.pathname === link.path;
                      return (
                        <motion.div
                          key={link.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                        >
                          <Link
                            to={link.path}
                            className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold tracking-wide border transition-all duration-300 ${
                              isActive
                                ? 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]'
                                : 'text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5 border-transparent'
                            }`}
                          >
                            <span>{link.name}</span>
                            {isActive && (
                              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                            )}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Language Selector */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="border-t border-white/5 pt-6"
                >
                  <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider block mb-3">Language</span>
                  <LanguageSwitcher />
                </motion.div>
              </div>

              {/* Bottom CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="p-6 border-t border-white/[0.06]"
              >
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:scale-[1.01] active:scale-[0.98]"
                >
                  Try Live Demo
                  <FiArrowRight />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
