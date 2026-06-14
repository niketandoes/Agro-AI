import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrendChart({ t }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  // Mock 7-day trend data
  const data = [
    { day: 'Mon', moisture: 60, ph: 6.4 },
    { day: 'Tue', moisture: 62, ph: 6.5 },
    { day: 'Wed', moisture: 68, ph: 6.8 }, // Current day peek
    { day: 'Thu', moisture: 65, ph: 6.7 },
    { day: 'Fri', moisture: 58, ph: 6.6 },
    { day: 'Sat', moisture: 55, ph: 6.5 },
    { day: 'Sun', moisture: 52, ph: 6.4 },
  ];

  // SVG dimensions
  const width = 800;
  const height = 250;
  const padding = { top: 40, bottom: 40, left: 40, right: 40 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  // Scales
  const getX = (index) => padding.left + (index * (graphWidth / (data.length - 1)));
  const getYMoisture = (val) => padding.top + graphHeight - ((val - 40) / (80 - 40)) * graphHeight; // Scale 40-80
  const getYPh = (val) => padding.top + graphHeight - ((val - 6.0) / (7.5 - 6.0)) * graphHeight; // Scale 6.0-7.5

  // Generate path strings
  const moisturePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getYMoisture(d.moisture)}`).join(' ');
  const phPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getYPh(d.ph)}`).join(' ');

  // Generate Area under moisture
  const moistureArea = `${moisturePath} L ${getX(data.length - 1)} ${padding.top + graphHeight} L ${padding.left} ${padding.top + graphHeight} Z`;

  return (
    <div className="w-full rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">
            {t?.dashboard?.metricsTrend || '7-Day Trend Analysis'}
          </span>
          <h2 className="text-lg font-bold text-[#F9FAFB]">
            {t?.dashboard?.soilHealthTrends || 'Soil Health Trends'}
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-[#9CA3AF]">Moisture (%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            <span className="text-[#9CA3AF]">pH Level</span>
          </div>
        </div>
      </div>

      <div className="w-full overflow-x-auto overflow-y-hidden scrollbar-hide">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[600px] h-full overflow-visible">
          
          {/* Defs for gradients */}
          <defs>
            <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => {
            const y = padding.top + (graphHeight / 4) * i;
            return (
              <g key={`grid-y-${i}`}>
                <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <text x={padding.left - 10} y={y + 4} fill="#6B7280" fontSize="10" textAnchor="end">{80 - i * 10}</text>
                <text x={width - padding.right + 10} y={y + 4} fill="#6B7280" fontSize="10" textAnchor="start">{(7.5 - i * 0.375).toFixed(1)}</text>
              </g>
            );
          })}

          {/* Area Fill */}
          <motion.path
            d={moistureArea}
            fill="url(#moistureGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          {/* Lines */}
          <motion.path
            d={moisturePath}
            fill="none"
            stroke="#06B6D4"
            strokeWidth="3"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          <motion.path
            d={phPath}
            fill="none"
            stroke="#C084FC"
            strokeWidth="2"
            strokeDasharray="6 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
          />

          {/* Data Points and Interactions */}
          {data.map((d, i) => {
            const cx = getX(i);
            const cyMoisture = getYMoisture(d.moisture);
            const cyPh = getYPh(d.ph);
            
            return (
              <g key={`points-${i}`}>
                {/* Vertical Hover Line */}
                <line 
                  x1={cx} y1={padding.top} 
                  x2={cx} y2={height - padding.bottom} 
                  stroke={hoverIndex === i ? 'rgba(255,255,255,0.2)' : 'transparent'} 
                  strokeWidth="2" 
                />
                
                {/* Points */}
                <motion.circle 
                  cx={cx} cy={cyMoisture} r={hoverIndex === i ? 6 : 4} 
                  fill="#030712" stroke="#06B6D4" strokeWidth="2" 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 + i * 0.1 }}
                />
                <motion.circle 
                  cx={cx} cy={cyPh} r={hoverIndex === i ? 5 : 3} 
                  fill="#030712" stroke="#C084FC" strokeWidth="2" 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 + i * 0.1 }}
                />

                {/* X-axis labels */}
                <text x={cx} y={height - 15} fill={hoverIndex === i ? '#F9FAFB' : '#9CA3AF'} fontSize="11" textAnchor="middle" fontWeight={hoverIndex === i ? 'bold' : 'normal'}>
                  {d.day}
                </text>

                {/* Invisible Hover Area */}
                <rect 
                  x={cx - (graphWidth / (data.length - 1)) / 2} 
                  y={0} 
                  width={graphWidth / (data.length - 1)} 
                  height={height} 
                  fill="transparent"
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                  className="cursor-crosshair"
                />
              </g>
            );
          })}

          {/* Hover Tooltip */}
          <AnimatePresence>
            {hoverIndex !== null && (
              <motion.g
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <rect 
                  x={Math.min(getX(hoverIndex) - 45, width - 100)} 
                  y={padding.top - 35} 
                  width="90" height="45" 
                  rx="6" 
                  fill="#111827" 
                  stroke="rgba(255,255,255,0.1)" 
                />
                <text x={Math.min(getX(hoverIndex), width - 55)} y={padding.top - 20} fill="#06B6D4" fontSize="10" textAnchor="middle" fontWeight="bold">
                  {data[hoverIndex].moisture}%
                </text>
                <text x={Math.min(getX(hoverIndex), width - 55)} y={padding.top - 5} fill="#C084FC" fontSize="10" textAnchor="middle" fontWeight="bold">
                  pH {data[hoverIndex].ph}
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </div>
    </div>
  );
}
