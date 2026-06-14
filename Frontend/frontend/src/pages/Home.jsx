import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import translations from '../locales';
import {
  FiCpu, FiDroplet, FiActivity, FiNavigation,
  FiGrid, FiShield, FiZap, FiTarget, FiEye,
  FiTrendingUp, FiCheckCircle, FiXCircle,
  FiArrowRight, FiPlay, FiStar, FiLayers,
  FiDatabase, FiMap, FiBarChart2, FiMonitor
} from 'react-icons/fi';
import {
  HiOutlineSparkles, HiOutlineCpuChip, HiOutlineSignal,
  HiOutlineBeaker, HiOutlineBugAnt, HiOutlineGlobeAlt,
  HiOutlineChartBar
} from 'react-icons/hi2';

/* ─── Animated Counter Hook ─── */
function useAnimatedCounter(target, duration = 2000, shouldAnimate = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldAnimate) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, shouldAnimate]);
  return count;
}

/* ─── Floating Particles Component ─── */
function FloatingParticles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0
              ? 'rgba(34, 197, 94, 0.4)'
              : p.id % 3 === 1
                ? 'rgba(6, 182, 212, 0.3)'
                : 'rgba(255, 255, 255, 0.15)',
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 20, 0],
            opacity: [0.2, 0.8, 0.3, 0.7, 0.2],
            scale: [1, 1.5, 0.8, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Grid Background Overlay ─── */
function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
  );
}

