import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import { Link } from 'react-router-dom';

/* ─── Animated Counterhook ─── */
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 2 === 0 ? 'rgba(34, 197, 94, 0.25)' : 'rgba(6, 182, 212, 0.2)',
          }}
          animate={{
            y: [0, -40, 10, -20, 0],
            x: [0, 15, -15, 20, 0],
            opacity: [0.1, 0.6, 0.2, 0.5, 0.1],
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

export default function Hero({
  title,
  subtitle,
  description,
  badge,
  primaryButton,
  secondaryButton,
  image
}) {
  // Framer Motion Letter Stagger Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.15
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <section className="min-h-[85vh] lg:min-h-screen flex items-center relative overflow-hidden bg-[#020617] pt-28 lg:pt-20 px-4 sm:px-6 lg:px-8">
      {/* Background Grids and Glowing Radial Vectors */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_50%,rgba(34,197,94,0.06)_0%,transparent_60%),radial-gradient(ellipse_60%_50%_at_85%_35%,rgba(6,182,212,0.04)_0%,transparent_60%)] pointer-events-none" />
      
      {/* Neural grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <FloatingParticles />

      <div className="relative z-10 max-w-7xl mx-auto w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {badge && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E] text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                  {badge}
                </span>
              </motion.div>
            )}

            {/* Subtitle */}
            {subtitle && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xs sm:text-sm font-mono font-bold text-[#06B6D4] uppercase tracking-widest block"
              >
                {subtitle}
              </motion.span>
            )}

            {/* Letter reveal title animation */}
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.12] tracking-tight text-[#F9FAFB]"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {title.split('').map((char, index) => (
                <motion.span key={index} variants={letterVariants} className="inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Description - Fades up */}
            {description && (
              <motion.p
                className="text-sm sm:text-base text-[#9CA3AF] max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {description}
              </motion.p>
            )}

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              {primaryButton && (
                <Link
                  to={primaryButton.path}
                  className="group inline-flex items-center gap-2 px-6.5 py-3.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold text-xs transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.3)] hover:scale-[1.03] active:scale-[0.98]"
                >
                  {primaryButton.label}
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
              {secondaryButton && (
                <Link
                  to={secondaryButton.path}
                  className="group inline-flex items-center gap-2 px-6.5 py-3.5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm text-[#F9FAFB] font-semibold text-xs transition-all duration-300 hover:bg-white/10 hover:border-white/25 hover:scale-[1.03] active:scale-[0.98]"
                >
                  {secondaryButton.icon === 'play' && <FiPlay className="text-[#06B6D4]" />}
                  {secondaryButton.label}
                </Link>
              )}
            </motion.div>
          </div>

          {/* Right Column Illustration */}
          {image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-5 flex items-center justify-center relative w-full"
            >
              {image}
            </motion.div>
          )}

        </div>
      </div>
      
      {/* Bottom gradient border overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none" />
    </section>
  );
}
