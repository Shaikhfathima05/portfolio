import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import './SkillAnimations.css';

/* ============ ShinyText ============ */
export function ShinyText({ children, color = '#1e1e2e', className = '' }) {
  return (
    <span className={className} style={{ position: 'relative', color }}>
      {children}
      <span
        className="shiny-text"
        style={{
          position: 'absolute',
          inset: 0,
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {children}
      </span>
    </span>
  );
}

/* ============ SparklesText ============ */
export function SparklesText({ children, color = '#1e1e2e', sparkleColor = '#16a34a', className = '' }) {
  const sparkles = useMemo(() => {
    return Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 6 + Math.random() * 8,
    }));
  }, []);

  return (
    <span className={`sparkles-text ${className}`} style={{ color }}>
      {children}
      {sparkles.map((s) => (
        <svg
          key={s.id}
          className="sparkle"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
          viewBox="0 0 24 24"
          fill={sparkleColor}
        >
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
        </svg>
      ))}
    </span>
  );
}

/* ============ BorderBeam ============ */
export function BorderBeam({ children, bgColor = '#fffbeb', beamColor = '#fbbf24', className = '' }) {
  return (
    <div className={`border-beam-wrapper ${className}`} style={{ background: bgColor, '--beam-color': beamColor }}>
      <div className="border-beam-inner h-full w-full">
        {children}
      </div>
    </div>
  );
}

/* ============ MagicCard (shimmer hover border) ============ */
export function MagicCard({ children }) {
  return (
    <div className="magic-card-wrapper">
      <div className="magic-card-shimmer" />
      <div className="magic-card-inner">
        {children}
      </div>
    </div>
  );
}

/* ============ Meteors ============ */
export function Meteors({ count = 6, color = 'rgba(0,0,0,0.08)' }) {
  const meteors = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${10 + Math.random() * 80}%`,
      top: `${-10 - Math.random() * 20}%`,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 5,
    }));
  }, [count]);

  return (
    <div className="meteors-container">
      {meteors.map((m) => (
        <div
          key={m.id}
          className="meteor"
          style={{
            left: m.left,
            top: m.top,
            background: `linear-gradient(to bottom, ${color}, transparent)`,
            color: color,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ============ Spotlight (mouse-follow hover) ============ */
export function Spotlight({ children, color = 'rgba(37, 99, 235, 0.08)', className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
    >
      <div
        className="spotlight-effect"
        style={{
          background: `radial-gradient(350px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ============ AnimatedList (staggered scroll-in) ============ */
export function AnimatedList({ children, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: i * 0.12, ease: 'easeOut' }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/* ============ Staggered Card Container ============ */
export function StaggeredCards({ children, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/* ============ GridPattern ============ */
export function GridPattern({ width = 40, height = 40 }) {
  return (
    <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] z-0">
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full stroke-white/10 fill-white/5">
        <defs>
          <pattern
            id="grid-pattern"
            width={width}
            height={height}
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path
              d={`M.5 ${height}V.5H${width}`}
              fill="none"
              strokeDasharray={0}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#grid-pattern)" />
      </svg>
    </div>
  );
}

/* ============ NumberTicker ============ */
export function NumberTicker({ value, duration = 2, className = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(value.toString().replace(/[^0-9]/g, ''));
    if (isNaN(end)) return;
    const totalFrames = duration * 60;
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(end * (1 - Math.pow(1 - progress, 3)));
      setCount(currentCount);
      if (frame === totalFrames) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span ref={ref} className={className}>{count}{value.toString().replace(/[0-9]/g, '')}</span>;
}
