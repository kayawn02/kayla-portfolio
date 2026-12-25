import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

const CSS = `
.gn-nav {
  position: relative;
  border-radius: 9999px;
  background: rgba(7, 26, 61, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 8px 28px rgba(3, 12, 32, 0.35), inset 0 0 0 1px rgba(115, 217, 194, 0.16);
}
.gn-ul {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 0.2rem;
  padding: 0.3rem;
  margin: 0;
  list-style: none;
}
.gn-li {
  position: relative;
  border-radius: 9999px;
  color: #B8D4F0;
  transition: color 0.25s ease;
  white-space: nowrap;
}
.gn-li a {
  display: block;
  padding: 0.45rem 1.05rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: inherit;
  text-decoration: none;
  user-select: none;
}
.gn-li:hover {
  color: #E5FFF5;
}
.gn-li.is-active,
.gn-li.is-active:hover {
  color: #05132E;
}
.gn-blob {
  position: absolute;
  z-index: 0;
  pointer-events: none;
  opacity: 0;
  filter: url(#gn-goo);
  transition: left 0.38s cubic-bezier(0.4, 0, 0.2, 1), top 0.38s cubic-bezier(0.4, 0, 0.2, 1), width 0.38s cubic-bezier(0.4, 0, 0.2, 1), height 0.38s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
}
.gn-pill {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background: #16A6B6;
}
.gn-pop .gn-pill {
  animation: gn-pop 0.32s ease both;
}
@keyframes gn-pop {
  from { transform: scale(0.84); }
  to { transform: scale(1); }
}
.gn-particle,
.gn-point {
  display: block;
  opacity: 0;
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  transform-origin: center;
}
.gn-particle {
  --time: 1.1s;
  position: absolute;
  top: calc(50% - 8px);
  left: calc(50% - 8px);
  animation: gn-particle var(--time) ease 1;
}
.gn-point {
  background: var(--color);
  opacity: 1;
  animation: gn-point var(--time) ease 1;
}
@keyframes gn-particle {
  0% { transform: rotate(0deg) translate(var(--start-x), var(--start-y)); opacity: 1; }
  75% { transform: rotate(calc(var(--rotate) * 0.6)) translate(var(--end-x), var(--end-y)); opacity: 1; }
  100% { transform: rotate(var(--rotate)) translate(calc(var(--end-x) * 0.5), calc(var(--end-y) * 0.5)); opacity: 0; }
}
@keyframes gn-point {
  0% { transform: scale(0); opacity: 0; }
  35% { transform: scale(calc(var(--scale) * 0.6)); opacity: 1; }
  70% { transform: scale(var(--scale)); opacity: 1; }
  100% { transform: scale(0); opacity: 0; }
}
`;

const noise = (n = 1) => n / 2 - Math.random() * n;
const getXY = (distance, i, total) => {
  const angle = ((360 + noise(8)) / total) * i * (Math.PI / 180);
  return [distance * Math.cos(angle), distance * Math.sin(angle)];
};

export default function GooeyNav({
  items,
  activeId,
  onItemClick,
  colors = ['#16A6B6', '#73D9C2', '#E5FFF5', '#174EA6'],
}) {
  const ulRef = useRef(null);
  const blobRef = useRef(null);
  const liRefs = useRef([]);
  const indexOf = (id) => items.findIndex((i) => i.id === id);
  const [current, setCurrent] = useState(() => Math.max(0, indexOf(activeId)));
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const lock = useRef(false);
  const idleT = useRef(0);
  const lastBurst = useRef(0);
  const mounted = useRef(false);

  useEffect(() => {
    if (!lock.current) {
      const idx = indexOf(activeId);
      if (idx >= 0) setCurrent(idx);
    }
  }, [activeId]);

  useEffect(() => {
    const onScroll = () => {
      if (!lock.current) return;
      clearTimeout(idleT.current);
      idleT.current = setTimeout(() => {
        lock.current = false;
        const idx = indexOf(activeRef.current);
        if (idx >= 0) setCurrent(idx);
      }, 180);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(idleT.current);
    };
  }, []);

  const place = () => {
    const li = liRefs.current[current];
    const b = blobRef.current;
    if (!b) return;
    if (!li) {
      b.style.opacity = 0;
      return;
    }
    b.style.opacity = 1;
    b.style.left = li.offsetLeft + 'px';
    b.style.top = li.offsetTop + 'px';
    b.style.width = li.offsetWidth + 'px';
    b.style.height = li.offsetHeight + 'px';
  };

  useLayoutEffect(place, [current]);

  useEffect(() => {
    const ro = new ResizeObserver(place);
    if (ulRef.current) ro.observe(ulRef.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [current]);

  const makeParticles = (el) => {
    const particleCount = 10;
    for (let i = 0; i < particleCount; i++) {
      const start = getXY(55, particleCount - i, particleCount);
      const end = getXY(8 + noise(5), particleCount - i, particleCount);
      const scale = 0.8 + noise(0.2);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const rotate = noise(40);

      const particle = document.createElement('span');
      const point = document.createElement('span');
      particle.className = 'gn-particle';
      particle.style.setProperty('--start-x', `${start[0]}px`);
      particle.style.setProperty('--start-y', `${start[1]}px`);
      particle.style.setProperty('--end-x', `${end[0]}px`);
      particle.style.setProperty('--end-y', `${end[1]}px`);
      particle.style.setProperty('--rotate', `${rotate}deg`);

      point.className = 'gn-point';
      point.style.setProperty('--scale', `${scale}`);
      point.style.setProperty('--color', color);

      particle.appendChild(point);
      el.appendChild(particle);
      setTimeout(() => {
        if (el.contains(particle)) el.removeChild(particle);
      }, 1150);
    }
  };

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const now = Date.now();
    if (now - lastBurst.current < 260) return;
    lastBurst.current = now;
    const b = blobRef.current;
    if (!b) return;
    b.classList.remove('gn-pop');
    void b.offsetWidth;
    b.classList.add('gn-pop');
    makeParticles(b);
  }, [current]);

  const handleClick = (idx) => {
    lock.current = true;
    setCurrent(idx);
    if (onItemClick) onItemClick();
  };

  return (
    <>
      <style>{CSS}</style>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="gn-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <nav aria-label="Navigasi utama" className="gn-nav hidden md:block">
        <div ref={blobRef} className="gn-blob" aria-hidden="true">
          <span className="gn-pill" />
        </div>
        <ul ref={ulRef} className="gn-ul font-heading">
          {items.map((item, idx) => (
            <li
              key={item.id}
              ref={(el) => (liRefs.current[idx] = el)}
              className={`gn-li ${current === idx ? 'is-active' : ''}`}
            >
              <a
                href={`#${item.id}`}
                onClick={() => handleClick(idx)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
