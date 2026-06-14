import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import translations from '../locales';
import {
  FiCpu, FiDroplet, FiActivity, FiNavigation, FiWifi,
  FiZap, FiTarget, FiEye, FiDatabase, FiCloud,
  FiMonitor, FiSettings, FiRadio, FiLayers, FiBarChart2,
  FiThermometer, FiMapPin, FiBattery, FiCheckCircle,
  FiServer, FiGlobe, FiBox, FiStar, FiHexagon
} from 'react-icons/fi';
import {
  HiOutlineSparkles, HiOutlineCpuChip, HiOutlineSignal,
  HiOutlineBeaker, HiOutlineBugAnt, HiOutlineCamera,
  HiOutlineBoltSlash
} from 'react-icons/hi2';
import {
  SiPython, SiTensorflow, SiOpencv, SiFirebase, SiRaspberrypi
} from 'react-icons/si';

/* ═══════════════════════════════════════════════════════
   UTILITY HOOKS & HELPERS
   ═══════════════════════════════════════════════════════ */

function useAnimatedCounter(target, duration = 2000, shouldAnimate = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldAnimate) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, shouldAnimate]);
  return count;
}

function FadeInUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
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

/* ═══════════════════════════════════════════════════════
   BACKGROUND EFFECTS
   ═══════════════════════════════════════════════════════ */

function AnimatedGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04]"
      style={{
        backgroundImage: 'linear-gradient(rgba(34,197,94,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }}
    />
  );
}

function GlowingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 8,
      duration: Math.random() * 12 + 8,
      color: i % 3 === 0 ? 'rgba(34,197,94,0.5)' : i % 3 === 1 ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.15)',
    })), []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, background: p.color }}
          animate={{
            y: [0, -40, 15, -25, 0],
            x: [0, 20, -15, 25, 0],
            opacity: [0.1, 0.8, 0.2, 0.7, 0.1],
            scale: [1, 1.8, 0.6, 1.4, 1],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function RadarEffect() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, transparent 0deg, rgba(34,197,94,0.08) 30deg, transparent 60deg)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

function MovingGradients() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)' }}
        animate={{
          x: ['-10%', '60%', '30%', '-10%'],
          y: ['10%', '40%', '70%', '10%'],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)' }}
        animate={{
          x: ['70%', '20%', '50%', '70%'],
          y: ['60%', '20%', '50%', '60%'],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 1 — AI ROVER CORE (Orbital Interface)
   ═══════════════════════════════════════════════════════ */

function RoverCoreSection() {
  const [activeModule, setActiveModule] = useState(null);

  const modules = [
    { id: 0, title: 'Soil Sensor', icon: <HiOutlineBeaker className="text-xl" />, color: '#22C55E', desc: 'Multi-spectral soil composition analysis with real-time pH, moisture, and nutrient profiling at 0.01mm resolution.' },
    { id: 1, title: 'NPK Analyzer', icon: <FiActivity className="text-xl" />, color: '#06B6D4', desc: 'Precision nitrogen, phosphorus, and potassium quantification using advanced electrochemical sensor arrays.' },
    { id: 2, title: 'Disease Detection AI', icon: <HiOutlineBugAnt className="text-xl" />, color: '#8B5CF6', desc: 'Computer vision model trained on 500K+ images detecting 40+ plant diseases with 97% accuracy in <200ms.' },
    { id: 3, title: 'GPS Navigation', icon: <FiNavigation className="text-xl" />, color: '#F59E0B', desc: 'RTK-GPS with centimeter-level precision enabling autonomous path planning across complex field geometries.' },
    { id: 4, title: 'Smart Irrigation', icon: <FiDroplet className="text-xl" />, color: '#3B82F6', desc: 'AI-driven variable-rate irrigation scheduling based on soil moisture, weather forecasts, and crop water demand curves.' },
    { id: 5, title: 'Precision Sprayer', icon: <FiTarget className="text-xl" />, color: '#EC4899', desc: 'Targeted micro-dose application system with nozzle-level control reducing chemical usage by 40% while maintaining efficacy.' },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20">
      <RadarEffect />

      {/* Concentric rings */}
      {[280, 220, 160].map((size, i) => (
        <motion.div
          key={size}
          className="absolute rounded-full border"
          style={{
            width: size * 2, height: size * 2,
            borderColor: i === 0 ? 'rgba(34,197,94,0.08)' : i === 1 ? 'rgba(6,182,212,0.06)' : 'rgba(255,255,255,0.04)',
          }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 40 + i * 15, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
        {/* Central Core */}
        <motion.div
          className="mx-auto w-40 h-40 sm:w-48 sm:h-48 rounded-full border-2 border-[#22C55E]/30 bg-[#111827]/80 backdrop-blur-xl flex items-center justify-center relative"
          style={{ boxShadow: '0 0 80px rgba(34,197,94,0.12), 0 0 160px rgba(6,182,212,0.06), inset 0 0 40px rgba(34,197,94,0.05)' }}
          animate={{ boxShadow: ['0 0 80px rgba(34,197,94,0.12), 0 0 160px rgba(6,182,212,0.06)', '0 0 100px rgba(34,197,94,0.18), 0 0 200px rgba(6,182,212,0.1)', '0 0 80px rgba(34,197,94,0.12), 0 0 160px rgba(6,182,212,0.06)'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Inner ring pulse */}
          <motion.div
            className="absolute inset-2 rounded-full border border-[#22C55E]/20"
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="text-center z-10">
            <motion.div
              className="w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#06B6D4] flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <HiOutlineCpuChip className="text-white text-xl" />
            </motion.div>
            <div className="text-[#F9FAFB] text-xs sm:text-sm font-bold tracking-widest uppercase">AI Rover</div>
            <div className="text-[#F9FAFB] text-[10px] sm:text-xs font-bold tracking-widest uppercase opacity-60">Core</div>
            <div className="flex items-center justify-center gap-1 mt-1.5">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <span className="text-[#22C55E] text-[9px] sm:text-[10px] font-semibold tracking-wider">ACTIVE</span>
            </div>
          </div>
        </motion.div>

        {/* Orbiting Modules */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {modules.map((mod, i) => {
            const angle = (i * 60) - 90;
            const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 140 : 210;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const isActive = activeModule === mod.id;

            return (
              <motion.div
                key={mod.id}
                className="absolute pointer-events-auto cursor-pointer"
                style={{ left: `calc(50% + ${x}px - 28px)`, top: `calc(50% + ${y}px - 28px)` }}
                animate={{
                  y: [0, -6, 0, 4, 0],
                  scale: isActive ? 1.25 : 1,
                }}
                transition={{ y: { duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }, scale: { duration: 0.3 } }}
                onMouseEnter={() => setActiveModule(mod.id)}
                onMouseLeave={() => setActiveModule(null)}
                onClick={() => setActiveModule(isActive ? null : mod.id)}
              >
                {/* Module node */}
                <motion.div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-300"
                  style={{
                    borderColor: isActive ? `${mod.color}80` : `${mod.color}30`,
                    backgroundColor: isActive ? `${mod.color}15` : 'rgba(17,24,39,0.8)',
                    boxShadow: isActive ? `0 0 30px ${mod.color}25, 0 0 60px ${mod.color}10` : 'none',
                    color: mod.color,
                  }}
                >
                  {mod.icon}
                  <span className="text-[7px] sm:text-[8px] font-semibold mt-1 text-[#9CA3AF] leading-none text-center px-0.5 whitespace-nowrap overflow-hidden">
                    {mod.title.split(' ')[0]}
                  </span>
                </motion.div>

                {/* Glow pulse when active */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{ boxShadow: `0 0 20px ${mod.color}30` }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Active module description card */}
        <AnimatePresence>
          {activeModule !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="absolute left-1/2 -translate-x-1/2 w-80 sm:w-96 z-50"
              style={{ top: 'calc(50% + 160px)' }}
            >
              <div
                className="p-5 rounded-2xl border backdrop-blur-xl bg-[#111827]/90"
                style={{ borderColor: `${modules[activeModule].color}30` }}
              >
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(to right, transparent, ${modules[activeModule].color}50, transparent)` }} />
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center border"
                    style={{ backgroundColor: `${modules[activeModule].color}15`, borderColor: `${modules[activeModule].color}30`, color: modules[activeModule].color }}
                  >
                    {modules[activeModule].icon}
                  </div>
                  <div>
                    <h4 className="text-[#F9FAFB] font-semibold text-sm">{modules[activeModule].title}</h4>
                    <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: modules[activeModule].color }}>Module Active</span>
                  </div>
                </div>
                <p className="text-[#9CA3AF] text-xs leading-relaxed">{modules[activeModule].desc}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section heading above the core */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ top: '-60px' }}>
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-semibold tracking-wider uppercase"
            animate={{ boxShadow: ['0 0 0 rgba(34,197,94,0)', '0 0 20px rgba(34,197,94,0.15)', '0 0 0 rgba(34,197,94,0)'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <HiOutlineSparkles />
            System Core
          </motion.span>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 2 — DIGITAL TWIN
   ═══════════════════════════════════════════════════════ */

function DigitalTwinSection() {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const components = [
    { id: 'camera', label: 'Camera Module', icon: <HiOutlineCamera className="text-lg" />, color: '#22C55E', x: '15%', y: '18%', specs: ['12MP IMX477', '4K @ 30fps', '120° FOV', 'IR Night Vision'], connects: ['rpi'] },
    { id: 'gps', label: 'GPS Module', icon: <FiMapPin className="text-lg" />, color: '#F59E0B', x: '70%', y: '15%', specs: ['RTK-GPS', '±2cm Accuracy', '10Hz Update', 'Multi-GNSS'], connects: ['esp32'] },
    { id: 'moisture', label: 'Moisture Sensor', icon: <FiDroplet className="text-lg" />, color: '#3B82F6', x: '10%', y: '55%', specs: ['Capacitive', '0-100% Range', '±2% Accuracy', 'Corrosion-Resistant'], connects: ['esp32'] },
    { id: 'ph', label: 'pH Sensor', icon: <HiOutlineBeaker className="text-lg" />, color: '#8B5CF6', x: '82%', y: '48%', specs: ['0-14 pH Range', '±0.01 Resolution', 'Auto Calibration', 'Temp Compensated'], connects: ['esp32'] },
    { id: 'npk', label: 'NPK Sensor', icon: <FiActivity className="text-lg" />, color: '#EC4899', x: '25%', y: '80%', specs: ['RS485 Protocol', '3-in-1 Sensor', '±2% Accuracy', 'Auto Ranging'], connects: ['esp32'] },
    { id: 'esp32', label: 'ESP32 MCU', icon: <FiCpu className="text-lg" />, color: '#06B6D4', x: '50%', y: '40%', specs: ['Dual-Core 240MHz', 'WiFi + BLE', '520KB SRAM', 'Edge Processing'], connects: ['rpi'] },
    { id: 'rpi', label: 'Raspberry Pi', icon: <FiServer className="text-lg" />, color: '#22C55E', x: '50%', y: '65%', specs: ['RPi 4B 8GB', 'Quad A72 @1.8GHz', 'AI Inference', 'ROS2 Core'], connects: ['battery'] },
    { id: 'battery', label: 'Battery Pack', icon: <FiBattery className="text-lg" />, color: '#F59E0B', x: '75%', y: '80%', specs: ['12V 20Ah LiFePO4', 'BMS Protected', '8hr Runtime', 'Solar Compatible'], connects: [] },
    { id: 'sprayer', label: 'Precision Sprayer', icon: <FiTarget className="text-lg" />, color: '#EF4444', x: '85%', y: '25%', specs: ['PWM Nozzles', '50µm Droplet', 'Variable Rate', 'Anti-Drift'], connects: ['esp32'] },
  ];

  const connectionPairs = [
    ['camera', 'rpi'], ['gps', 'esp32'], ['moisture', 'esp32'], ['ph', 'esp32'],
    ['npk', 'esp32'], ['esp32', 'rpi'], ['rpi', 'battery'], ['sprayer', 'esp32'],
  ];

  const getComponentPos = (id) => {
    const c = components.find(c => c.id === id);
    return c ? { x: parseFloat(c.x), y: parseFloat(c.y) } : { x: 50, y: 50 };
  };

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4] text-xs font-semibold tracking-wider uppercase mb-6">
            Blueprint View
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            Digital Twin{' '}
            <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">Technology</span>
          </h2>
          <p className="text-[#9CA3AF] mt-4 max-w-xl mx-auto">Explore every component of the rover in real-time. Click any module to inspect its specifications.</p>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-3xl border border-white/[0.06] bg-[#111827]/30 backdrop-blur-xl overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
              backgroundImage: 'linear-gradient(rgba(34,197,94,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.4) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />

            {/* Connection Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {connectionPairs.map(([fromId, toId], i) => {
                const from = getComponentPos(fromId);
                const to = getComponentPos(toId);
                const isHighlighted = selectedComponent === fromId || selectedComponent === toId;
                return (
                  <motion.line
                    key={`${fromId}-${toId}`}
                    x1={`${from.x}%`} y1={`${from.y}%`}
                    x2={`${to.x}%`} y2={`${to.y}%`}
                    stroke={isHighlighted ? '#22C55E' : 'rgba(34,197,94,0.15)'}
                    strokeWidth={isHighlighted ? 2 : 1}
                    strokeDasharray={isHighlighted ? '0' : '6 4'}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.15 }}
                  />
                );
              })}
              {/* Animated data flow dots */}
              {connectionPairs.map(([fromId, toId], i) => {
                const from = getComponentPos(fromId);
                const to = getComponentPos(toId);
                return (
                  <motion.circle
                    key={`dot-${fromId}-${toId}`}
                    r="2"
                    fill="#22C55E"
                    opacity={0.6}
                    animate={{
                      cx: [`${from.x}%`, `${to.x}%`],
                      cy: [`${from.y}%`, `${to.y}%`],
                    }}
                    transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
                  />
                );
              })}
            </svg>

            {/* Component Nodes */}
            {components.map((comp, i) => {
              const isSelected = selectedComponent === comp.id;
              return (
                <motion.div
                  key={comp.id}
                  className="absolute z-10 cursor-pointer"
                  style={{ left: comp.x, top: comp.y, transform: 'translate(-50%, -50%)' }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  onClick={() => setSelectedComponent(isSelected ? null : comp.id)}
                >
                  <motion.div
                    className="relative flex flex-col items-center"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <motion.div
                      className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        borderColor: isSelected ? `${comp.color}80` : `${comp.color}30`,
                        backgroundColor: isSelected ? `${comp.color}20` : 'rgba(17,24,39,0.9)',
                        color: comp.color,
                        boxShadow: isSelected ? `0 0 25px ${comp.color}30` : 'none',
                      }}
                      whileHover={{ scale: 1.15, borderColor: `${comp.color}60` }}
                    >
                      {comp.icon}
                    </motion.div>
                    <span className="text-[9px] sm:text-[10px] font-semibold text-[#9CA3AF] mt-1.5 whitespace-nowrap">{comp.label}</span>
                    {/* Status dot */}
                    <motion.div
                      className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border border-[#030712]"
                      style={{ backgroundColor: comp.color }}
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Selected component info panel */}
            <AnimatePresence>
              {selectedComponent && (() => {
                const comp = components.find(c => c.id === selectedComponent);
                if (!comp) return null;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute right-3 top-3 sm:right-5 sm:top-5 w-56 sm:w-64 z-30"
                  >
                    <div className="p-4 rounded-2xl border bg-[#111827]/95 backdrop-blur-xl" style={{ borderColor: `${comp.color}30` }}>
                      <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(to right, transparent, ${comp.color}50, transparent)` }} />
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border"
                          style={{ backgroundColor: `${comp.color}15`, borderColor: `${comp.color}25`, color: comp.color }}>
                          {comp.icon}
                        </div>
                        <div>
                          <h4 className="text-[#F9FAFB] font-semibold text-xs">{comp.label}</h4>
                          <span className="text-[9px] font-mono uppercase tracking-wider" style={{ color: comp.color }}>Online</span>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        {comp.specs.map((spec) => (
                          <div key={spec} className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: comp.color }} />
                            {spec}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 3 — DECISION ENGINE
   ═══════════════════════════════════════════════════════ */

function DecisionEngineSection() {
  const stages = [
    { icon: <HiOutlineSignal className="text-2xl" />, title: 'Sensor Input', desc: 'Multi-modal data acquisition from 8+ sensor arrays', color: '#22C55E' },
    { icon: <FiCpu className="text-2xl" />, title: 'Edge Processing', desc: 'ESP32 preprocessing and data normalization pipeline', color: '#06B6D4' },
    { icon: <HiOutlineCpuChip className="text-2xl" />, title: 'AI Analysis', desc: 'Deep learning inference on RPi with TensorFlow Lite', color: '#8B5CF6' },
    { icon: <FiLayers className="text-2xl" />, title: 'Decision Engine', desc: 'Multi-objective optimization and risk assessment', color: '#F59E0B' },
    { icon: <FiZap className="text-2xl" />, title: 'Action Execution', desc: 'Precision actuator control with real-time feedback', color: '#EC4899' },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <FadeInUp className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] text-xs font-semibold tracking-wider uppercase mb-6">
            Neural Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            How The Rover{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">Thinks</span>
          </h2>
        </FadeInUp>

        <div className="relative">
          {/* Vertical pipeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#22C55E]/30 via-[#8B5CF6]/20 to-[#EC4899]/30 z-0" />
          <motion.div
            className="absolute left-6 sm:left-8 top-0 w-px z-0"
            style={{ background: 'linear-gradient(to bottom, #22C55E, #06B6D4, #8B5CF6, #F59E0B, #EC4899)' }}
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          />

          <div className="space-y-8 relative z-10">
            {stages.map((stage, i) => (
              <PipelineStage key={stage.title} stage={stage} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Pipeline Stage — extracted to its own component so hooks are valid */
function PipelineStage({ stage, index: i }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="relative pl-16 sm:pl-20"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * i }}
    >
      {/* Pipeline node */}
      <div className="absolute left-[17px] sm:left-[25px] top-6">
        <motion.div
          className="w-4 h-4 rounded-full border-4 border-[#030712]"
          style={{ backgroundColor: stage.color }}
          animate={isInView ? { boxShadow: ['0 0 0 rgba(0,0,0,0)', `0 0 15px ${stage.color}40`, '0 0 0 rgba(0,0,0,0)'] } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
        {isInView && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: `2px solid ${stage.color}` }}
            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
        )}
      </div>

      <motion.div
        className="p-6 rounded-2xl border border-white/[0.06] bg-[#111827]/50 backdrop-blur-xl"
        whileHover={{ borderColor: `${stage.color}30`, x: 6, transition: { duration: 0.2 } }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center border flex-shrink-0"
            style={{ backgroundColor: `${stage.color}10`, borderColor: `${stage.color}25`, color: stage.color }}
          >
            {stage.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: stage.color }}>Stage {i + 1}</span>
              {isInView && (
                <motion.span
                  className="text-[9px] px-2 py-0.5 rounded-full font-semibold"
                  style={{ backgroundColor: `${stage.color}15`, color: stage.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                >
                  PROCESSING
                </motion.span>
              )}
            </div>
            <h3 className="text-[#F9FAFB] font-semibold text-lg">{stage.title}</h3>
            <p className="text-[#9CA3AF] text-sm mt-1">{stage.desc}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 4 — LIVE SYSTEM ARCHITECTURE
   ═══════════════════════════════════════════════════════ */

function SystemArchitectureSection() {
  const nodes = [
    { id: 'sensors', label: 'Field Sensors', icon: <HiOutlineSignal />, color: '#22C55E', x: 10, y: 25 },
    { id: 'esp32', label: 'ESP32', icon: <FiCpu />, color: '#06B6D4', x: 30, y: 15 },
    { id: 'rpi', label: 'Raspberry Pi', icon: <FiServer />, color: '#8B5CF6', x: 50, y: 30 },
    { id: 'ai', label: 'AI Engine', icon: <HiOutlineCpuChip />, color: '#EC4899', x: 70, y: 15 },
    { id: 'cloud', label: 'Cloud Platform', icon: <FiCloud />, color: '#3B82F6', x: 90, y: 30 },
    { id: 'dashboard', label: 'Farmer Dashboard', icon: <FiMonitor />, color: '#F59E0B', x: 75, y: 70 },
    { id: 'motor', label: 'Motor Controller', icon: <FiSettings />, color: '#22C55E', x: 30, y: 75 },
    { id: 'sprayer', label: 'Sprayer System', icon: <FiTarget />, color: '#EF4444', x: 50, y: 82 },
  ];

  const edges = [
    ['sensors', 'esp32'], ['esp32', 'rpi'], ['rpi', 'ai'], ['ai', 'cloud'],
    ['cloud', 'dashboard'], ['rpi', 'motor'], ['rpi', 'sprayer'], ['ai', 'rpi'],
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-semibold tracking-wider uppercase mb-6">
            Network Topology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            Live System{' '}
            <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">Architecture</span>
          </h2>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <div className="relative w-full aspect-[16/9] rounded-3xl border border-white/[0.06] bg-[#111827]/20 backdrop-blur-xl overflow-hidden">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: 'radial-gradient(rgba(34,197,94,0.3) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }} />

            {/* Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {edges.map(([fromId, toId], i) => {
                const from = nodes.find(n => n.id === fromId);
                const to = nodes.find(n => n.id === toId);
                if (!from || !to) return null;
                return (
                  <g key={`${fromId}-${toId}`}>
                    <motion.line
                      x1={`${from.x}%`} y1={`${from.y}%`}
                      x2={`${to.x}%`} y2={`${to.y}%`}
                      stroke="rgba(34,197,94,0.12)"
                      strokeWidth="1"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.1 }}
                    />
                    <motion.circle
                      r="2.5" fill="#22C55E" opacity={0.5}
                      animate={{
                        cx: [`${from.x}%`, `${to.x}%`],
                        cy: [`${from.y}%`, `${to.y}%`],
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node, i) => (
              <motion.div
                key={node.id}
                className="absolute z-10"
                style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08, type: 'spring' }}
              >
                <motion.div
                  className="flex flex-col items-center cursor-default"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.15 }}
                >
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center text-xl"
                    style={{
                      borderColor: `${node.color}30`,
                      backgroundColor: 'rgba(17,24,39,0.9)',
                      color: node.color,
                    }}
                    whileHover={{ borderColor: `${node.color}60`, boxShadow: `0 0 25px ${node.color}20` }}
                  >
                    {node.icon}
                  </motion.div>
                  <span className="text-[9px] sm:text-[10px] font-semibold text-[#9CA3AF] mt-1.5 whitespace-nowrap">{node.label}</span>
                  <motion.span
                    className="text-[8px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full mt-0.5"
                    style={{ backgroundColor: `${node.color}15`, color: node.color }}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  >
                    ONLINE
                  </motion.span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 5 — AI CAPABILITIES MATRIX (Progress Rings)
   ═══════════════════════════════════════════════════════ */

function ProgressRing({ value, color, size = 100, strokeWidth = 5, children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: offset } : {}}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

function CapabilitiesMatrixSection() {
  const capabilities = [
    { label: 'Soil Analysis', value: 95, color: '#22C55E', icon: <HiOutlineBeaker className="text-lg" /> },
    { label: 'Disease Detection', value: 92, color: '#8B5CF6', icon: <HiOutlineBugAnt className="text-lg" /> },
    { label: 'Navigation', value: 89, color: '#F59E0B', icon: <FiNavigation className="text-lg" /> },
    { label: 'Fertilizer Optimization', value: 93, color: '#06B6D4', icon: <FiTarget className="text-lg" /> },
    { label: 'Irrigation Planning', value: 91, color: '#3B82F6', icon: <FiDroplet className="text-lg" /> },
    { label: 'Resource Management', value: 94, color: '#EC4899', icon: <FiBarChart2 className="text-lg" /> },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EC4899]/30 bg-[#EC4899]/10 text-[#EC4899] text-xs font-semibold tracking-wider uppercase mb-6">
            Command Center
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            AI Capabilities{' '}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">Matrix</span>
          </h2>
        </FadeInUp>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-8">
          {capabilities.map((cap, i) => (
            <FadeInUp key={cap.label} delay={0.08 * i}>
              <motion.div
                className="relative p-6 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl flex flex-col items-center text-center"
                whileHover={{ borderColor: `${cap.color}30`, y: -4, transition: { duration: 0.25 } }}
              >
                <ProgressRing value={cap.value} color={cap.color} size={110} strokeWidth={5}>
                  <div className="text-center">
                    <div className="text-2xl font-bold" style={{ color: cap.color }}>{cap.value}%</div>
                  </div>
                </ProgressRing>
                <div className="mt-4 flex items-center gap-2">
                  <span style={{ color: cap.color }}>{cap.icon}</span>
                  <h3 className="text-[#F9FAFB] font-semibold text-sm">{cap.label}</h3>
                </div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 6 — TECH STACK UNIVERSE
   ═══════════════════════════════════════════════════════ */

function TechStackUniverseSection() {
  const [hoveredTech, setHoveredTech] = useState(null);

  const techs = [
    { id: 0, label: 'Python', icon: <SiPython className="text-xl" />, color: '#3B82F6', desc: 'Core programming language for AI/ML pipelines, data processing, and system integration.' },
    { id: 1, label: 'TensorFlow', icon: <SiTensorflow className="text-xl" />, color: '#F59E0B', desc: 'Deep learning framework for disease detection, soil analysis, and predictive models.' },
    { id: 2, label: 'OpenCV', icon: <SiOpencv className="text-xl" />, color: '#22C55E', desc: 'Computer vision library for real-time image processing and plant health analysis.' },
    { id: 3, label: 'ROS', icon: <FiBox className="text-xl" />, color: '#8B5CF6', desc: 'Robot Operating System for autonomous navigation, sensor fusion, and motor control.' },
    { id: 4, label: 'ESP32', icon: <FiCpu className="text-xl" />, color: '#06B6D4', desc: 'Microcontroller for edge computing, sensor data acquisition, and wireless communication.' },
    { id: 5, label: 'Raspberry Pi', icon: <SiRaspberrypi className="text-xl" />, color: '#EC4899', desc: 'Single-board computer running AI inference, ROS2, and high-level decision making.' },
    { id: 6, label: 'Firebase', icon: <SiFirebase className="text-xl" />, color: '#F59E0B', desc: 'Cloud backend for real-time database, authentication, and analytics dashboard.' },
    { id: 7, label: 'LoRa', icon: <FiRadio className="text-xl" />, color: '#22C55E', desc: 'Long-range wireless protocol for farm-wide sensor networks with 10km+ range.' },
    { id: 8, label: 'GPS', icon: <FiNavigation className="text-xl" />, color: '#3B82F6', desc: 'RTK-GPS module providing centimeter-level positioning for autonomous navigation.' },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <FadeInUp className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4] text-xs font-semibold tracking-wider uppercase mb-6">
            Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            Tech Stack{' '}
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#22C55E] bg-clip-text text-transparent">Universe</span>
          </h2>
        </FadeInUp>

        <div className="relative flex items-center justify-center min-h-[450px] sm:min-h-[500px]">
          {/* Orbital rings */}
          {[160, 220].map((r, i) => (
            <motion.div
              key={r}
              className="absolute rounded-full border"
              style={{ width: r * 2, height: r * 2, borderColor: i === 0 ? 'rgba(34,197,94,0.08)' : 'rgba(6,182,212,0.06)' }}
              animate={{ rotate: i === 0 ? 360 : -360 }}
              transition={{ duration: 60 + i * 20, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Central node */}
          <motion.div
            className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#22C55E]/30 bg-[#111827]/90 backdrop-blur-xl flex items-center justify-center"
            style={{ boxShadow: '0 0 60px rgba(34,197,94,0.1), 0 0 120px rgba(6,182,212,0.05)' }}
            animate={{ boxShadow: ['0 0 60px rgba(34,197,94,0.1)', '0 0 80px rgba(34,197,94,0.18)', '0 0 60px rgba(34,197,94,0.1)'] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="text-center">
              <HiOutlineCpuChip className="text-[#22C55E] text-2xl mx-auto mb-1" />
              <span className="text-[#F9FAFB] text-[10px] font-bold tracking-wider uppercase">AI Rover</span>
            </div>
          </motion.div>

          {/* Orbiting tech nodes */}
          {techs.map((tech, i) => {
            const angle = (i * (360 / techs.length)) - 90;
            const radius = i % 2 === 0 ? 175 : 230;
            const smallRadius = i % 2 === 0 ? 120 : 160;
            const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
            const actualRadius = isMobile ? smallRadius : radius;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * actualRadius;
            const y = Math.sin(rad) * actualRadius;
            const isHovered = hoveredTech === tech.id;

            return (
              <motion.div
                key={tech.id}
                className="absolute z-10 cursor-pointer"
                style={{ left: `calc(50% + ${x}px - 24px)`, top: `calc(50% + ${y}px - 24px)` }}
                animate={{ y: [0, -5, 0], scale: isHovered ? 1.2 : 1 }}
                transition={{
                  y: { duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 },
                  scale: { duration: 0.2 },
                }}
                onMouseEnter={() => setHoveredTech(tech.id)}
                onMouseLeave={() => setHoveredTech(null)}
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-300"
                  style={{
                    borderColor: isHovered ? `${tech.color}70` : `${tech.color}25`,
                    backgroundColor: isHovered ? `${tech.color}15` : 'rgba(17,24,39,0.85)',
                    color: tech.color,
                    boxShadow: isHovered ? `0 0 25px ${tech.color}25` : 'none',
                  }}
                >
                  {tech.icon}
                  <span className="text-[7px] font-semibold text-[#9CA3AF] mt-0.5">{tech.label}</span>
                </div>
              </motion.div>
            );
          })}

          {/* Hovered tech description */}
          <AnimatePresence>
            {hoveredTech !== null && (() => {
              const tech = techs[hoveredTech];
              return (
                <motion.div
                  key={hoveredTech}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute z-50 w-72 sm:w-80"
                  style={{ top: 'calc(50% + 140px)', left: '50%', transform: 'translateX(-50%)' }}
                >
                  <div className="p-4 rounded-2xl border bg-[#111827]/95 backdrop-blur-xl" style={{ borderColor: `${tech.color}30` }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ color: tech.color }}>{tech.icon}</span>
                      <h4 className="text-[#F9FAFB] font-semibold text-sm">{tech.label}</h4>
                    </div>
                    <p className="text-[#9CA3AF] text-xs leading-relaxed">{tech.desc}</p>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 7 — REAL-TIME TELEMETRY
   ═══════════════════════════════════════════════════════ */

function TelemetrySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const moistureCount = useAnimatedCounter(68, 1800, isInView);
  const tempCount = useAnimatedCounter(29, 1500, isInView);
  const batteryCount = useAnimatedCounter(87, 2000, isInView);

  const metrics = [
    { label: 'Soil Moisture', value: `${moistureCount}%`, icon: <FiDroplet />, color: '#3B82F6', bar: 68 },
    { label: 'Temperature', value: `${tempCount}°C`, icon: <FiThermometer />, color: '#F59E0B', bar: 58 },
    { label: 'pH Level', value: '6.8', icon: <HiOutlineBeaker />, color: '#8B5CF6', bar: 49 },
    { label: 'NPK Status', value: 'Optimal', icon: <FiActivity />, color: '#22C55E', bar: 85 },
    { label: 'Battery', value: `${batteryCount}%`, icon: <FiBattery />, color: '#06B6D4', bar: 87 },
    { label: 'GPS', value: 'Connected', icon: <FiMapPin />, color: '#22C55E', bar: 100 },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B] text-xs font-semibold tracking-wider uppercase mb-6">
            Live Telemetry
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            Real-Time{' '}
            <span className="bg-gradient-to-r from-[#F59E0B] to-[#22C55E] bg-clip-text text-transparent">Telemetry</span>
          </h2>
        </FadeInUp>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {metrics.map((metric, i) => (
            <FadeInUp key={metric.label} delay={0.08 * i}>
              <motion.div
                className="relative p-5 sm:p-6 rounded-2xl border border-white/[0.06] bg-[#111827]/50 backdrop-blur-xl overflow-hidden"
                whileHover={{ borderColor: `${metric.color}30`, y: -3, transition: { duration: 0.2 } }}
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(to right, transparent, ${metric.color}30, transparent)` }} />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center border text-sm"
                      style={{ backgroundColor: `${metric.color}10`, borderColor: `${metric.color}20`, color: metric.color }}
                    >
                      {metric.icon}
                    </div>
                    <span className="text-[#9CA3AF] text-xs font-medium">{metric.label}</span>
                  </div>
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: metric.color }}
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>

                <div className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: metric.color }}>
                  {metric.value}
                </div>

                {/* Mini progress bar */}
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: metric.color }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${metric.bar}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION 8 — FUTURE TECHNOLOGY ROADMAP
   ═══════════════════════════════════════════════════════ */

function RoadmapSection() {
  const milestones = [
    { year: '2026', title: 'Autonomous Rover', desc: 'Self-navigating rover with real-time soil analysis and precision intervention capabilities.', color: '#22C55E', status: 'Active' },
    { year: '2027', title: 'Disease Detection AI', desc: 'Advanced computer vision for instant plant pathology diagnosis and treatment recommendations.', color: '#06B6D4', status: 'In Dev' },
    { year: '2028', title: 'Smart Farm Mapping', desc: 'Complete 3D terrain mapping with zone-based management and variable-rate application zones.', color: '#8B5CF6', status: 'Planned' },
    { year: '2029', title: 'Multi-Rover Collaboration', desc: 'Coordinated fleet operations with swarm intelligence for large-scale agricultural operations.', color: '#F59E0B', status: 'Research' },
    { year: '2030', title: 'Fully Autonomous Farm', desc: 'End-to-end farm automation with zero human intervention from planting to harvesting.', color: '#EC4899', status: 'Vision' },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-semibold tracking-wider uppercase mb-6">
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            Future Technology{' '}
            <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">Roadmap</span>
          </h2>
        </FadeInUp>

        {/* Horizontal scrollable roadmap */}
        <FadeInUp delay={0.2}>
          <div className="relative">
            {/* Desktop horizontal layout */}
            <div className="hidden lg:block">
              {/* Timeline line */}
              <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22C55E]/20 to-transparent" />
              <motion.div
                className="absolute top-[60px] left-0 h-px"
                style={{ background: 'linear-gradient(to right, #22C55E, #06B6D4, #8B5CF6, #F59E0B, #EC4899)' }}
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
              />

              <div className="grid grid-cols-5 gap-4">
                {milestones.map((m, i) => (
                  <FadeInUp key={m.year} delay={0.12 * i} className="text-center pt-0">
                    {/* Year badge */}
                    <motion.div
                      className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 text-sm font-bold mb-4 relative z-10"
                      style={{
                        borderColor: `${m.color}50`,
                        backgroundColor: 'rgba(3,7,18,0.9)',
                        color: m.color,
                      }}
                      whileHover={{
                        boxShadow: `0 0 30px ${m.color}30`,
                        scale: 1.1,
                        transition: { duration: 0.25 },
                      }}
                    >
                      {m.year.slice(2)}
                      {i === 0 && (
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{ border: `2px solid ${m.color}` }}
                          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>

                    {/* Timeline node on the line */}
                    <div className="w-3 h-3 rounded-full mx-auto mb-5 border-2 border-[#030712] relative" style={{ backgroundColor: m.color }}>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white" />
                    </div>

                    {/* Card */}
                    <motion.div
                      className="p-5 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl"
                      whileHover={{ borderColor: `${m.color}30`, y: -4, transition: { duration: 0.25 } }}
                    >
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase" style={{ color: m.color }}>{m.year}</span>
                      <h3 className="text-[#F9FAFB] font-semibold text-sm mt-1 mb-2">{m.title}</h3>
                      <p className="text-[#9CA3AF] text-[11px] leading-relaxed mb-3">{m.desc}</p>
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-semibold border"
                        style={{ backgroundColor: `${m.color}10`, color: m.color, borderColor: `${m.color}25` }}
                      >
                        <motion.div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.color }} animate={i === 0 ? { opacity: [1, 0.3, 1] } : {}} transition={{ duration: 1.5, repeat: Infinity }} />
                        {m.status}
                      </span>
                    </motion.div>
                  </FadeInUp>
                ))}
              </div>
            </div>

            {/* Mobile vertical layout */}
            <div className="lg:hidden relative pl-8">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#22C55E]/30 via-[#8B5CF6]/20 to-[#EC4899]/30" />
              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <FadeInUp key={m.year} delay={0.08 * i}>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-5 w-3 h-3 rounded-full border-2 border-[#030712]" style={{ backgroundColor: m.color }} />
                      <motion.div
                        className="p-5 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl"
                        whileHover={{ borderColor: `${m.color}30`, x: 4, transition: { duration: 0.2 } }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono font-bold tracking-wider uppercase" style={{ color: m.color }}>{m.year}</span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-semibold border"
                            style={{ backgroundColor: `${m.color}10`, color: m.color, borderColor: `${m.color}25` }}>
                            {m.status}
                          </span>
                        </div>
                        <h3 className="text-[#F9FAFB] font-semibold">{m.title}</h3>
                        <p className="text-[#9CA3AF] text-sm mt-1">{m.desc}</p>
                      </motion.div>
                    </div>
                  </FadeInUp>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   MAIN TECHNOLOGY PAGE
   ═══════════════════════════════════════════════════════════════════════ */

export default function Technology() {
  const [currentLang, setCurrentLang] = useState(localStorage.getItem('language') || 'en');

  useEffect(() => {
    const handleLangChange = () => {
      setCurrentLang(localStorage.getItem('language') || 'en');
    };
    window.addEventListener('languageChanged', handleLangChange);
    return () => window.removeEventListener('languageChanged', handleLangChange);
  }, []);

  const t = translations[currentLang] || translations.en;

  return (
    <div className="min-h-screen bg-[#030712] text-[#F9FAFB] overflow-x-hidden" style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>
      <AnimatedGrid />
      <GlowingParticles />
      <MovingGradients />

      {/* Page Header */}
      <div className="relative z-10 text-center pt-28 pb-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-sm font-medium mb-6">
            <HiOutlineCpuChip className="text-base" />
            {t.technology.blueprint || 'Technology Overview'}
          </span>
        </motion.div>
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {currentLang === 'en' ? (
            <>
              Inside the{' '}
              <span className="bg-gradient-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Rover Mind
              </span>
            </>
          ) : (
            t.technology.title
          )}
        </motion.h1>
        <motion.p
          className="text-lg text-[#9CA3AF] mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {t.technology.subtitle}
        </motion.p>
      </div>

      {/* Section 1 */}
      <RoverCoreSection />

      {/* Section 2 */}
      <DigitalTwinSection />

      {/* Section 3 */}
      <DecisionEngineSection />

      {/* Section 4 */}
      <SystemArchitectureSection />

      {/* Section 5 */}
      <CapabilitiesMatrixSection />

      {/* Section 6 */}
      <TechStackUniverseSection />

      {/* Section 7 */}
      <TelemetrySection />

      {/* Section 8 */}
      <RoadmapSection />

      {/* Bottom spacer */}
      <div className="h-20" />
    </div>
  );
}
