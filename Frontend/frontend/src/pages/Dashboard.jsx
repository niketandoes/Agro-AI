import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiActivity, FiDroplet, FiCpu, FiBattery, FiWifi, FiClock,
  FiMapPin, FiCheckCircle, FiAlertTriangle, FiAlertCircle,
  FiTrendingUp, FiTarget, FiZap, FiPlay, FiRefreshCw,
  FiMap, FiDownload, FiArrowRight, FiInfo, FiSliders,
  FiSun, FiX, FiCheck
} from 'react-icons/fi';
import { HiOutlineSparkles, HiOutlineCpuChip } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

/* ─── Animated Counter Component ─── */
function AnimatedCounter({ target, suffix = '', duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const end = parseInt(target, 10);
          if (end === 0) return;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) observer.unobserve(elementRef.current);
    };
  }, [target, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

/* ─── Glowing Particles Overlay ─── */
function GlowingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 12 + 8,
      color: i % 2 === 0 ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, background: p.color }}
          animate={{
            y: [0, -40, 10, -25, 0],
            x: [0, 15, -10, 20, 0],
            opacity: [0.1, 0.7, 0.2, 0.6, 0.1],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─── Grid Background ─── */
function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.02] z-0"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }}
    />
  );
}

/* ─── 3D Virtual Plant Component ─── */
function Plant3D({ healthState }) {
  const [rotate, setRotate] = useState({ x: -10, y: 45 });
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const startDrag = useRef({ x: 0, y: 0 });
  const currentRotate = useRef({ x: -10, y: 45 });

  // Handle drag to rotate
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setAutoRotate(false);
    startDrag.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startDrag.current.x;
    const dy = e.clientY - startDrag.current.y;
    setRotate({
      x: Math.max(-30, Math.min(30, currentRotate.current.x - dy * 0.5)),
      y: currentRotate.current.y + dx * 0.5
    });
  };

  useEffect(() => {
    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        currentRotate.current = rotate;
      }
    };
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, [isDragging, rotate]);

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setAutoRotate(false);
      startDrag.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startDrag.current.x;
    const dy = e.touches[0].clientY - startDrag.current.y;
    setRotate({
      x: Math.max(-30, Math.min(30, currentRotate.current.x - dy * 0.5)),
      y: currentRotate.current.y + dx * 0.5
    });
  };

  // Auto rotate loop
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    let animId;
    const update = () => {
      setRotate(prev => ({ ...prev, y: (prev.y + 0.4) % 360 }));
      animId = requestAnimationFrame(update);
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [autoRotate, isDragging]);

  // Get color schemes based on plant health state
  const visualConfig = useMemo(() => {
    switch (healthState) {
      case 'diseased':
        return {
          stemColor: 'from-amber-800 to-yellow-700',
          leafColor: 'rgba(180, 140, 50, 0.85)',
          leafStroke: 'rgba(230, 200, 80, 0.7)',
          droopAngle: 40,
          scale: 0.9,
          particles: ['rgba(245,158,11,0.3)', 'rgba(239,68,68,0.2)'],
          label: 'Infected / Early Blight Alert',
          labelColor: 'text-red-400',
          desc: 'Withered structure. Fungal leaf spots simulated.',
          growthStyle: { rotateZ: 8 }
        };
      case 'dry':
        return {
          stemColor: 'from-blue-900 via-[#1e293b] to-slate-700',
          leafColor: 'rgba(100, 130, 130, 0.75)',
          leafStroke: 'rgba(140, 170, 180, 0.5)',
          droopAngle: 50,
          scale: 0.85,
          particles: ['rgba(148,163,184,0.15)', 'rgba(59,130,246,0.1)'],
          label: 'Dehydrated / Needs Water',
          labelColor: 'text-cyan-400',
          desc: 'Severely drooped and curled foliage due to water stress.',
          growthStyle: { rotateZ: -5 }
        };
      case 'nutrient-deficient':
        return {
          stemColor: 'from-yellow-700 to-green-800',
          leafColor: 'rgba(190, 210, 80, 0.85)',
          leafStroke: 'rgba(220, 240, 120, 0.6)',
          droopAngle: 15,
          scale: 0.95,
          particles: ['rgba(234,179,8,0.25)', 'rgba(34,197,94,0.15)'],
          label: 'Chlorosis / Nitrogen Deficient',
          labelColor: 'text-yellow-400',
          desc: 'Loss of green pigments, stunted development in leaves.',
          growthStyle: { rotateZ: 3 }
        };
      case 'healthy':
      default:
        return {
          stemColor: 'from-green-600 to-emerald-500',
          leafColor: 'rgba(34, 197, 94, 0.85)',
          leafStroke: 'rgba(52, 211, 153, 0.9)',
          droopAngle: -10, // Pointing upwards
          scale: 1.05,
          particles: ['rgba(34,197,94,0.4)', 'rgba(16,185,129,0.3)'],
          label: 'Healthy & Vigorous',
          labelColor: 'text-green-400',
          desc: 'Optimal turgor pressure. Normal chlorophyll biosynthesis.',
          growthStyle: { rotateZ: 0 }
        };
    }
  }, [healthState]);

  // Sway animation for organic feel
  const [sway, setSway] = useState(0);
  useEffect(() => {
    let tick = 0;
    const interval = setInterval(() => {
      tick += 0.05;
      setSway(Math.sin(tick) * 2.5);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-3">
        <div>
          <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Visual Twin</span>
          <h3 className="text-base font-semibold text-[#F9FAFB]">AI Plant Digital Twin</h3>
        </div>
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all duration-300 flex items-center gap-1.5 ${
            autoRotate
              ? 'bg-[#22C55E]/10 border-[#22C55E]/30 text-[#22C55E]'
              : 'bg-white/5 border-white/10 text-[#9CA3AF]'
          }`}
        >
          <FiRefreshCw className={`w-3 h-3 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
          {autoRotate ? 'Auto Rotating' : 'Rotate Paused'}
        </button>
      </div>

      {/* Main Canvas Box */}
      <div
        className="w-full h-72 relative flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        style={{ perspective: 1000 }}
      >
        {/* Background Radial Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 rounded-full bg-gradient-to-r from-[#22C55E]/10 to-[#06B6D4]/5 blur-[60px]" />
        </div>

        {/* 3D Container */}
        <div
          className="w-48 h-64 relative flex items-end justify-center"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
            transformStyle: 'preserve-3d',
            transition: isDragging ? 'none' : 'transform 0.15s ease-out',
            transformOrigin: 'bottom center',
          }}
        >
          {/* Virtual Soil Bed */}
          <div
            className="absolute rounded-full border border-white/10 bg-[#0f172a]"
            style={{
              width: 140,
              height: 140,
              transform: 'rotateX(90deg) translateY(0px)',
              transformStyle: 'preserve-3d',
              bottom: -40,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              background: 'radial-gradient(circle, #2d1e18 30%, #0f172a 80%)'
            }}
          >
            {/* Inner rim */}
            <div className="absolute inset-2 rounded-full border border-white/5 bg-[#1e293b]/50" />
          </div>

          {/* Plant Core (Stem + Leaves) */}
          <div
            className="relative w-2 h-44 flex flex-col justify-end items-center"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateZ(${sway + (visualConfig.growthStyle.rotateZ || 0)}deg)`,
              transformOrigin: 'bottom center',
              scale: visualConfig.scale,
              transition: 'scale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            {/* Stem */}
            <div
              className={`w-1.5 h-40 rounded-full bg-gradient-to-t ${visualConfig.stemColor}`}
              style={{
                boxShadow: '0 0 10px rgba(34, 197, 94, 0.2)',
                transformStyle: 'preserve-3d'
              }}
            />

            {/* Leaves in 3D Space */}
            {[
              { y: 35, ry: 0, scale: 0.8 },
              { y: 65, ry: 120, scale: 0.95 },
              { y: 95, ry: 240, scale: 1.1 },
              { y: 125, ry: 60, scale: 1.05 },
              { y: 155, ry: 180, scale: 0.9 },
              { y: 180, ry: 300, scale: 0.7 }
            ].map((leaf, index) => {
              // Calculate custom pitch based on health configuration
              const leafPitch = visualConfig.droopAngle + (index % 2 === 0 ? 5 : -5);

              return (
                <div
                  key={index}
                  className="absolute"
                  style={{
                    bottom: leaf.y,
                    transform: `rotateY(${leaf.ry}deg)`,
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'left center'
                  }}
                >
                  <div
                    style={{
                      transform: `rotateX(${leafPitch}deg)`,
                      transformOrigin: 'left center',
                      transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                      scale: leaf.scale
                    }}
                  >
                    {/* SVG Leaf design */}
                    <svg
                      width="50"
                      height="24"
                      viewBox="0 0 50 24"
                      className="origin-left transform -translate-y-1/2 ml-1"
                      style={{
                        filter: healthState === 'diseased' ? 'drop-shadow(0 0 2px rgba(220,150,50,0.3))' : 'drop-shadow(0 0 4px rgba(34,197,94,0.15))'
                      }}
                    >
                      <path
                        d="M0,12 C15,-3 40,-2 50,12 C40,26 15,27 0,12 Z"
                        fill={visualConfig.leafColor}
                        stroke={visualConfig.leafStroke}
                        strokeWidth="1.5"
                      />
                      {/* Leaf vein */}
                      <path
                        d="M0,12 Q25,12 47,12"
                        fill="none"
                        stroke={healthState === 'diseased' ? 'rgba(100,50,20,0.3)' : 'rgba(255,255,255,0.3)'}
                        strokeWidth="1"
                      />
                      {/* Fungal spots for diseased status */}
                      {healthState === 'diseased' && (
                        <>
                          <circle cx="20" cy="8" r="1.5" fill="#5c3f15" opacity="0.8" />
                          <circle cx="32" cy="14" r="2.5" fill="#4d3209" opacity="0.8" />
                          <circle cx="34" cy="15" r="1.5" fill="#eab308" opacity="0.5" />
                          <circle cx="12" cy="15" r="1.2" fill="#5c3f15" opacity="0.8" />
                        </>
                      )}
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Swipe instructions overlay */}
        <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none">
          <span className="text-[10px] text-[#9CA3AF]/60 bg-[#111827]/60 px-2.5 py-1 rounded-full border border-white/5 backdrop-blur-sm">
            Drag to Rotate Digital Twin
          </span>
        </div>
      </div>

      {/* Health Info Block */}
      <div className="w-full mt-4 p-3.5 rounded-xl border border-white/[0.05] bg-white/[0.02] flex items-start gap-3">
        <div className="mt-0.5">
          {healthState === 'healthy' && <div className="w-3.5 h-3.5 rounded-full bg-[#22C55E] flex items-center justify-center text-[10px] text-white font-bold"><FiCheck className="w-2.5 h-2.5" /></div>}
          {healthState === 'dry' && <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] text-white font-bold">!</div>}
          {healthState === 'nutrient-deficient' && <div className="w-3.5 h-3.5 rounded-full bg-yellow-500 flex items-center justify-center text-[10px] text-white font-bold">!</div>}
          {healthState === 'diseased' && <div className="w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center text-[10px] text-white font-bold">!</div>}
        </div>
        <div>
          <span className={`text-xs font-semibold block ${visualConfig.labelColor}`}>{visualConfig.label}</span>
          <p className="text-xs text-[#9CA3AF] mt-0.5 leading-snug">{visualConfig.desc}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Dashboard Page ─── */
export default function Dashboard() {
  const [selectedZoneId, setSelectedZoneId] = useState(null);

  // Initial zone configuration
  const zones = useMemo(() => [
    {
      id: 'A',
      name: 'Zone A',
      desc: 'North Meadow',
      status: 'Healthy',
      colorClass: 'bg-green-500 border-green-400 text-green-200 shadow-green-500/20',
      textColor: 'text-green-400',
      badgeColor: 'bg-green-500/10 border-green-500/30 text-green-400',
      moisture: '68%',
      pH: '6.8',
      nitrogen: 'Optimal',
      diseaseRisk: 'Low (1%)',
      recommendedAction: 'No Action Needed. Conditions are stable.',
      crop: 'Fresh Tomato',
      healthState: 'healthy'
    },
    {
      id: 'B',
      name: 'Zone B',
      desc: 'East Slopes',
      status: 'Irrigation Required',
      colorClass: 'bg-blue-500 border-blue-400 text-blue-200 shadow-blue-500/20 animate-pulse',
      textColor: 'text-blue-400',
      badgeColor: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
      moisture: '30%',
      pH: '6.5',
      nitrogen: 'Optimal',
      diseaseRisk: 'Low (2%)',
      recommendedAction: 'Soil moisture has fallen below 35%. Start drip irrigation immediately.',
      crop: 'Thirsty Tomato',
      healthState: 'dry'
    },
    {
      id: 'C',
      name: 'Zone C',
      desc: 'Center Basin',
      status: 'Healthy',
      colorClass: 'bg-green-500 border-green-400 text-green-200 shadow-green-500/20',
      textColor: 'text-green-400',
      badgeColor: 'bg-green-500/10 border-green-500/30 text-green-400',
      moisture: '65%',
      pH: '6.6',
      nitrogen: 'Optimal',
      diseaseRisk: 'Low (1%)',
      recommendedAction: 'Rover is currently active in this zone scanning soil structure.',
      crop: 'Fresh Tomato',
      healthState: 'healthy'
    },
    {
      id: 'D',
      name: 'Zone D',
      desc: 'South Flats',
      status: 'Needs Attention',
      colorClass: 'bg-yellow-500 border-yellow-400 text-yellow-200 shadow-yellow-500/20',
      textColor: 'text-yellow-400',
      badgeColor: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
      moisture: '58%',
      pH: '6.0',
      nitrogen: 'Low',
      diseaseRisk: 'Low (4%)',
      recommendedAction: 'Nutrient levels are depleted. Schedule nitrogen fertilizer application.',
      crop: 'Nutrient-Starved Tomato',
      healthState: 'nutrient-deficient'
    },
    {
      id: 'E',
      name: 'Zone E',
      desc: 'West Orchard',
      status: 'Critical Alert',
      colorClass: 'bg-red-500 border-red-400 text-red-200 shadow-red-500/20 animate-bounce',
      textColor: 'text-red-400',
      badgeColor: 'bg-red-500/10 border-red-500/30 text-red-400',
      moisture: '64%',
      pH: '6.7',
      nitrogen: 'Optimal',
      diseaseRisk: 'High (96%)',
      recommendedAction: 'Unusual leaf spot patterns detected. Apply copper fungicide to prevent Early Blight spread.',
      crop: 'Blighted Tomato',
      healthState: 'diseased'
    },
    {
      id: 'F',
      name: 'Zone F',
      desc: 'Northwest Hill',
      status: 'Healthy',
      colorClass: 'bg-green-500 border-green-400 text-green-200 shadow-green-500/20',
      textColor: 'text-green-400',
      badgeColor: 'bg-green-500/10 border-green-500/30 text-green-400',
      moisture: '70%',
      pH: '6.9',
      nitrogen: 'Optimal',
      diseaseRisk: 'Low (1%)',
      recommendedAction: 'No Action Needed. Crop growth is healthy and on schedule.',
      crop: 'Fresh Tomato',
      healthState: 'healthy'
    }
  ], []);

  // Currently focused zone (defaults to Zone C, the active rover zone, or user choice)
  const activeZone = useMemo(() => {
    return zones.find(z => z.id === selectedZoneId) || zones.find(z => z.id === 'C');
  }, [selectedZoneId, zones]);

  // Quick actions hooks (simulations)
  const [roverActionMessage, setRoverActionMessage] = useState(null);
  const triggerAction = (actionName) => {
    setRoverActionMessage(`Command Sent: ${actionName}...`);
    setTimeout(() => {
      setRoverActionMessage(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-[#F9FAFB] relative overflow-x-hidden font-sans pb-16 selection:bg-[#22C55E]/30 selection:text-white">
      {/* Dynamic Overlays */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.06)_0%,transparent_60%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.03)_0%,transparent_70%)] pointer-events-none" />
      <GridOverlay />
      <GlowingParticles />

      {/* ═══════════════════════════════════════════════════════════════
          PERSISTENT FLOATING HEADER NAVBAR
          ═══════════════════════════════════════════════════════════════ */}
      <header className="sticky top-4 left-0 right-0 z-40 max-w-7xl mx-auto px-4">
        <div className="w-full rounded-2xl border border-white/[0.08] bg-[#111827]/70 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-2xl shadow-black/40">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#06B6D4] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <HiOutlineCpuChip className="text-white text-xl" />
            </div>
            <div>
              <span className="text-[#F9FAFB] font-bold text-sm tracking-wider uppercase block">AgroAI Rover</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] inline-block relative">
                  <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-75" />
                </span>
                <span className="text-[10px] text-[#22C55E] font-medium tracking-wide">ROVER ONLINE</span>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#030712]/50 border border-white/5 rounded-xl p-1">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5 transition-all duration-200"
            >
              Home
            </Link>
            <Link
              to="/technology"
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5 transition-all duration-200"
            >
              Technology Showcase
            </Link>
            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] shadow-[0_0_15px_rgba(34,197,94,0.15)] transition-all duration-200"
            >
              Farmer Dashboard
            </Link>
          </nav>

          {/* User Profile / Info */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <span className="text-xs font-semibold block text-[#F9FAFB]">S. Patel</span>
              <span className="text-[10px] text-[#9CA3AF] block font-mono">Patel Farms - Zone C</span>
            </div>
            <div className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-[#22C55E] font-bold text-sm">
              SP
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 mt-8 relative z-10">
        
        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1 — WELCOME & HEALTH OVERVIEW
            ═══════════════════════════════════════════════════════════════ */}
        <section className="mb-8">
          <div className="w-full rounded-2xl border border-white/[0.06] bg-gradient-to-br from-[#111827]/80 to-[#030712]/80 backdrop-blur-xl p-6 relative overflow-hidden shadow-xl">
            {/* Soft decorative glow */}
            <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-[#22C55E]/5 to-transparent pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">👋</span>
                  <h1 className="text-3xl font-bold text-[#F9FAFB] tracking-tight">Good Morning, Farmer</h1>
                </div>
                <p className="text-[#9CA3AF] text-sm mt-1">Your farm is performing well today. 4 out of 6 zones are fully optimal.</p>
              </div>

              {/* Status Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 w-full md:w-auto">
                {[
                  { label: 'Farm Health', value: 'Healthy', icon: <FiCheckCircle className="text-emerald-400 text-lg" />, color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' },
                  { label: 'Water Status', value: 'Attention Needed', icon: <FiAlertTriangle className="text-amber-400 text-lg animate-bounce" />, color: 'border-amber-500/30 bg-amber-500/5 text-amber-400' },
                  { label: 'Disease Risk', value: 'Low Risk', icon: <FiAlertCircle className="text-emerald-400 text-lg" />, color: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' },
                  { label: 'Rover Status', value: 'Active Scanning', icon: <FiActivity className="text-cyan-400 text-lg animate-pulse" />, color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' }
                ].map((status, index) => (
                  <div
                    key={index}
                    className={`px-4 py-3 rounded-xl border flex items-center gap-3 min-w-[150px] shadow-sm backdrop-blur-md ${status.color}`}
                  >
                    <div className="p-1.5 rounded-lg bg-white/5 flex items-center justify-center">
                      {status.icon}
                    </div>
                    <div>
                      <span className="text-[10px] text-[#9CA3AF] uppercase block font-mono tracking-wider">{status.label}</span>
                      <span className="text-xs font-bold block mt-0.5">{status.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            DASHBOARD CONTENT GRID
            ═══════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT 8 COLUMNS: INTERACTIVE MAP, RECOMMENDATIONS, METRICS */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* SECTION 3 — INTERACTIVE FARM MAP (CENTERPIECE) */}
            <section className="relative">
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Field Operations</span>
                    <h2 className="text-xl font-bold text-[#F9FAFB]">Interactive Farm Map</h2>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5 text-green-400"><span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Healthy</span>
                    <span className="flex items-center gap-1.5 text-blue-400"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" /> Irrigating</span>
                    <span className="flex items-center gap-1.5 text-yellow-400"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> Warning</span>
                    <span className="flex items-center gap-1.5 text-red-400"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-bounce" /> Critical</span>
                  </div>
                </div>

                {/* Grid Map Layout */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-96 relative">
                  
                  {zones.map((zone) => {
                    const isSelected = selectedZoneId === zone.id || (selectedZoneId === null && zone.id === 'C');
                    return (
                      <motion.div
                        key={zone.id}
                        onClick={() => setSelectedZoneId(zone.id)}
                        className={`relative rounded-xl border cursor-pointer overflow-hidden p-5 flex flex-col justify-between transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#111827]/80 border-[#22C55E]/50 shadow-[0_0_25px_rgba(34,197,94,0.15)] ring-1 ring-[#22C55E]/30 scale-[1.02]'
                            : 'bg-white/5 border-white/[0.08] hover:bg-white/10 hover:border-white/20'
                        }`}
                        whileHover={{ scale: isSelected ? 1.02 : 1.01 }}
                      >
                        {/* Status Glow Border (Framer Motion dynamic glow) */}
                        <div className="absolute top-2 right-2 flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${zone.colorClass}`} />
                          <span className="text-[10px] text-[#9CA3AF] font-mono">{zone.id}</span>
                        </div>

                        {/* Visual Terrain representation */}
                        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-cover bg-center" style={{ backgroundImage: 'radial-gradient(#22c55e 1px, transparent 1px)' }} />

                        {/* Rover Location marker overlay */}
                        {zone.id === 'C' && (
                          <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-[9px] font-bold text-cyan-400 flex items-center gap-1 font-mono uppercase tracking-wider animate-pulse">
                            <FiActivity className="w-2.5 h-2.5" /> ROVER HERE
                          </div>
                        )}

                        <div>
                          <h3 className="text-lg font-bold text-[#F9FAFB] tracking-wide">{zone.name}</h3>
                          <span className="text-xs text-[#9CA3AF] font-medium">{zone.desc}</span>
                        </div>

                        <div className="mt-8 pt-3 border-t border-white/5 flex flex-col gap-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-[#9CA3AF]">Moisture:</span>
                            <span className="font-semibold text-[#F9FAFB]">{zone.moisture}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-[#9CA3AF]">Crop:</span>
                            <span className="font-mono text-[#F9FAFB] text-[10px] font-semibold">{zone.crop}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs mt-1">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${zone.badgeColor}`}>
                              {zone.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-[#9CA3AF] mt-4 flex items-center gap-1.5 justify-center">
                  <FiInfo className="text-green-400" /> Click a zone to inspect its soil parameters, crop health, and digital twin on the side.
                </p>
              </div>
            </section>

            {/* SECTION 2 — TODAY'S AI RECOMMENDATIONS */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-b from-[#22C55E]/5 to-transparent pointer-events-none rounded-full blur-2xl" />
                
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">AI Operations Center</span>
                    <h2 className="text-xl font-bold text-[#F9FAFB]">Today's Recommendations</h2>
                  </div>
                  <span className="px-3 py-1 rounded-full border border-[#22C55E]/20 bg-[#22C55E]/5 text-[10px] font-bold text-[#22C55E] tracking-wider uppercase flex items-center gap-1.5">
                    <HiOutlineSparkles className="text-sm" /> AI Precision Engine
                  </span>
                </div>

                {/* Recommendations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      zone: 'Zone B',
                      title: '🚰 Irrigate Zone B',
                      desc: 'Soil moisture has fallen below optimal levels (30% vs 50% target). Prolonged stress may impact yields.',
                      priority: 'High',
                      priorityColor: 'border-red-500/30 bg-red-500/5 text-red-400',
                      action: 'Start Drip Irrigation',
                      actionKey: 'drip_irrigation_b',
                      icon: <FiDroplet className="text-lg" />
                    },
                    {
                      zone: 'Zone D',
                      title: '🌱 Apply Nitrogen Fertilizer',
                      desc: 'Zone D shows signs of nitrogen nutrient deficiency. Pre-emptive micro-dose sprayer intervention suggested.',
                      priority: 'Medium',
                      priorityColor: 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400',
                      action: 'Schedule Fertilization',
                      actionKey: 'fertilize_d',
                      icon: <FiTarget className="text-lg" />
                    },
                    {
                      zone: 'Zone E',
                      title: '🔍 Disease Scan Recommended',
                      desc: 'Zone E shows unusual leaf patterns indicative of Early Blight. High confidence pathology scan requested.',
                      priority: 'Medium',
                      priorityColor: 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400',
                      action: 'Trigger Targeted Scan',
                      actionKey: 'disease_scan_e',
                      icon: <FiRefreshCw className="text-lg" />
                    },
                    {
                      zone: 'Zone A, C, F',
                      title: '✅ No Action Needed',
                      desc: 'Remaining zones are operating in fully optimal crop growth environments. Sensors show healthy turgor.',
                      priority: 'Stable',
                      priorityColor: 'border-green-500/30 bg-green-500/5 text-green-400',
                      action: 'Show System Status',
                      actionKey: 'system_status',
                      icon: <FiCheckCircle className="text-lg" />
                    }
                  ].map((rec, index) => (
                    <motion.div
                      key={index}
                      className="p-5 rounded-xl border border-white/[0.05] bg-[#111827]/40 flex flex-col justify-between hover:border-white/10 transition-all duration-300 group"
                      whileHover={{ y: -2 }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-2.5">
                          <span className={`px-2.5 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${rec.priorityColor}`}>
                            {rec.priority} Priority
                          </span>
                          <span className="text-[10px] font-mono text-[#9CA3AF]">{rec.zone}</span>
                        </div>
                        <h4 className="text-sm font-bold text-[#F9FAFB] flex items-center gap-1.5">{rec.title}</h4>
                        <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">{rec.desc}</p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between">
                        <button
                          onClick={() => triggerAction(rec.action)}
                          className="text-xs font-semibold text-[#22C55E] hover:text-[#06B6D4] flex items-center gap-1 transition-all duration-200"
                        >
                          {rec.action}
                          <FiArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Dynamic command status display */}
                <AnimatePresence>
                  {roverActionMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="absolute bottom-4 left-6 right-6 p-3 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/30 text-xs text-[#22C55E] flex items-center gap-2 shadow-2xl justify-center font-bold"
                    >
                      <FiActivity className="animate-spin text-sm" />
                      {roverActionMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* SECTION 7 — RESOURCE SAVINGS */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl">
                <div className="mb-5">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Environmental Impact</span>
                  <h2 className="text-xl font-bold text-[#F9FAFB]">Resource Savings & Yield Benefits</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Water Saved', value: '40', suffix: '%', desc: 'Precision Drip vs Overhead Sprinkling', color: 'from-[#06B6D4] to-cyan-500', icon: <FiDroplet className="text-cyan-400" /> },
                    { label: 'Fertilizer Saved', value: '30', suffix: '%', desc: 'NPK Nozzle Spot Dosing vs Broad Spraying', color: 'from-[#22C55E] to-emerald-500', icon: <FiTarget className="text-green-400" /> },
                    { label: 'Labor Reduced', value: '60', suffix: '%', desc: 'Autonomous Scouting vs Manual Patrols', color: 'from-purple-500 to-indigo-500', icon: <FiZap className="text-purple-400" /> },
                    { label: 'Est. Yield Increase', value: '25', suffix: '%', desc: 'Early Disease Prevention & Optimal NPK', color: 'from-amber-500 to-orange-500', icon: <FiTrendingUp className="text-amber-400" /> }
                  ].map((saving, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] flex flex-col justify-between hover:border-white/10 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider">{saving.label}</span>
                        <div className="p-1 rounded-md bg-white/5">{saving.icon}</div>
                      </div>
                      <div className="my-2">
                        <span className="text-3xl font-extrabold text-[#F9FAFB] tracking-tight">
                          <AnimatedCounter target={saving.value} suffix={saving.suffix} />
                        </span>
                      </div>
                      <span className="text-[10px] text-[#9CA3AF] leading-tight block mt-1 border-t border-white/5 pt-2">{saving.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>

          {/* RIGHT 4 COLUMNS: 3D PLANT TWIN, ROVER TELEMETRY, HEALTH METRICS, SIDE DRAWER */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* VIRTUAL PLANT DIGITAL TWIN (USER ADDED FEATURE) */}
            <section>
              <Plant3D healthState={activeZone.healthState} />
            </section>

            {/* SECTION 4 — ROVER STATUS */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Rover Telemetry</span>
                    <h2 className="text-lg font-bold text-[#F9FAFB]">Rover Status</h2>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute" />
                  </span>
                </div>

                {/* Pulse illustration box */}
                <div className="w-full h-32 rounded-xl bg-[#030712]/50 border border-white/5 flex items-center justify-center relative mb-4">
                  {/* Glowing Radar lines */}
                  <motion.div
                    className="absolute w-24 h-24 rounded-full border border-cyan-500/20"
                    animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute w-24 h-24 rounded-full border border-green-500/15"
                    animate={{ scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 4, delay: 1, repeat: Infinity, ease: 'easeOut' }}
                  />

                  {/* SVG Rover drawing */}
                  <svg width="60" height="50" viewBox="0 0 64 64" className="z-10 text-cyan-400 relative">
                    <motion.g
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {/* Antennas */}
                      <line x1="32" y1="20" x2="32" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="32" cy="6" r="2.5" className="fill-cyan-400 animate-pulse" />
                      
                      {/* Body */}
                      <rect x="16" y="20" width="32" height="18" rx="4" fill="#1e293b" stroke="currentColor" strokeWidth="2.5" />
                      
                      {/* Sensor Eye */}
                      <rect x="22" y="24" width="20" height="6" rx="1.5" fill="#0f172a" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="32" cy="27" r="2" fill="#ef4444" className="animate-ping" style={{ animationDuration: '1s' }} />
                      <circle cx="32" cy="27" r="1.5" fill="#ef4444" />
                      
                      {/* Wheel base */}
                      <line x1="12" y1="38" x2="52" y2="38" stroke="currentColor" strokeWidth="2.5" />
                      
                      {/* Rotating Wheels */}
                      {[15, 32, 49].map((wx) => (
                        <motion.circle
                          key={wx}
                          cx={wx}
                          cy="42"
                          r="5.5"
                          fill="#0f172a"
                          stroke="currentColor"
                          strokeWidth="2"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                      ))}
                    </motion.g>
                  </svg>
                </div>

                {/* Telemetry data list */}
                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">Current Task</span>
                    <span className="font-bold text-[#F9FAFB] block mt-0.5">Scanning Soil</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">Location</span>
                    <span className="font-bold text-[#F9FAFB] block mt-0.5">Zone C (Center)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">Battery</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">87%</span>
                    </div>
                    <FiBattery className="text-green-400 text-base" />
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">GPS Status</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">Connected</span>
                    </div>
                    <FiWifi className="text-cyan-400 text-base" />
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">Coverage Today</span>
                    <span className="font-bold text-[#F9FAFB] block mt-0.5">18 Acres</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[#9CA3AF] block font-mono text-[9px] uppercase tracking-wider">Remaining</span>
                      <span className="font-bold text-[#F9FAFB] block mt-0.5">2 Hours</span>
                    </div>
                    <FiClock className="text-slate-400 text-sm" />
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 5 — SOIL HEALTH SUMMARY */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                <div className="mb-4">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Composite Averages</span>
                  <h2 className="text-lg font-bold text-[#F9FAFB]">Soil Health Summary</h2>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {[
                    { label: 'Soil Moisture', value: '68%', status: 'Good', icon: <FiDroplet className="text-cyan-400" />, statusStyle: 'text-green-400' },
                    { label: 'pH Level', value: '6.8', status: 'Optimal', icon: <FiSliders className="text-green-400" />, statusStyle: 'text-green-400' },
                    { label: 'Nitrogen', value: 'Low', status: 'Attention', icon: <FiTarget className="text-amber-400" />, statusStyle: 'text-amber-400 animate-pulse' },
                    { label: 'Temperature', value: '29°C', status: 'Normal', icon: <FiSun className="text-orange-400" />, statusStyle: 'text-[#9CA3AF]' }
                  ].map((metric, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] text-[#9CA3AF] font-medium leading-none">{metric.label}</span>
                        <span className="text-xs">{metric.icon}</span>
                      </div>
                      <div className="my-1">
                        <span className="text-2xl font-bold text-[#F9FAFB] tracking-tight">{metric.value}</span>
                      </div>
                      <span className={`text-[10px] font-semibold ${metric.statusStyle}`}>{metric.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 6 — DISEASE ALERTS */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Plant Pathology Log</span>
                    <h2 className="text-lg font-bold text-[#F9FAFB]">Disease Alerts</h2>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                </div>

                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/[0.07] transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#F9FAFB]">Tomato Plant</span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">Zone E</span>
                  </div>

                  <div className="mt-3.5 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#9CA3AF]">Disease Detected:</span>
                      <span className="font-semibold text-red-400">Early Blight</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9CA3AF]">Confidence level:</span>
                      <span className="font-mono font-bold text-[#F9FAFB]">96%</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-white/5">
                      <span className="text-[#9CA3AF]">Treatment:</span>
                      <span className="font-semibold text-green-400">Copper Fungicide</span>
                    </div>
                  </div>

                  <Link
                    to="/disease-detection"
                    className="w-full mt-4 py-2.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-white font-semibold text-xs transition-all duration-300 block text-center border border-red-500/30"
                  >
                    View Full Analysis
                  </Link>
                </div>
              </div>
            </section>

            {/* SECTION 8 — WEEKLY FARM REPORT */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                <div className="mb-4">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Weekly Summary</span>
                  <h2 className="text-lg font-bold text-[#F9FAFB]">Weekly Farm Report</h2>
                </div>

                {/* Progress bars instead of charts */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#9CA3AF] font-medium">Healthy Zones (4/6)</span>
                      <span className="text-[#22C55E] font-bold">67%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-[#22C55E]"
                        initial={{ width: 0 }}
                        whileInView={{ width: '67%' }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#9CA3AF] font-medium">Attention Zones (1/6)</span>
                      <span className="text-amber-400 font-bold">17%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full bg-amber-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: '17%' }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-[#9CA3AF] font-medium">Critical Zones (1/6)</span>
                      <span className="text-red-400 font-bold">17%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full bg-red-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: '17%' }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 9 — QUICK ACTIONS */}
            <section>
              <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-5 shadow-xl">
                <div className="mb-4">
                  <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Rover Commands</span>
                  <h2 className="text-lg font-bold text-[#F9FAFB]">Quick Actions</h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => triggerAction('Start Soil Scan')}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs flex flex-col items-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
                  >
                    <FiPlay className="text-green-400 text-lg" />
                    <span>Start Soil Scan</span>
                  </button>
                  <button
                    onClick={() => triggerAction('Run Disease Detection')}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs flex flex-col items-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
                  >
                    <FiRefreshCw className="text-cyan-400 text-lg" />
                    <span>Run Disease AI</span>
                  </button>
                  <button
                    onClick={() => triggerAction('View Farm Map')}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs flex flex-col items-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
                  >
                    <FiMap className="text-purple-400 text-lg" />
                    <span>View Farm Map</span>
                  </button>
                  <button
                    onClick={() => triggerAction('Download Report')}
                    className="p-3 rounded-xl border border-white/10 bg-white/5 text-[#F9FAFB] font-semibold text-xs flex flex-col items-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]"
                  >
                    <FiDownload className="text-amber-400 text-lg" />
                    <span>Download Report</span>
                  </button>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3 SIDE DRAWER — ZONE DETAILS PANEL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedZoneId && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Dark Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedZoneId(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md h-full bg-[#0b0f19] border-l border-white/[0.08] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto z-10"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                  <div>
                    <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider">Sensor Node Inspection</span>
                    <h3 className="text-xl font-bold text-[#F9FAFB]">{activeZone.name} ({activeZone.desc})</h3>
                  </div>
                  <button
                    onClick={() => setSelectedZoneId(null)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#9CA3AF] hover:text-[#F9FAFB] transition-all"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                {/* Sub-header status badge */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl mb-6">
                  <span className="text-xs text-[#9CA3AF]">Overall Status:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${activeZone.badgeColor}`}>
                    {activeZone.status}
                  </span>
                </div>

                {/* 3D Plant Model Inside Drawer */}
                <div className="mb-6">
                  <Plant3D healthState={activeZone.healthState} />
                </div>

                {/* Soil Parameters List */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-xs font-mono font-bold text-[#9CA3AF] uppercase tracking-wider">Soil Chemistry & Pathology</h4>
                  
                  {[
                    { label: 'Soil Moisture', value: activeZone.moisture, status: activeZone.healthState === 'dry' ? 'Deficient' : 'Optimal', statusColor: activeZone.healthState === 'dry' ? 'text-cyan-400' : 'text-green-400' },
                    { label: 'pH Level', value: activeZone.pH, status: 'Neutral / Good', statusColor: 'text-green-400' },
                    { label: 'Nitrogen (N) Content', value: activeZone.nitrogen, status: activeZone.healthState === 'nutrient-deficient' ? 'Deficient' : 'Optimal', statusColor: activeZone.healthState === 'nutrient-deficient' ? 'text-amber-400' : 'text-green-400' },
                    { label: 'Fungal Pathogen Risk', value: activeZone.diseaseRisk, status: activeZone.healthState === 'diseased' ? 'Danger / Spots' : 'Negligible', statusColor: activeZone.healthState === 'diseased' ? 'text-red-400' : 'text-green-400' }
                  ].map((param, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01] flex justify-between items-center"
                    >
                      <div>
                        <span className="text-xs text-[#9CA3AF] block">{param.label}</span>
                        <span className={`text-[10px] font-semibold mt-0.5 block ${param.statusColor}`}>{param.status}</span>
                      </div>
                      <span className="text-lg font-bold text-[#F9FAFB]">{param.value}</span>
                    </div>
                  ))}
                </div>

                {/* Recommended action note */}
                <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 mb-8">
                  <span className="text-xs font-bold text-yellow-400 block mb-1">Recommended Intervention</span>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">{activeZone.recommendedAction}</p>
                </div>
              </div>

              {/* Action Button at bottom */}
              <div>
                <button
                  onClick={() => {
                    triggerAction(activeZone.recommendedAction);
                    setSelectedZoneId(null);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white text-sm font-semibold hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:scale-[1.01] transition-all duration-300"
                >
                  Apply Recommended Action
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
