import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCpu, FiMapPin, FiDroplet, FiTarget, FiBattery,
  FiServer, FiCamera, FiActivity, FiX, FiInfo, FiRefreshCw
} from 'react-icons/fi';
import { HiOutlineBeaker } from 'react-icons/hi2';

// Basic 3D Box Helper Component
function Box3D({ w, h, d, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, onClick, active = false, label, defected = false }) {
  // Darken/lighten logic for pseudo-lighting
  const baseColor = defected ? '#ef4444' : color;
  const faces = [
    { name: 'front', width: w, height: h, transform: `translateZ(${d / 2}px)`, bg: `${baseColor}ee` },
    { name: 'back', width: w, height: h, transform: `rotateY(180deg) translateZ(${d / 2}px)`, bg: `${baseColor}bb` },
    { name: 'right', width: d, height: h, transform: `rotateY(90deg) translateZ(${w / 2}px)`, bg: `${color}cc` },
    { name: 'left', width: d, height: h, transform: `rotateY(-90deg) translateZ(${w / 2}px)`, bg: `${color}dd` },
    { name: 'top', width: w, height: d, transform: `rotateX(90deg) translateZ(${h / 2}px)`, bg: `${color}ff` },
    { name: 'bottom', width: w, height: d, transform: `rotateX(-90deg) translateZ(${h / 2}px)`, bg: `${color}99` },
  ];

  return (
    <div
      className={`absolute cursor-pointer transition-all duration-300 ${active ? 'scale-110 drop-shadow-[0_0_20px_rgba(34,197,94,0.6)]' : 'hover:scale-105'} ${defected ? 'animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : ''}`}
      style={{
        width: w,
        height: h,
        transformStyle: 'preserve-3d',
        transform: `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
    >
      {faces.map((face) => (
        <div
          key={face.name}
          className={`absolute border border-black/20 ${active ? 'border-green-400/50' : ''}`}
          style={{
            width: face.width,
            height: face.height,
            backgroundColor: face.bg,
            transform: face.transform,
            left: (w - face.width) / 2,
            top: (h - face.height) / 2,
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Add a tech pattern overlay for flavor */}
          <div className="w-full h-full opacity-10" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
        </div>
      ))}
      
      {/* Label indicator for active part */}
      {active && label && (
        <div 
          className="absolute text-white text-[10px] font-bold bg-green-500/80 px-2 py-0.5 rounded border border-green-400 backdrop-blur-md whitespace-nowrap pointer-events-none"
          style={{ transform: `translate3d(0, -${h/2 + 20}px, 0) rotateX(-${rx}deg) rotateY(-${ry}deg)`, transformStyle: 'preserve-3d' }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

// Sloped Dome Front Component (Faceted Look)
function Dome3D({ w, h, d, color, x, y, z, rx, ry, rz, onClick, active, label, defected = false }) {
  const baseColor = defected ? '#ef4444' : color;
  return (
    <div
      className={`absolute cursor-pointer transition-all duration-300 ${active ? 'scale-110 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]' : 'hover:scale-105'} ${defected ? 'animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : ''}`}
      style={{
        width: w, height: h,
        transformStyle: 'preserve-3d',
        transform: `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
      }}
      onClick={(e) => { e.stopPropagation(); if (onClick) onClick(); }}
    >
      {/* Front slanted face representing the camera glass */}
      <div className="absolute w-full h-full flex items-center justify-center border-2 border-slate-700/50" style={{ transform: `translateZ(${d/2}px) rotateX(25deg)`, backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(4px)' }}>
         {/* Camera Lens */}
         <div className={`w-8 h-8 rounded-full border-4 border-slate-600 bg-black flex items-center justify-center ${active ? 'shadow-[0_0_15px_#06b6d4]' : ''}`}>
            <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]" />
         </div>
      </div>
      {/* Top face */}
      <div className="absolute border border-black/20" style={{ width: w, height: d, backgroundColor: `${baseColor}dd`, transform: `rotateX(90deg) translateZ(${h/2}px) translateY(-10px)` }} />
      {/* Side slants */}
      <div className="absolute border border-black/20" style={{ width: d, height: h, backgroundColor: `${baseColor}cc`, transform: `rotateY(90deg) translateZ(${w/2}px) rotateX(-10deg)` }} />
      <div className="absolute border border-black/20" style={{ width: d, height: h, backgroundColor: `${baseColor}cc`, transform: `rotateY(-90deg) translateZ(${w/2}px) rotateX(-10deg)` }} />
      
      {active && label && (
        <div className="absolute text-white text-[10px] font-bold bg-cyan-500/80 px-2 py-0.5 rounded border border-cyan-400 whitespace-nowrap pointer-events-none" style={{ transform: `translate3d(0, -${h/2 + 20}px, 0)` }}>
          {label}
        </div>
      )}
    </div>
  );
}

// 6-Wheel Configuration Helper
function Wheels({ chassisW, chassisH, chassisD, color, onWheelClick, activePart, defected = false }) {
  const wheelW = 30;
  const wheelH = 40;
  const wheelD = 40;
  
  // 3 wheels per side
  const wheelPositions = [
    // Left Side
    { x: -chassisW/2 - 10, y: chassisH/2, z: chassisD/2 - 30 },
    { x: -chassisW/2 - 10, y: chassisH/2, z: 0 },
    { x: -chassisW/2 - 10, y: chassisH/2, z: -chassisD/2 + 30 },
    // Right Side
    { x: chassisW/2 + 10, y: chassisH/2, z: chassisD/2 - 30 },
    { x: chassisW/2 + 10, y: chassisH/2, z: 0 },
    { x: chassisW/2 + 10, y: chassisH/2, z: -chassisD/2 + 30 },
  ];

  return (
    <>
      {wheelPositions.map((pos, i) => (
        <Box3D
          key={i}
          w={wheelW} h={wheelH} d={wheelD}
          color={color}
          x={pos.x} y={pos.y} z={pos.z}
          rx={0} ry={0} rz={0}
          onClick={onWheelClick}
          active={activePart === 'motor'}
          defected={defected}
          label={i === 0 ? "Motor Drive" : null}
        />
      ))}
    </>
  );
}

// Solar Panel Component
function SolarPanel({ x, y, z, rx, ry, rz, onClick, active, label, defected = false }) {
  return (
    <div
      className={`absolute cursor-pointer transition-all duration-300 ${active ? 'scale-110 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]' : 'hover:scale-105'} ${defected ? 'animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : ''}`}
      style={{
        width: 100, height: 4, transformStyle: 'preserve-3d',
        transform: `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
      }}
      onClick={(e) => { e.stopPropagation(); if (onClick) onClick(); }}
    >
      {/* Panel Top */}
      <div className="absolute w-[100px] h-[120px] bg-blue-900 border-2 border-slate-400 grid grid-cols-4 grid-rows-4 gap-0.5 p-1" style={{ transform: 'rotateX(90deg) translateZ(2px)' }}>
         {Array.from({length: 16}).map((_, i) => (
           <div key={i} className="bg-blue-800/80 w-full h-full border border-blue-400/20" />
         ))}
      </div>
      {/* Mount Base */}
      <div className="absolute w-4 h-10 bg-slate-600" style={{ transform: 'rotateX(90deg) translateZ(-10px) translateX(40px) translateY(40px)' }} />
    </div>
  );
}

// GPS Dish Component
function RadarDish({ x, y, z, onClick, active, defected = false }) {
  const baseColor = defected ? '#ef4444' : '#e2e8f0'; // slate-200 default
  return (
    <div
      className={`absolute cursor-pointer transition-all duration-300 ${active ? 'scale-110 drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]' : 'hover:scale-105'} ${defected ? 'animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : ''}`}
      style={{
        width: 40, height: 40, transformStyle: 'preserve-3d',
        transform: `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), ${z}px)`,
      }}
      onClick={(e) => { e.stopPropagation(); if (onClick) onClick(); }}
    >
      {/* Base stem */}
      <div className="absolute w-2 h-12 bg-slate-400" style={{ transform: 'translate3d(19px, -6px, 0) rotateX(90deg)' }} />
      {/* Dish */}
      <div className="absolute w-12 h-12 rounded-full border-2 border-slate-300 shadow-inner flex items-center justify-center" style={{ backgroundColor: baseColor, transform: 'translate3d(-4px, -18px, 0) rotateX(60deg)' }}>
        <div className="w-2 h-2 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ backgroundColor: defected ? '#7f1d1d' : '#475569' }} />
      </div>
    </div>
  );
}

export default function Rover3DModel({ t, defectedParts = [], batteryLevel = 100, hideHeader = false }) {
  const [rotateX, setRotateX] = useState(-15);
  const [rotateY, setRotateY] = useState(45);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activePart, setActivePart] = useState(null);
  
  const startDrag = useRef({ x: 0, y: 0 });
  const currentRotate = useRef({ x: -15, y: 45 });
  const containerRef = useRef(null);

  // Components Configuration Mapping
  const componentsList = useMemo(() => ({
    camera: { label: t?.technology?.components?.cameraModule || '12MP Camera Module', icon: <FiCamera className="text-xl" />, color: '#06B6D4', specs: ['IMX477 Sensor', '4K @ 30fps', 'Disease Detection AI'] },
    gps: { label: t?.technology?.components?.gpsModule || 'RTK-GPS System', icon: <FiMapPin className="text-xl" />, color: '#8B5CF6', specs: ['±2cm Accuracy', 'Multi-GNSS', '10Hz Update Rate'] },
    rpi: { label: t?.technology?.components?.raspberryPi || 'AI Core (Raspberry Pi)', icon: <FiServer className="text-xl" />, color: '#22C55E', specs: ['Quad Core A72', '8GB RAM', 'ROS2 Core Logic'] },
    esp32: { label: t?.technology?.components?.esp32Mcu || 'Edge Node (ESP32)', icon: <FiCpu className="text-xl" />, color: '#3B82F6', specs: ['Dual-Core 240MHz', 'Real-time Sensor Hub', 'Motor Control'] },
    battery: { label: t?.technology?.components?.batteryPack || 'LiFePO4 Power Hub', icon: <FiBattery className="text-xl" />, color: '#F59E0B', specs: ['12V 20Ah', 'BMS Protected', 'Solar Rechargeable'] },
    motor: { label: t?.technology?.components?.motorSystem || '6-Wheel Drive System', icon: <FiActivity className="text-xl" />, color: '#64748B', specs: ['High Torque DC Motors', 'Tracked Suspension', 'PWM Drive'] },
    sensors: { label: t?.technology?.components?.moistureSensor || 'Soil Analytics Suite', icon: <HiOutlineBeaker className="text-xl" />, color: '#EC4899', specs: ['Capacitive Moisture', 'pH Sensing', 'RS485 NPK Node'] },
    sprayer: { label: t?.technology?.components?.precisionSprayer || 'Precision Sprayer', icon: <FiTarget className="text-xl" />, color: '#EF4444', specs: ['PWM Micro-Nozzles', 'Targeted Delivery', 'Anti-Drift Technology'] },
  }), [t]);

  // Handle Dragging to rotate the 3D scene
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setAutoRotate(false);
    startDrag.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startDrag.current.x;
    const dy = e.clientY - startDrag.current.y;
    setRotateX(Math.max(-80, Math.min(80, currentRotate.current.x - dy * 0.5)));
    setRotateY(currentRotate.current.y + dx * 0.5);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      currentRotate.current = { x: rotateX, y: rotateY };
    }
  };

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
    setRotateX(Math.max(-80, Math.min(80, currentRotate.current.x - dy * 0.5)));
    setRotateY(currentRotate.current.y + dx * 0.5);
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, [isDragging, rotateX, rotateY]);

  // Auto Rotate logic
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    let animId;
    const update = () => {
      setRotateY(prev => {
        const speed = batteryLevel < 20 ? 0.1 : 0.3; // Rotate slower if low battery
        const next = (prev + speed) % 360;
        currentRotate.current.y = next;
        return next;
      });
      animId = requestAnimationFrame(update);
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [autoRotate, isDragging]);

  const activeComp = activePart ? componentsList[activePart] : null;

  return (
    <section className={`relative px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden flex flex-col items-center ${hideHeader ? 'py-8' : 'py-24 min-h-screen'}`}>
      <div className={`absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.05)_0%,transparent_70%)] ${batteryLevel < 20 ? 'opacity-30' : 'opacity-100'}`} />
      
      {/* Header */}
      {!hideHeader && (
        <div className="text-center z-10 mb-8 w-full flex flex-col items-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-semibold tracking-wider uppercase mb-4">
            {t?.technology?.digitalTwinTechnology || 'Interactive Digital Twin'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            {t?.technology?.systemArchitecture || '360° Rover Architecture'}
          </h2>
          <p className="text-[#9CA3AF] mt-4 max-w-xl text-center text-sm">
            {t?.technology?.exploreSpecs || 'Drag to rotate the 3D model. Click any highlighted component to inspect its hardware specifications and role in the system.'}
          </p>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`mt-4 px-3 py-1.5 rounded-md text-xs font-medium border transition-all duration-300 flex items-center gap-1.5 mx-auto ${
              autoRotate
                ? 'bg-[#22C55E]/10 border-[#22C55E]/30 text-[#22C55E]'
                : 'bg-white/5 border-white/10 text-[#9CA3AF] hover:bg-white/10'
            }`}
          >
            <FiRefreshCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
            {autoRotate ? t?.dashboard?.autoRotating || 'Auto Rotating' : t?.dashboard?.rotatePaused || 'Rotate Paused'}
          </button>
        </div>
      )}

      {/* Main 3D Canvas Area */}
      <div className={`relative w-full max-w-5xl ${hideHeader ? 'h-[400px]' : 'h-[600px]'} flex items-center justify-center transition-opacity duration-1000 ${batteryLevel < 20 ? 'opacity-70' : 'opacity-100'}`}>
        
        {/* The 3D Scene */}
        <div
          ref={containerRef}
          className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing flex items-center justify-center"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          style={{ perspective: '1200px' }}
        >
          <div
            className="relative w-0 h-0"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out'
            }}
          >
            {/* Ground Grid for depth reference */}
            <div 
              className="absolute pointer-events-none opacity-30"
              style={{
                width: 600, height: 600,
                transform: 'translate3d(-300px, 120px, -300px) rotateX(90deg)',
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }}
            />

            {/* ROVER ASSEMBLY */}
            
            {/* 1. Main Chassis (RPi inside) */}
            <Box3D 
              w={140} h={80} d={220} 
              color="#334155" // Slate-700
              onClick={() => setActivePart('rpi')}
              active={activePart === 'rpi'}
              defected={defectedParts.includes('rpi')}
              label="AI Core"
            />

            {/* 2. Front Faceted Dome (Camera) */}
            <Dome3D
              w={120} h={60} d={40}
              color="#475569" // Slate-600
              z={130} y={10} // Positioned at the front face
              rx={0} ry={0} rz={0}
              onClick={() => setActivePart('camera')}
              active={activePart === 'camera'}
              defected={defectedParts.includes('camera')}
              label="Vision System"
            />

            {/* 3. Top Control Box (ESP32) */}
            <Box3D 
              w={100} h={20} d={120} 
              color="#1e293b" // Slate-800
              y={-50} z={0} // Sitting on top
              onClick={() => setActivePart('esp32')}
              active={activePart === 'esp32'}
              defected={defectedParts.includes('esp32')}
              label="Edge Node"
            />

            {/* 4. Rear Battery Pack */}
            <Box3D 
              w={120} h={50} d={40} 
              color="#0f172a" // Slate-900
              y={-15} z={-130} // Sticking out the back
              onClick={() => setActivePart('battery')}
              active={activePart === 'battery'}
              defected={defectedParts.includes('battery')}
              label="Power Pack"
            />

            {/* 5. 6 Wheels */}
            <Wheels 
              chassisW={140} chassisH={80} chassisD={220} 
              color="#020617" // Slate-950 (dark rubber)
              onWheelClick={() => setActivePart('motor')}
              activePart={activePart}
              defected={defectedParts.includes('motor')}
            />

            {/* 6. GPS Radar Dish */}
            <RadarDish 
              x={0} y={-80} z={30}
              onClick={() => setActivePart('gps')}
              active={activePart === 'gps'}
              defected={defectedParts.includes('gps')}
            />

            {/* 7. Solar Panel */}
            <SolarPanel 
              x={0} y={-85} z={-50} 
              rx={15} ry={0} rz={0} // Angled backwards
              onClick={() => setActivePart('battery')}
              active={activePart === 'battery'}
              defected={defectedParts.includes('solar')}
            />

            {/* 8. Underbelly Sensors & Sprayer */}
            {/* Sensor Probe */}
            <Box3D 
              w={10} h={30} d={10} 
              color="#ec4899" // Pinkish to spot it
              y={55} z={60}
              onClick={() => setActivePart('sensors')}
              active={activePart === 'sensors'}
              defected={defectedParts.includes('sensors')}
            />
            {/* Sprayer Nozzle */}
            <Box3D 
              w={40} h={15} d={15} 
              color="#ef4444" // Reddish
              y={45} z={-80}
              onClick={() => setActivePart('sprayer')}
              active={activePart === 'sprayer'}
              defected={defectedParts.includes('sprayer')}
            />

          </div>
        </div>

        {/* Floating Side Info Panel */}
        <AnimatePresence>
          {activePart && activeComp && (
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className="absolute right-4 top-10 sm:right-8 lg:right-12 w-72 z-50 pointer-events-auto"
            >
              <div 
                className="p-5 rounded-2xl border bg-[#111827]/90 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
                style={{ borderColor: `${activeComp.color}40` }}
              >
                {/* Close Button */}
                <button 
                  onClick={() => setActivePart(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                  <FiX />
                </button>

                {/* Decorative glow */}
                <div 
                  className="absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl -z-10 opacity-30"
                  style={{ backgroundColor: activeComp.color }}
                />

                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{ backgroundColor: `${activeComp.color}15`, borderColor: `${activeComp.color}30`, color: activeComp.color }}
                  >
                    {activeComp.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white leading-tight pr-6">{activeComp.label}</h3>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Hardware Specs</div>
                  {activeComp.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-200">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeComp.color }} />
                      {spec}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400">
                  <FiInfo className="flex-shrink-0" />
                  <span>Real component used in AgroAI Rover construction.</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions Overlay */}
        {!activePart && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 z-20 pointer-events-none"
          >
            <div className="px-4 py-2 rounded-full bg-black/50 border border-white/10 backdrop-blur-md text-xs text-white/70 font-mono flex items-center gap-2 shadow-lg">
              <FiActivity className="animate-pulse text-green-400" />
              SYSTEM ONLINE • INTERACT TO INSPECT
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