/* ─── Section Wrapper ─── */
function Section({ children, className = '', id }) {
  return (
    <section id={id} className={`relative px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </section>
  );
}

/* ─── Fade-in-up wrapper ─── */
function FadeInUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Rover Illustration Placeholder ─── */
function RoverIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center">
      {/* Outer glow rings */}
      <motion.div
        className="absolute w-80 h-80 rounded-full border border-[#22C55E]/20"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full border border-[#06B6D4]/20"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Central rover body */}
      <div className="relative z-10">
        <motion.div
          className="w-48 h-48 rounded-2xl border border-[#22C55E]/30 bg-gradient-to-br from-[#111827] to-[#030712] flex items-center justify-center shadow-2xl"
          style={{ boxShadow: '0 0 60px rgba(34,197,94,0.15), 0 0 120px rgba(6,182,212,0.08)' }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto mb-3 w-12 h-12 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#06B6D4] flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <HiOutlineCpuChip className="text-white text-2xl" />
            </motion.div>
            <span className="text-[#F9FAFB] text-sm font-semibold tracking-wider uppercase">
              AI Rover
            </span>
            <div className="mt-2 flex items-center justify-center gap-1.5">
              <motion.div
                className="w-2 h-2 rounded-full bg-[#22C55E]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[#22C55E] text-xs font-medium">ACTIVE</span>
            </div>
          </div>
        </motion.div>

        {/* Orbiting elements */}
        {[
          { icon: <FiDroplet className="text-[#06B6D4] text-sm" />, angle: 0, radius: 120 },
          { icon: <FiActivity className="text-[#22C55E] text-sm" />, angle: 72, radius: 130 },
          { icon: <FiNavigation className="text-[#F9FAFB]/60 text-sm" />, angle: 144, radius: 115 },
          { icon: <FiEye className="text-[#22C55E] text-sm" />, angle: 216, radius: 125 },
          { icon: <FiDatabase className="text-[#06B6D4] text-sm" />, angle: 288, radius: 120 },
        ].map((item, i) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = Math.cos(rad) * item.radius;
          const y = Math.sin(rad) * item.radius;
          return (
            <motion.div
              key={i}
              className="absolute w-9 h-9 rounded-lg bg-[#111827]/80 border border-white/10 backdrop-blur-sm flex items-center justify-center"
              style={{ left: `calc(50% + ${x}px - 18px)`, top: `calc(50% + ${y}px - 18px)` }}
              animate={{
                y: [0, -6, 0],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
            />
          );
        })}
        {[
          { icon: <FiDroplet className="text-[#06B6D4] text-sm" />, angle: 0, radius: 120 },
          { icon: <FiActivity className="text-[#22C55E] text-sm" />, angle: 72, radius: 130 },
          { icon: <FiNavigation className="text-[#F9FAFB]/60 text-sm" />, angle: 144, radius: 115 },
          { icon: <FiEye className="text-[#22C55E] text-sm" />, angle: 216, radius: 125 },
          { icon: <FiDatabase className="text-[#06B6D4] text-sm" />, angle: 288, radius: 120 },
        ].map((item, i) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = Math.cos(rad) * item.radius;
          const y = Math.sin(rad) * item.radius;
          return (
            <motion.div
              key={`icon-${i}`}
              className="absolute z-10 flex items-center justify-center"
              style={{
                left: `calc(50% + ${x}px - 7px)`,
                top: `calc(50% + ${y}px - 7px)`,
                width: 14, height: 14,
              }}
              animate={{ y: [0, -6, 0], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
            >
              {item.icon}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   HOME COMPONENT
   ════════════════════════════════════════════════════════════════════════════ */

export default function Home() {
  const [currentLang, setCurrentLang] = useState(localStorage.getItem('language') || 'en');

  useEffect(() => {
    const handleLangChange = () => {
      setCurrentLang(localStorage.getItem('language') || 'en');
    };
    window.addEventListener('languageChanged', handleLangChange);
    return () => window.removeEventListener('languageChanged', handleLangChange);
  }, []);

  const t = translations[currentLang] || translations.en;

  /* ── Animated counters for Impact section ── */
  const metricsRef = useRef(null);
  const metricsInView = useInView(metricsRef, { once: true, margin: '-100px' });
  const waterCount = useAnimatedCounter(40, 2000, metricsInView);
  const fertCount = useAnimatedCounter(30, 2000, metricsInView);
  const laborCount = useAnimatedCounter(60, 2200, metricsInView);

  /* ── Hero stat data ── */
  const heroStats = [
    { value: '95%', label: 'Soil Analysis Accuracy' },
    { value: '40%', label: 'Water Savings' },
    { value: '30%', label: 'Fertilizer Reduction' },
    { value: '24/7', label: 'Field Monitoring' },
  ];

  /* ── Problem vs Solution data ── */
  const traditionalFarming = [
    'Manual soil testing',
    'Water wastage',
    'Excess fertilizer usage',
    'High labor dependency',
    'Limited monitoring',
  ];
  const aiPrecisionFarming = [
    'Real-time soil analysis',
    'Smart irrigation',
    'Precision fertilizer management',
    'Autonomous monitoring',
    'AI recommendations',
  ];

  /* ── Rover Process Steps ── */
  const roverSteps = [
    { icon: <HiOutlineSignal className="text-2xl" />, title: 'Scan Soil', desc: 'Multi-spectral sensors probe soil composition in real-time' },
    { icon: <FiDatabase className="text-2xl" />, title: 'Analyze Data', desc: 'Raw sensor data processed through edge computing pipeline' },
    { icon: <HiOutlineCpuChip className="text-2xl" />, title: 'AI Prediction', desc: 'Deep learning models generate actionable predictions' },
    { icon: <FiCpu className="text-2xl" />, title: 'Decision Engine', desc: 'Autonomous decision-making based on multi-factor analysis' },
    { icon: <FiZap className="text-2xl" />, title: 'Precision Action', desc: 'Targeted intervention with millimeter-level accuracy' },
  ];

  /* ── AI Capabilities ── */
  const capabilities = [
    {
      icon: <HiOutlineBeaker className="text-3xl" />,
      title: 'Soil Analysis',
      desc: 'Multi-spectral sensors analyze pH, moisture, nitrogen, phosphorus, and potassium levels with laboratory-grade precision.',
      color: '#22C55E',
    },
    {
      icon: <HiOutlineBugAnt className="text-3xl" />,
      title: 'Disease Detection',
      desc: 'Computer vision models trained on 500K+ images identify plant diseases, pest infestations, and nutrient deficiencies instantly.',
      color: '#06B6D4',
    },
    {
      icon: <FiDroplet className="text-3xl" />,
      title: 'Smart Irrigation',
      desc: 'AI-driven irrigation scheduling based on soil moisture, weather forecasts, and crop water requirements to minimize waste.',
      color: '#3B82F6',
    },
    {
      icon: <FiTarget className="text-3xl" />,
      title: 'Precision Fertilization',
      desc: 'Variable-rate application delivers exact nutrients where needed, reducing waste and environmental impact by up to 40%.',
      color: '#8B5CF6',
    },
    {
      icon: <FiNavigation className="text-3xl" />,
      title: 'GPS Navigation',
      desc: 'RTK-GPS with centimeter-level accuracy enables autonomous path planning across complex field geometries.',
      color: '#F59E0B',
    },
    {
      icon: <FiBarChart2 className="text-3xl" />,
      title: 'Farm Intelligence Dashboard',
      desc: 'Unified command center with real-time analytics, predictive insights, and historical trend analysis.',
      color: '#EC4899',
    },
  ];

  /* ── Future Vision Phases ── */
  const futurePhases = [
    {
      phase: 'Phase 1',
      title: 'Autonomous Rover',
      desc: 'Self-navigating rover with real-time soil analysis and precision intervention capabilities.',
      status: 'Active',
    },
    {
      phase: 'Phase 2',
      title: 'Disease Detection AI',
      desc: 'Advanced computer vision for instant plant pathology diagnosis and treatment recommendations.',
      status: 'In Development',
    },
    {
      phase: 'Phase 3',
      title: 'Smart Farm Mapping',
      desc: 'Complete 3D terrain mapping with zone-based management and variable-rate application zones.',
      status: 'Planned',
    },
    {
      phase: 'Phase 4',
      title: 'Multi-Rover Collaboration',
      desc: 'Coordinated fleet operations with swarm intelligence for large-scale agricultural operations.',
      status: 'Research',
    },
    {
      phase: 'Phase 5',
      title: 'Fully Autonomous Farms',
      desc: 'End-to-end farm automation with zero human intervention from planting to harvesting.',
      status: 'Vision',
    },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-[#F9FAFB] overflow-x-hidden" style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 30%, rgba(6,182,212,0.06) 0%, transparent 60%)',
          }}
          animate={{
            background: [
              'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 30%, rgba(6,182,212,0.06) 0%, transparent 60%)',
              'radial-gradient(ellipse 80% 60% at 30% 60%, rgba(34,197,94,0.1) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 40%, rgba(6,182,212,0.08) 0%, transparent 60%)',
              'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 30%, rgba(6,182,212,0.06) 0%, transparent 60%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <GridOverlay />
        <FloatingParticles />

        <div className="relative z-10 max-w-7xl mx-auto w-full py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left content */}
            <div className="space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-sm font-medium backdrop-blur-sm">
                  <HiOutlineSparkles className="text-base" />
                  {t.home.heroBadge}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                {currentLang === 'en' ? (
                  <>
                    Autonomous{' '}
                    <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                      Intelligence
                    </span>{' '}
                    for Sustainable Farming
                  </>
                ) : (
                  t.home.heroTitle
                )}
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-lg sm:text-xl text-[#9CA3AF] max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                {t.home.heroDescription}
              </motion.p>

              {/* Buttons */}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                <Link
                  to="/technology"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:scale-[1.03]"
                >
                  {t.home.exploreTechnology}
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/disease-detection"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm text-[#F9FAFB] font-semibold text-sm transition-all duration-300 hover:bg-white/10 hover:border-white/25 hover:scale-[1.03]"
                >
                  <FiPlay className="text-[#06B6D4]" />
                  {t.home.tryDiseaseDetection}
                </Link>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {heroStats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="relative p-4 rounded-xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                    whileHover={{
                      borderColor: 'rgba(34,197,94,0.3)',
                      backgroundColor: 'rgba(34,197,94,0.05)',
                      transition: { duration: 0.25 },
                    }}
                  >
                    <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#9CA3AF] mt-1 leading-snug">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="hidden lg:block"
            >
              <RoverIllustration />
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent z-10" />
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2 — PROBLEM VS SOLUTION
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="problem-solution" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <FadeInUp className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4] text-sm font-medium mb-6">
              Why Change?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              The Shift to{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Intelligent Agriculture
              </span>
            </h2>
          </FadeInUp>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Traditional Farming Card */}
            <FadeInUp delay={0.1}>
              <motion.div
                className="relative p-8 rounded-2xl border border-white/[0.06] bg-[#111827]/60 backdrop-blur-xl h-full"
                whileHover={{
                  borderColor: 'rgba(239,68,68,0.3)',
                  transition: { duration: 0.3 },
                }}
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <FiXCircle className="text-red-400 text-xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#F9FAFB]">Traditional Farming</h3>
                </div>
                <ul className="space-y-4">
                  {traditionalFarming.map((item, i) => (
                    <motion.li
                      key={item}
                      className="flex items-center gap-3 text-[#9CA3AF]"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      </div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2 text-red-400/80 text-sm">
                    <FiTrendingUp className="rotate-180" />
                    <span>Declining efficiency & sustainability</span>
                  </div>
                </div>
              </motion.div>
            </FadeInUp>

            {/* AI Precision Farming Card */}
            <FadeInUp delay={0.2}>
              <motion.div
                className="relative p-8 rounded-2xl border border-white/[0.06] bg-[#111827]/60 backdrop-blur-xl h-full"
                whileHover={{
                  borderColor: 'rgba(34,197,94,0.3)',
                  transition: { duration: 0.3 },
                }}
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#22C55E]/40 to-transparent" />
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center">
                    <FiCheckCircle className="text-[#22C55E] text-xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#F9FAFB]">AI Precision Farming</h3>
                </div>
                <ul className="space-y-4">
                  {aiPrecisionFarming.map((item, i) => (
                    <motion.li
                      key={item}
                      className="flex items-center gap-3 text-[#9CA3AF]"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + i * 0.08 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                      </div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2 text-[#22C55E]/80 text-sm">
                    <FiTrendingUp />
                    <span>Maximized yield & sustainability</span>
                  </div>
                </div>
              </motion.div>
            </FadeInUp>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3 — HOW THE ROVER WORKS
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="how-it-works" className="py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeInUp className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-sm font-medium mb-6">
              Under the Hood
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              How the Rover{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Thinks and Acts
              </span>
            </h2>
          </FadeInUp>

          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block relative">
            {/* Connecting line */}
            <div className="absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-[#22C55E]/0 via-[#22C55E]/30 to-[#06B6D4]/0 z-0" />
            <motion.div
              className="absolute top-16 left-[10%] h-px bg-gradient-to-r from-[#22C55E] to-[#06B6D4] z-0"
              initial={{ width: 0 }}
              whileInView={{ width: '80%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            />

            <div className="grid grid-cols-5 gap-4 relative z-10">
              {roverSteps.map((step, i) => (
                <FadeInUp key={step.title} delay={0.15 * i} className="flex flex-col items-center text-center">
                  <motion.div
                    className="w-14 h-14 rounded-2xl border border-white/10 bg-[#111827] flex items-center justify-center text-[#22C55E] mb-6 relative"
                    whileHover={{
                      borderColor: 'rgba(34,197,94,0.5)',
                      boxShadow: '0 0 25px rgba(34,197,94,0.15)',
                      scale: 1.1,
                      transition: { duration: 0.25 },
                    }}
                  >
                    {step.icon}
                    {/* Step number badge */}
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-r from-[#22C55E] to-[#06B6D4] text-white text-[10px] font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                  </motion.div>
                  {/* Connector dot on the line */}
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] border-2 border-[#030712] -mt-3 mb-4 relative z-10 hidden" />
                  <h4 className="text-[#F9FAFB] font-semibold text-base mb-2">{step.title}</h4>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">{step.desc}</p>
                </FadeInUp>
              ))}
            </div>
          </div>

          {/* Mobile vertical timeline */}
          <div className="lg:hidden relative pl-8">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#22C55E]/40 via-[#06B6D4]/30 to-transparent" />
            <div className="space-y-10">
              {roverSteps.map((step, i) => (
                <FadeInUp key={step.title} delay={0.1 * i} className="relative">
                  <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-[#030712]" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl border border-white/10 bg-[#111827] flex items-center justify-center text-[#22C55E] flex-shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <span className="text-[#06B6D4] text-xs font-mono font-semibold uppercase tracking-wider">Step {i + 1}</span>
                      <h4 className="text-[#F9FAFB] font-semibold text-lg mt-1">{step.title}</h4>
                      <p className="text-[#9CA3AF] text-sm mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4 — CORE AI CAPABILITIES
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="technology" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <FadeInUp className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4] text-sm font-medium mb-6">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Powered by{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Advanced AI
              </span>
            </h2>
            <p className="text-[#9CA3AF] text-lg mt-4 max-w-2xl mx-auto">
              Six core intelligence modules working in harmony to transform every aspect of agricultural operations.
            </p>
          </FadeInUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, i) => (
              <FadeInUp key={cap.title} delay={0.08 * i}>
                <motion.div
                  className="group relative p-7 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl h-full overflow-hidden cursor-default"
                  whileHover={{
                    borderColor: `${cap.color}40`,
                    y: -4,
                    transition: { duration: 0.3 },
                  }}
                >
                  {/* Corner glow on hover */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                    style={{ background: `radial-gradient(circle, ${cap.color}15 0%, transparent 70%)` }}
                  />

                  <div
                    className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 border transition-colors duration-300"
                    style={{
                      backgroundColor: `${cap.color}10`,
                      borderColor: `${cap.color}25`,
                      color: cap.color,
                    }}
                  >
                    {cap.icon}
                  </div>
                  <h3 className="text-[#F9FAFB] font-semibold text-lg mb-3 relative">{cap.title}</h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed relative">{cap.desc}</p>

                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 w-0 h-px group-hover:w-full transition-all duration-500"
                    style={{ background: `linear-gradient(to right, transparent, ${cap.color}50, transparent)` }}
                  />
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 5 — IMPACT METRICS
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="impact" className="py-24 lg:py-32 relative">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#22C55E]/5 to-[#06B6D4]/5 blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10" ref={metricsRef}>
          <FadeInUp className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-sm font-medium mb-6">
              Proven Impact
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Measurable{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Results
              </span>
            </h2>
          </FadeInUp>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: waterCount, suffix: '%', label: 'Water Saved', color: '#06B6D4', icon: <FiDroplet /> },
              { value: fertCount, suffix: '%', label: 'Fertilizer Saved', color: '#22C55E', icon: <HiOutlineBeaker /> },
              { value: laborCount, suffix: '%', label: 'Reduced Manual Labor', color: '#8B5CF6', icon: <FiActivity /> },
              { value: '3', suffix: 'X', label: 'Faster Monitoring', color: '#F59E0B', icon: <FiZap />, isStatic: true },
            ].map((metric, i) => (
              <FadeInUp key={metric.label} delay={0.1 * i}>
                <motion.div
                  className="relative p-8 rounded-2xl border border-white/[0.06] bg-[#111827]/50 backdrop-blur-xl text-center overflow-hidden"
                  whileHover={{
                    borderColor: `${metric.color}40`,
                    y: -4,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-px"
                    style={{ background: `linear-gradient(to right, transparent, ${metric.color}40, transparent)` }}
                  />
                  <div
                    className="w-10 h-10 rounded-xl mx-auto mb-4 flex items-center justify-center text-lg border"
                    style={{
                      backgroundColor: `${metric.color}10`,
                      borderColor: `${metric.color}20`,
                      color: metric.color,
                    }}
                  >
                    {metric.icon}
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: metric.color }}>
                    {metric.isStatic ? metric.value : metric.value}
                    <span className="text-2xl sm:text-3xl">{metric.suffix}</span>
                  </div>
                  <div className="text-[#9CA3AF] text-sm font-medium">{metric.label}</div>
                </motion.div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 6 — FUTURE VISION
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="vision" className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto">
          <FadeInUp className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4] text-sm font-medium mb-6">
              Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Building the{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Future of Farming
              </span>
            </h2>
          </FadeInUp>

          {/* Vertical Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#22C55E]/40 via-[#06B6D4]/30 to-transparent" />

            <div className="space-y-8">
              {futurePhases.map((phase, i) => {
                const statusColors = {
                  Active: { bg: 'bg-[#22C55E]/10', text: 'text-[#22C55E]', border: 'border-[#22C55E]/30', dot: 'bg-[#22C55E]' },
                  'In Development': { bg: 'bg-[#06B6D4]/10', text: 'text-[#06B6D4]', border: 'border-[#06B6D4]/30', dot: 'bg-[#06B6D4]' },
                  Planned: { bg: 'bg-[#8B5CF6]/10', text: 'text-[#8B5CF6]', border: 'border-[#8B5CF6]/30', dot: 'bg-[#8B5CF6]' },
                  Research: { bg: 'bg-[#F59E0B]/10', text: 'text-[#F59E0B]', border: 'border-[#F59E0B]/30', dot: 'bg-[#F59E0B]' },
                  Vision: { bg: 'bg-[#EC4899]/10', text: 'text-[#EC4899]', border: 'border-[#EC4899]/30', dot: 'bg-[#EC4899]' },
                };
                const colors = statusColors[phase.status];

                return (
                  <FadeInUp key={phase.phase} delay={0.1 * i}>
                    <motion.div
                      className="relative pl-16 sm:pl-20"
                      whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    >
                      {/* Timeline node */}
                      <div className="absolute left-[17px] sm:left-[25px] top-6">
                        <div className={`w-4 h-4 rounded-full ${colors.dot} border-4 border-[#030712]`} />
                        {i === 0 && (
                          <motion.div
                            className={`absolute inset-0 rounded-full ${colors.dot}`}
                            animate={{ scale: [1, 2.5, 1], opacity: [0.6, 0, 0.6] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>

                      <div className="p-6 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                          <div>
                            <span className="text-[#06B6D4] text-xs font-mono font-semibold uppercase tracking-wider">
                              {phase.phase}
                            </span>
                            <h3 className="text-[#F9FAFB] font-semibold text-lg mt-0.5">{phase.title}</h3>
                          </div>
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border} self-start`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                            {phase.status}
                          </span>
                        </div>
                        <p className="text-[#9CA3AF] text-sm leading-relaxed">{phase.desc}</p>
                      </div>
                    </motion.div>
                  </FadeInUp>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 7 — FINAL CTA
          ═══════════════════════════════════════════════════════════════ */}
      <Section id="cta" className="py-24 lg:py-40 relative overflow-hidden">
        {/* Large gradient glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[800px] h-[500px] rounded-full bg-gradient-to-r from-[#22C55E]/10 via-[#06B6D4]/8 to-[#8B5CF6]/5 blur-[100px]" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#22C55E]/5 blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-[#06B6D4]/5 blur-[80px]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeInUp>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-sm font-medium mb-8"
              animate={{ boxShadow: ['0 0 0px rgba(34,197,94,0)', '0 0 20px rgba(34,197,94,0.15)', '0 0 0px rgba(34,197,94,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <HiOutlineSparkles />
              Start Your Journey
            </motion.div>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]">
              The Future of Farming{' '}
              <span className="bg-gradient-to-r from-[#22C55E] via-[#06B6D4] to-[#22C55E] bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-shift_4s_ease-in-out_infinite]">
                Starts Today
              </span>
            </h2>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <p className="text-lg sm:text-xl text-[#9CA3AF] mt-6 max-w-2xl mx-auto leading-relaxed">
              Combining Artificial Intelligence, IoT, and Robotics to build sustainable agriculture for the next generation.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <a
                href="#technology"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:scale-[1.03]"
              >
                Explore Technology
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm text-[#F9FAFB] font-semibold transition-all duration-300 hover:bg-white/10 hover:border-white/25 hover:scale-[1.03]"
              >
                <FiPlay className="text-[#06B6D4]" />
                Try Live Demo
              </a>
            </div>
          </FadeInUp>

          {/* Decorative bottom line */}
          <FadeInUp delay={0.4}>
            <div className="mt-20 flex items-center justify-center gap-3 text-[#9CA3AF]/50 text-sm">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#22C55E]/30" />
              <span>AI Precision Agriculture Rover</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#06B6D4]/30" />
            </div>
          </FadeInUp>
        </div>
      </Section>

      {/* Spacer at bottom */}
      <div className="h-8" />

      {/* Global keyframe for gradient animation */}
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
}
