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
} from 'react-icons/si';
import Rover3DModel from '../components/Rover3DModel';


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

function DecisionEngineSection({ t }) {
  const stages = [
    { icon: <HiOutlineSignal className="text-2xl" />, title: t.technology.stages.sensorInput, desc: t.technology.stages.sensorInputDesc, color: '#22C55E' },
    { icon: <FiCpu className="text-2xl" />, title: t.technology.stages.edgeProcessing, desc: t.technology.stages.edgeProcessingDesc, color: '#06B6D4' },
    { icon: <HiOutlineCpuChip className="text-2xl" />, title: t.technology.stages.aiAnalysis, desc: t.technology.stages.aiAnalysisDesc, color: '#8B5CF6' },
    { icon: <FiLayers className="text-2xl" />, title: t.technology.stages.decisionEngine, desc: t.technology.stages.decisionEngineDesc, color: '#F59E0B' },
    { icon: <FiZap className="text-2xl" />, title: t.technology.stages.actionExecution, desc: t.technology.stages.actionExecutionDesc, color: '#EC4899' },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <FadeInUp className="text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] text-xs font-semibold tracking-wider uppercase mb-6">
            {t.technology.pipeline}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            {t.technology.howRoverThinks}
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
              <PipelineStage key={stage.title} stage={stage} index={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Pipeline Stage — extracted to its own component so hooks are valid */
function PipelineStage({ stage, index: i, t }) {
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
              <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: stage.color }}>{t.technology.stage} {i + 1}</span>
              {isInView && (
                <motion.span
                  className="text-[9px] px-2 py-0.5 rounded-full font-semibold"
                  style={{ backgroundColor: `${stage.color}15`, color: stage.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                >
                  {t.technology.processing}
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

function CapabilitiesMatrixSection({ t }) {
  const capabilities = [
    { label: t.technology.capabilities.soilAnalysis, value: 95, color: '#22C55E', icon: <HiOutlineBeaker className="text-lg" /> },
    { label: t.technology.capabilities.diseaseDetection, value: 92, color: '#8B5CF6', icon: <HiOutlineBugAnt className="text-lg" /> },
    { label: t.technology.capabilities.navigation, value: 89, color: '#F59E0B', icon: <FiNavigation className="text-lg" /> },
    { label: t.technology.capabilities.fertilizerOptimization, value: 93, color: '#06B6D4', icon: <FiTarget className="text-lg" /> },
    { label: t.technology.capabilities.irrigationPlanning, value: 91, color: '#3B82F6', icon: <FiDroplet className="text-lg" /> },
    { label: t.technology.capabilities.resourceManagement, value: 94, color: '#EC4899', icon: <FiBarChart2 className="text-lg" /> },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#EC4899]/30 bg-[#EC4899]/10 text-[#EC4899] text-xs font-semibold tracking-wider uppercase mb-6">
            {t.technology.commandCenter}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            {t.technology.aiCapabilitiesMatrix}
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
   SECTION 7 — REAL-TIME TELEMETRY
   ═══════════════════════════════════════════════════════ */

function TelemetrySection({ t }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const moistureCount = useAnimatedCounter(68, 1800, isInView);
  const tempCount = useAnimatedCounter(29, 1500, isInView);
  const batteryCount = useAnimatedCounter(87, 2000, isInView);

  const metrics = [
    { label: t.technology.metrics.soilMoisture, value: `${moistureCount}%`, icon: <FiDroplet />, color: '#3B82F6', bar: 68 },
    { label: t.technology.metrics.temperature, value: `${tempCount}°C`, icon: <FiThermometer />, color: '#F59E0B', bar: 58 },
    { label: t.technology.metrics.phLevel, value: '6.8', icon: <HiOutlineBeaker />, color: '#8B5CF6', bar: 49 },
    { label: t.technology.metrics.npkStatus, value: t.technology.metrics.optimal, icon: <FiActivity />, color: '#22C55E', bar: 85 },
    { label: t.technology.metrics.battery, value: `${batteryCount}%`, icon: <FiBattery />, color: '#06B6D4', bar: 87 },
    { label: t.technology.metrics.gps, value: t.technology.metrics.connected, icon: <FiMapPin />, color: '#22C55E', bar: 100 },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B] text-xs font-semibold tracking-wider uppercase mb-6">
            {t.technology.liveTelemetry}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            {t.technology.realTimeTelemetry}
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

function RoadmapSection({ t }) {
  const milestones = [
    { year: '2026', title: t.technology.milestones.roverTitle, desc: t.technology.milestones.roverDesc, color: '#22C55E', status: t.technology.milestones.statusActive },
    { year: '2027', title: t.technology.milestones.diseaseTitle, desc: t.technology.milestones.diseaseDesc, color: '#06B6D4', status: t.technology.milestones.statusInDev },
    { year: '2028', title: t.technology.milestones.mappingTitle, desc: t.technology.milestones.mappingDesc, color: '#8B5CF6', status: t.technology.milestones.statusPlanned },
    { year: '2029', title: t.technology.milestones.collabTitle, desc: t.technology.milestones.collabDesc, color: '#F59E0B', status: t.technology.milestones.statusResearch },
    { year: '2030', title: t.technology.milestones.farmTitle, desc: t.technology.milestones.farmDesc, color: '#EC4899', status: t.technology.milestones.statusVision },
  ];

  return (
    <section className="py-24 lg:py-32 relative px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-semibold tracking-wider uppercase mb-6">
            {t.technology.roadmap}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            {t.technology.futureRoadmap}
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
      <div className="relative z-10 flex flex-col items-center justify-center text-center pt-28 pb-8 px-4 w-full">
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
          className="text-lg text-[#9CA3AF] mt-4 max-w-2xl text-center w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {t.technology.subtitle}
        </motion.p>
      </div>

      {/* 3D Rover Section */}
      <Rover3DModel t={t} />

      {/* Section 3 */}
      <DecisionEngineSection t={t} />

      {/* Section 5 */}
      <CapabilitiesMatrixSection t={t} />

      {/* Section 7 */}
      <TelemetrySection t={t} />

      {/* Section 8 */}
      <RoadmapSection t={t} />

      {/* Bottom spacer */}
      <div className="h-20" />
    </div>
  );
}
