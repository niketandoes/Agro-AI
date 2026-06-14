import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGlobe, FiCheck } from 'react-icons/fi';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी (Hindi)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'pb', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'bn', label: 'বাংলা (Bengali)' }
];

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const dropdownRef = useRef(null);

  // Initialize from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('language');
    if (saved && LANGUAGES.some(l => l.code === saved)) {
      setCurrentLang(saved);
    }
  }, []);

  // Listen to external changes (in case navbar switches it)
  useEffect(() => {
    const handleLangChange = () => {
      const saved = localStorage.getItem('language');
      if (saved && saved !== currentLang) {
        setCurrentLang(saved);
      }
    };
    window.addEventListener('languageChanged', handleLangChange);
    return () => window.removeEventListener('languageChanged', handleLangChange);
  }, [currentLang]);

  // Click outside listener to close dropdown
  useEffect(() => {
    const clickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  const selectLanguage = (code) => {
    setCurrentLang(code);
    localStorage.setItem('language', code);
    setIsOpen(false);
    // Dispatch standard custom event to inform page-level components
    window.dispatchEvent(new Event('languageChanged'));
  };

  const activeLabel = LANGUAGES.find(l => l.code === currentLang)?.label || 'English';

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown Button Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3.5 py-2 rounded-xl bg-[#111827]/80 hover:bg-[#111827] border border-white/[0.08] hover:border-[#22C55E]/30 text-xs text-[#F9FAFB] font-medium transition-all duration-300 flex items-center gap-2 shadow-sm cursor-pointer hover:shadow-[0_0_15px_rgba(34,197,94,0.1)] focus:outline-none"
      >
        <FiGlobe className="text-[#22C55E] text-sm" />
        <span className="truncate max-w-[90px]">{activeLabel}</span>
      </button>

      {/* Dropdown Options List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-48 rounded-xl border border-white/[0.08] bg-[#0f172a] shadow-2xl backdrop-blur-xl z-50 overflow-hidden py-1.5"
            style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
          >
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  onClick={() => selectLanguage(lang.code)}
                  className={`w-full px-4 py-2 text-left text-xs font-semibold flex items-center justify-between transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#22C55E]/10 text-[#22C55E]'
                      : 'text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/[0.03]'
                  }`}
                >
                  <span>{lang.label}</span>
                  {isSelected && <FiCheck className="text-[#22C55E] text-xs" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
