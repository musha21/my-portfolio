'use client';

import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { site } from '../../data/site';

function LogoIcon() {
  return (
    <svg
      viewBox="0 0 256 256"
      width="22"
      height="22"
      fill="#ffffff"
      aria-label="Portfolio logo"
      className="shrink-0"
    >
      <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
    </svg>
  );
}

function useActiveSection(hrefs) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = hrefs
      .map((href) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));

    const handleTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener('scroll', handleTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTop);
    };
  }, [hrefs]);

  return active;
}

function useScrolledPast(getThreshold) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      setScrolled(window.scrollY > getThreshold());
    };
    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [getThreshold]);

  return scrolled;
}

const navHrefs = site.nav.map((item) => item.href);
const heroThreshold = () => window.innerHeight * 0.8;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, width: 0, visible: false });
  const linkRefs = useRef({});
  const navItems = site.nav;
  const active = useActiveSection(navHrefs);
  const scrolled = useScrolledPast(heroThreshold);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? linkRefs.current[active] : null;
      setPill(
        el
          ? { x: el.offsetLeft, width: el.offsetWidth, visible: true }
          : (prev) => ({ ...prev, visible: false })
      );
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  const handleLinkClick = () => setIsOpen(false);

  const shellTone = scrolled
    ? 'bg-black/85 border-white/15 shadow-2xl shadow-black/70'
    : 'bg-black/60 border-white/10 shadow-2xl shadow-black/50';

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[70] flex items-center justify-between md:justify-center p-4 sm:p-5 pointer-events-none"
        role="banner"
      >
        <nav
          className={`nav-drop nav-shell relative hidden md:flex items-center gap-1 backdrop-blur-md rounded-full pl-3 pr-2 py-2 pointer-events-auto border ${shellTone}`}
          aria-label="Main Navigation"
        >
          <a href="#" className="flex items-center justify-center pr-2 pl-1" aria-label="Home">
            <LogoIcon />
          </a>

          <span
            className="nav-pill"
            aria-hidden="true"
            style={{
              width: pill.width,
              transform: `translateX(${pill.x}px)`,
              opacity: pill.visible ? 1 : 0,
            }}
          />

          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.label}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative z-10 text-sm font-medium px-3 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="#contact"
            className="press relative z-10 bg-white text-gray-900 text-sm font-semibold px-5 py-1.5 rounded-full hover:bg-gray-100 ml-1 whitespace-nowrap shrink-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-white/80"
          >
            Connect
          </a>
        </nav>

        <div className="md:hidden flex items-center justify-between w-full pointer-events-auto nav-drop">
          <a
            href="#"
            className={`nav-shell backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-2 border shadow-lg ${shellTone}`}
          >
            <LogoIcon />
            <span className="text-white text-xs font-semibold tracking-wider">MUSHARAF</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`nav-shell press backdrop-blur-md rounded-full w-10 h-10 text-white border focus:outline-none focus:ring-2 focus:ring-white/40 z-[70] relative ${shellTone}`}
          >
            <span className="absolute inset-0 flex items-center justify-center" data-open={isOpen}>
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        data-open={isOpen}
        inert={!isOpen}
        className="mobile-menu fixed inset-0 z-[60] pt-20 pb-6 px-5 shadow-lg bg-zinc-950/98 backdrop-blur-md border-b border-white/10 md:hidden flex flex-col overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="flex flex-col w-full divide-y divide-white/10">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={handleLinkClick}
              aria-current={active === item.href ? 'true' : undefined}
              className={`mobile-menu-item flex items-center justify-between py-3.5 text-base font-medium hover:text-red-400 ${
                active === item.href ? 'text-red-400' : 'text-white/90'
              }`}
              style={{ transitionDelay: isOpen ? `${80 + index * 50}ms` : '0ms' }}
            >
              {item.label}
              <span className="text-[10px] tracking-[0.2em] text-white/30">
                {String(index + 1).padStart(2, '0')}
              </span>
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={handleLinkClick}
          className="mobile-menu-item press w-full mt-6 bg-white text-gray-900 text-sm font-semibold py-3 rounded-full hover:bg-gray-100 text-center shadow-md focus:outline-none focus:ring-2 focus:ring-white/50"
          style={{ transitionDelay: isOpen ? `${80 + navItems.length * 50}ms` : '0ms' }}
        >
          Connect
        </a>
      </div>
    </>
  );
}
