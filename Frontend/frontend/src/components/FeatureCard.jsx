import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const STATUS_BADGES = {
  healthy: { bg: 'bg-[#22C55E]/10', border: 'border-[#22C55E]/30', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
  online: { bg: 'bg-[#22C55E]/10', border: 'border-[#22C55E]/30', text: 'text-[#22C55E]', dot: 'bg-[#22C55E]' },
  warning: { bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30', text: 'text-[#F59E0B]', dot: 'bg-[#F59E0B]' },
  critical: { bg: 'bg-[#EF4444]/10', border: 'border-[#EF4444]/30', text: 'text-[#EF4444]', dot: 'bg-[#EF4444]' },
  offline: { bg: 'bg-[#6B7280]/10', border: 'border-[#6B7280]/30', text: 'text-[#6B7280]', dot: 'bg-[#6B7280]' }
};

export default function FeatureCard({
  icon,
  title,
  description,
  status,
  color = '#22C55E', // Accent glow color code
  value,
  progress,
  metric,
  actionLabel,
  onActionClick
}) {
  const activeStatus = status ? STATUS_BADGES[status.toLowerCase()] : null;

  return (
    <motion.div
      className="relative p-6 rounded-2xl border border-white/[0.06] bg-[#0f172a]/60 backdrop-blur-xl flex flex-col justify-between overflow-hidden shadow-xl"
      whileHover={{
        y: -4,
        scale: 1.01,
        borderColor: `${color}40`,
        boxShadow: `0 10px 30px -10px ${color}15, 0 1px 3px 0 ${color}10`,
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Visual Accent Glow Overlay */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none opacity-20"
        style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
      />

      <div>
        {/* Header containing Icon + Status Badge */}
        <div className="flex justify-between items-start mb-4">
          {icon && (
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10"
              style={{ color }}
            >
              {icon}
            </div>
          )}

          {activeStatus && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border font-mono uppercase tracking-wider ${activeStatus.bg} ${activeStatus.border} ${activeStatus.text}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeStatus.dot}`} />
              {status}
            </span>
          )}
        </div>

        {/* Title & Desc */}
        <h3 className="text-base font-bold text-[#F9FAFB] tracking-wide">{title}</h3>
        {description && <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">{description}</p>}

        {/* Dynamic Metric Value */}
        {value && (
          <div className="my-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#F9FAFB] tracking-tight">{value}</span>
            {metric && <span className="text-[10px] text-[#9CA3AF] font-semibold uppercase tracking-wider">{metric}</span>}
          </div>
        )}

        {/* Optional Progress Bar */}
        {progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-mono mb-1 text-[#9CA3AF]">
              <span>Coverage / Completion</span>
              <span className="font-bold text-[#F9FAFB]">{progress}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Action Trigger */}
      {actionLabel && (
        <div className="mt-5 pt-3 border-t border-white/5">
          <button
            onClick={onActionClick}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#22C55E] hover:text-[#06B6D4] transition-colors"
          >
            {actionLabel}
            <FiArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      )}

    </motion.div>
  );
}
