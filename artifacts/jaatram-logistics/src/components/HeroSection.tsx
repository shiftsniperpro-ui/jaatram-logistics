import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, TrendingUp, Users, MapPin, Clock, CheckCircle } from 'lucide-react';

// Uploaded brand images
import slide1 from '@assets/ChatGPT_Image_Jul_1,_2026,_09_57_12_PM_1782958145651.png';
import slide2 from '@assets/ChatGPT_Image_Jul_1,_2026,_09_57_48_PM_1782958145651.png';
import slide3 from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_06_PM_1782958145661.png';
import slide4 from '@assets/ChatGPT_Image_Jul_1,_2026,_10_01_08_PM_1782958145661.png';
import slide5 from '@assets/ChatGPT_Image_Jul_1,_2026,_10_02_21_PM_1782958145662.png';
// Generated cinematic images
import slide6 from '@assets/generated_images/hero_van_highway.jpg';
import slide7 from '@assets/generated_images/hero_warehouse.jpg';
import slide8 from '@assets/generated_images/hero_fleet_dusk.jpg';
import slide9 from '@assets/generated_images/hero_delivery.jpg';

const slides = [slide1, slide6, slide2, slide7, slide3, slide8, slide4, slide9, slide5];

const stats = [
  { value: '6,000+', label: 'Deliveries / Month', icon: TrendingUp },
  { value: '140+',   label: 'Team Members',        icon: Users },
  { value: '3',      label: 'Provinces Served',     icon: MapPin },
  { value: '7 Days', label: 'Operations',           icon: Clock },
  { value: '99%',    label: 'On-Time Delivery',     icon: CheckCircle },
];

// Fixed particle data so it doesn't randomise on every render
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  w: (((i * 37 + 13) % 5) + 1.5),
  left: ((i * 41 + 7) % 97),
  top: ((i * 53 + 11) % 95),
  dur: (((i * 17 + 5) % 10) + 8),
  delay: -((i * 23) % 10),
}));

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  // Mount reveal
  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    const id = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  // Subtle mouse parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { width, height, left, top } = sectionRef.current!.getBoundingClientRect();
    const rx = ((e.clientX - left) / width - 0.5) * 20;
    const ry = ((e.clientY - top) / height - 0.5) * 12;
    setParallax({ x: rx, y: ry });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col justify-center overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── Slideshow background ── */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.div
            key={current}
            className="absolute inset-0 hero-ken-burns"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            style={{
              transform: `translate(${parallax.x * 0.4}px, ${parallax.y * 0.4}px) scale(1.08)`,
              transition: 'transform 0.8s ease-out',
            }}
          >
            <img
              src={slides[current]}
              alt=""
              aria-hidden
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark navy overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(8,28,46,0.82) 0%, rgba(8,28,46,0.58) 55%, rgba(8,28,46,0.75) 100%)',
          }}
        />
        {/* Bottom vignette for stats legibility */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(8,28,46,0.95) 0%, transparent 35%)',
          }}
        />
        {/* Side vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 120% 100% at 20% 50%, transparent 40%, rgba(8,28,46,0.55) 100%)',
          }}
        />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {PARTICLES.map(p => (
          <span
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.w + 'px',
              height: p.w + 'px',
              left: p.left + '%',
              top: p.top + '%',
              background: '#D4AF37',
              opacity: 0.18,
              animation: `heroFloat ${p.dur}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ── Slide counter dots ── */}
      <div className="absolute top-1/2 right-6 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === current ? '8px' : '5px',
              height: i === current ? '8px' : '5px',
              background: i === current ? '#D4AF37' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="relative z-20 container mx-auto px-6 lg:px-16 pt-28 pb-48">
        <motion.div
          initial="hidden"
          animate={isLoaded ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.13 } },
          }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <span
              className="text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full border"
              style={{ color: '#D4AF37', borderColor: 'rgba(212,175,55,0.4)', background: 'rgba(212,175,55,0.08)' }}
            >
              PRECISION &nbsp;•&nbsp; SPEED &nbsp;•&nbsp; TRUST
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
            className="font-heading font-bold text-white leading-[1.08] mb-7"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.5rem)' }}
          >
            Reliable Last-Mile<br />
            Delivery Solutions<br />
            <span style={{ color: '#D4AF37' }}>Across Canada</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } } }}
            className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl"
          >
            Professional logistics, parcel delivery, fleet management and business delivery solutions built for growing companies across Canada.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } } }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/quote"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-base overflow-hidden transition-all duration-300"
              style={{ background: '#D4AF37', color: '#081C2E' }}
            >
              <span className="relative z-10">Get a Quote</span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(255,255,255,0.18)' }} />
            </Link>
            <Link
              href="/partnerships"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-base border-2 text-white transition-all duration-300"
              style={{ borderColor: 'rgba(255,255,255,0.45)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.8)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = '';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.45)';
              }}
            >
              Become a Partner
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Glassmorphism stats card ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
        className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-0"
      >
        <div
          className="mx-auto max-w-5xl rounded-t-2xl border border-b-0 py-6 px-6"
          style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            borderColor: 'rgba(255,255,255,0.12)',
            boxShadow: '0 -8px 40px rgba(0,0,0,0.3)',
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 divide-x-0 md:divide-x md:divide-white/10">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.85 + i * 0.09 }}
                className="flex flex-col items-center text-center px-2"
              >
                <s.icon size={18} style={{ color: '#D4AF37', marginBottom: '6px', opacity: 0.85 }} />
                <div className="font-heading font-bold text-2xl md:text-3xl text-white tracking-tight">
                  {s.value}
                </div>
                <div className="text-xs font-medium tracking-wide uppercase mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute bottom-[140px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 hidden md:flex"
        style={{ color: 'rgba(255,255,255,0.45)' }}
      >
        <span className="text-[10px] font-bold tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}
