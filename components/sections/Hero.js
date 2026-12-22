'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Download } from 'lucide-react';
import { site } from '../../data/site';

const CONVERGE_EPSILON = 0.5;
// The 16:9 hero is cropped with object-cover, so on portrait screens it renders ~1.78x the viewport height wide.
const HERO_IMAGE_SIZES = '(orientation: portrait) 178vh, 100vw';

const degToRad = (deg) => (deg * Math.PI) / 180;
const polarToCart = (cx, cy, r, angleDeg) => {
  const rad = degToRad(angleDeg);
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
};

const CX = -110;
const CY = 300;

const ARC_LAYOUT = [
  { radius: 330, startAngle: -92, endAngle: 16, dotAngle: -46 },
  { radius: 395, startAngle: -56, endAngle: 60, dotAngle: 2 },
  { radius: 460, startAngle: -14, endAngle: 72, dotAngle: 44 },
];

const computedArcs = ARC_LAYOUT.map((layout, i) => {
  const stats = site.heroStats[i] || { number: '0', suffix: '', label: '' };
  const arc = { ...layout, ...stats };
  const deltaDeg = arc.endAngle - arc.startAngle;
  const deltaRad = degToRad(deltaDeg);
  const arcLength = Number((arc.radius * deltaRad).toFixed(2));
  const start = polarToCart(CX, CY, arc.radius, arc.startAngle);
  const end = polarToCart(CX, CY, arc.radius, arc.endAngle);
  const dot = polarToCart(CX, CY, arc.radius, arc.dotAngle);
  const d = `M ${start.x} ${start.y} A ${arc.radius} ${arc.radius} 0 0 1 ${end.x} ${end.y}`;

  const lineDelay = Number((0.4 + i * 0.22).toFixed(2));
  const markDelay = Number((lineDelay + 0.9).toFixed(2));
  const ringDelay = Number((markDelay + 0.3).toFixed(2));
  const numDelay = Number((markDelay + 0.15).toFixed(2));
  const labelDelay = Number((markDelay + 0.3).toFixed(2));

  return {
    ...arc,
    arcLength,
    start,
    end,
    dot,
    d,
    lineDelay,
    markDelay,
    ringDelay,
    numDelay,
    labelDelay,
    gradId: `arc-grad-${i}`,
  };
});

function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end);
      return undefined;
    }

    let frame = null;
    let startTime = null;
    const tick = (now) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const delay = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, 600);

    return () => {
      clearTimeout(delay);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return value;
}

function StatChip({ stat }) {
  const value = useCountUp(stat.number);

  return (
    <div className="stat-chip flex-1 min-w-0 border border-white/15 bg-black/40 backdrop-blur-sm px-1.5 sm:px-2 py-3 text-center">
      <p className="text-base sm:text-lg font-semibold text-white leading-none mb-1 tabular-nums">
        {value}
        <span className="text-[10px] sm:text-xs align-super">{stat.suffix}</span>
      </p>
      <p className="text-[9px] sm:text-[10px] uppercase tracking-wide text-white/60 leading-tight break-words">
        {stat.label}
      </p>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const maskLayerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mask = maskLayerRef.current;
    const grid = gridRef.current;
    if (!section || !mask || !grid) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canHover || reducedMotion) {
      mask.classList.remove('spot-off');
      if (!canHover) mask.classList.add('spot-touch');
      mask.classList.add(reducedMotion ? 'spot-static' : 'spot-drift');
    }
    if (reducedMotion) return undefined;

    const p = {
      targetMouseX: -999,
      targetMouseY: -999,
      currentMouseX: -999,
      currentMouseY: -999,
      targetGridX: 0,
      targetGridY: 0,
      currentGridX: 0,
      currentGridY: 0,
    };
    let animId = null;
    let inView = true;
    let spotOff = canHover;
    // Touch: 'drift' (CSS animation) -> 'follow' (finger) -> 'return' (ease back to the drift start) -> 'drift'.
    let touchMode = 'drift';
    let returnTimer = null;

    const resumeDrift = () => {
      clearTimeout(returnTimer);
      mask.style.removeProperty('--mx');
      mask.style.removeProperty('--my');
      mask.classList.add('spot-drift');
      touchMode = 'drift';
    };

    const renderLoop = () => {
      p.currentMouseX += (p.targetMouseX - p.currentMouseX) * 0.1;
      p.currentMouseY += (p.targetMouseY - p.currentMouseY) * 0.1;
      p.currentGridX += (p.targetGridX - p.currentGridX) * 0.06;
      p.currentGridY += (p.targetGridY - p.currentGridY) * 0.06;

      grid.style.transform = `translate3d(${p.currentGridX.toFixed(2)}px, ${p.currentGridY.toFixed(2)}px, 0)`;

      const x = Math.round(p.currentMouseX);
      const y = Math.round(p.currentMouseY);
      const off = x < -500 || y < -500;
      if (off !== spotOff) {
        mask.classList.toggle('spot-off', off);
        spotOff = off;
      }
      if (!off) {
        mask.style.setProperty('--mx', `${x}px`);
        mask.style.setProperty('--my', `${y}px`);
      }

      const settled =
        Math.abs(p.targetMouseX - p.currentMouseX) < CONVERGE_EPSILON &&
        Math.abs(p.targetMouseY - p.currentMouseY) < CONVERGE_EPSILON &&
        Math.abs(p.targetGridX - p.currentGridX) < CONVERGE_EPSILON &&
        Math.abs(p.targetGridY - p.currentGridY) < CONVERGE_EPSILON;

      if (settled && touchMode === 'return') resumeDrift();
      animId = settled ? null : requestAnimationFrame(renderLoop);
    };

    const start = () => {
      if (animId === null && inView) animId = requestAnimationFrame(renderLoop);
    };

    const handlePointerMove = (e) => {
      if (!inView) return;
      const top = section.getBoundingClientRect().top;
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;

      p.targetMouseX = e.clientX;
      p.targetMouseY = e.clientY - top;
      p.targetGridX = (e.clientX / width - 0.5) * 16;
      p.targetGridY = (e.clientY / height - 0.5) * 16;
      start();
    };

    const handlePointerLeave = () => {
      p.targetMouseX = -999;
      p.targetMouseY = -999;
      p.targetGridX = 0;
      p.targetGridY = 0;
      start();
    };

    const handleTouch = (e) => {
      const touch = e.touches[0];
      if (!touch || !inView) return;
      if (touchMode === 'drift') {
        // Pick up from wherever the drift animation currently is so the spot doesn't jump.
        const cs = getComputedStyle(mask);
        p.currentMouseX = (parseFloat(cs.getPropertyValue('--sx')) / 100) * mask.clientWidth;
        p.currentMouseY = (parseFloat(cs.getPropertyValue('--sy')) / 100) * mask.clientHeight;
        mask.style.setProperty('--mx', `${Math.round(p.currentMouseX)}px`);
        mask.style.setProperty('--my', `${Math.round(p.currentMouseY)}px`);
        mask.classList.remove('spot-drift');
      }
      clearTimeout(returnTimer);
      touchMode = 'follow';
      p.targetMouseX = touch.clientX;
      p.targetMouseY = touch.clientY - section.getBoundingClientRect().top;
      start();
    };

    const handleTouchEnd = (e) => {
      if (touchMode !== 'follow' || e.touches.length) return;
      clearTimeout(returnTimer);
      returnTimer = setTimeout(() => {
        p.targetMouseX = mask.clientWidth * 0.5;
        p.targetMouseY = mask.clientHeight * 0.3;
        touchMode = 'return';
        start();
      }, 1200);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!canHover) mask.classList.toggle('spot-paused', !inView);
      if (!inView && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      if (!inView && touchMode !== 'drift') resumeDrift();
    });
    observer.observe(section);

    if (canHover) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    } else {
      section.addEventListener('touchstart', handleTouch, { passive: true });
      section.addEventListener('touchmove', handleTouch, { passive: true });
      section.addEventListener('touchend', handleTouchEnd, { passive: true });
      section.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    }

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      clearTimeout(returnTimer);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      section.removeEventListener('touchstart', handleTouch);
      section.removeEventListener('touchmove', handleTouch);
      section.removeEventListener('touchend', handleTouchEnd);
      section.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen min-h-[100dvh] overflow-hidden bg-black select-none"
      aria-label="Hero Section"
    >
      <div
        ref={gridRef}
        className="absolute -inset-8 z-0 pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="tech-grid-pattern"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#64748b"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid-pattern)" />
        </svg>
      </div>

      <div className="absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 animate-ken-burns will-change-transform">
          <Image
            src={site.heroImages.base}
            alt=""
            fill
            priority
            sizes={HERO_IMAGE_SIZES}
            className="object-cover object-[center_20%] sm:object-center"
          />
        </div>
        <div className="absolute inset-0 bg-red-950/20 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-tr from-red-950/30 via-transparent to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 sm:via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 sm:from-black/70 via-black/30 sm:via-black/20 to-transparent" />
      </div>

      <div
        ref={maskLayerRef}
        className="hero-spot spot-off absolute inset-0 z-30 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src={site.heroImages.alternate}
          alt=""
          fill
          sizes={HERO_IMAGE_SIZES}
          className="object-cover object-[center_20%] sm:object-center"
        />
        <div className="absolute inset-0 bg-red-900/10 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 sm:via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 sm:from-black/70 via-transparent to-transparent" />
      </div>

      <div
        className="absolute inset-y-0 right-0 z-40 pointer-events-none hidden lg:block w-[min(42vw,420px)] overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 380 700"
          preserveAspectRatio="xMaxYMid meet"
          className="h-full w-full max-w-full"
        >
          <defs>
            {computedArcs.map((arc) => (
              <linearGradient
                key={arc.gradId}
                id={arc.gradId}
                gradientUnits="userSpaceOnUse"
                x1={arc.start.x}
                y1={arc.start.y}
                x2={arc.end.x}
                y2={arc.end.y}
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="22%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="85%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>

          {computedArcs.map((arc) => (
            <g key={arc.label}>
              <path
                d={arc.d}
                fill="none"
                stroke={`url(#${arc.gradId})`}
                strokeWidth="1.1"
                className="arc-line"
                style={{
                  '--dash-len': arc.arcLength,
                  animationDelay: `${arc.lineDelay}s`,
                }}
              />
              <circle
                cx={arc.dot.x}
                cy={arc.dot.y}
                r="7"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1"
                className="arc-ring"
                style={{ animationDelay: `${arc.ringDelay}s` }}
              />
              <circle
                cx={arc.dot.x}
                cy={arc.dot.y}
                r="3.4"
                fill="#ffffff"
                className="arc-dot"
                style={{ animationDelay: `${arc.markDelay}s` }}
              />
              <text
                x={arc.dot.x - 14}
                y={arc.dot.y + 4}
                textAnchor="end"
                fill="#ffffff"
                fontSize="28"
                letterSpacing="-1"
                className="arc-text font-bold"
                style={{ animationDelay: `${arc.numDelay}s` }}
              >
                {arc.number}
                <tspan fontSize="16" dy="-9">
                  {arc.suffix}
                </tspan>
              </text>
              <text
                x={arc.dot.x - 14}
                y={arc.dot.y + 22}
                textAnchor="end"
                fill="#ffffff"
                fontSize="8"
                fontWeight="600"
                letterSpacing="1.5"
                opacity="0.8"
                className="arc-text uppercase"
                style={{ animationDelay: `${arc.labelDelay}s` }}
              >
                {arc.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-50 pointer-events-auto px-5 sm:px-8 md:px-12 pt-8 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-16 md:pb-24">
        <div className="max-w-lg md:max-w-xl">
          <p className="hero-rise delay-eyebrow text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-white/90 uppercase mb-2 sm:mb-4">
            <span className="md:hidden">{site.mobileTitle}</span>
            <span className="hidden md:inline">{site.title}</span>
          </p>

          <h1 className="hero-rise delay-heading text-3xl sm:text-5xl md:text-6xl leading-[1.08] tracking-[-0.06em] sm:tracking-[-0.08em] text-white font-normal mb-3 sm:mb-5">
            {site.name}
          </h1>

          <p className="hero-rise delay-paragraph text-sm sm:text-base text-white/90 leading-snug sm:leading-relaxed mb-3 sm:mb-3 font-medium">
            {site.pitch}
          </p>

          <p className="hero-rise delay-paragraph text-xs sm:text-sm text-white/70 leading-relaxed mb-4 sm:mb-8 font-light max-w-md line-clamp-2 sm:line-clamp-none">
            {site.shortBio}
          </p>

          <div
            className="hero-rise delay-paragraph flex lg:hidden items-stretch gap-2 mb-5"
            aria-label="Key stats"
          >
            {site.heroStats.map((stat) => (
              <StatChip key={stat.label} stat={stat} />
            ))}
          </div>

          <div className="hero-rise delay-cta flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
            <a
              href="#projects"
              className="cta-shine-btn inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg shadow-black/20 bg-white text-gray-900 font-semibold text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-black"
            >
              <span className="relative z-10">View My Projects</span>
              <span className="cta-shine-bar" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="press inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-white/60 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              Contact Me
            </a>
            <a
              href={site.cv.href}
              download={site.cv.filename}
              className="press inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 sm:py-3.5 text-white/80 font-semibold text-sm sm:text-base underline-offset-4 hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <a
            href="#about"
            className="hero-rise delay-cta scroll-cue md:hidden mt-4 mx-auto flex w-fit flex-col items-center gap-0.5 text-[10px] uppercase tracking-[0.2em] text-white/50"
            aria-label="Scroll to About section"
          >
            Scroll
            <ChevronDown size={16} className="scroll-cue-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}
