import React, { useRef } from 'react';

const CSS = `
.sb {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0 1.5rem;
  border-radius: 10px;
  overflow: hidden;
  color: #E5FFF5;
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  background: linear-gradient(180deg, #174EA6 0%, #071A3D 100%);
  box-shadow: inset 0 1px 0 rgba(115, 217, 194, 0.38), inset 0 -1px 0 rgba(4, 13, 33, 0.7), 0 12px 28px rgba(4, 13, 33, 0.42);
  transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 220ms ease;
}
.sb:hover {
  transform: translateY(-2px);
  box-shadow: inset 0 1px 0 rgba(115, 217, 194, 0.55), inset 0 -1px 0 rgba(4, 13, 33, 0.7), 0 16px 34px rgba(22, 166, 182, 0.28);
}
.sb:active {
  transform: scale(0.97);
}
.sb-surface {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  opacity: var(--so, 0);
  transition: opacity 250ms ease;
  background: radial-gradient(130px circle at var(--sx, 50%) var(--sy, -30%), rgba(115, 217, 194, 0.38), transparent 65%);
}
.sb-rim {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: calc(0.38 + var(--so, 0) * 0.62);
  transition: opacity 250ms ease;
  background: radial-gradient(90px circle at var(--sx, 50%) var(--sy, 50%), rgba(115, 217, 194, 0.95), rgba(22, 166, 182, 0.2) 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.sb-sweep {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 40%;
  z-index: -1;
  pointer-events: none;
  transform: skewX(-18deg);
  background: linear-gradient(105deg, transparent 20%, rgba(229, 255, 245, 0.28) 50%, transparent 80%);
  animation: sb-sweep 4.2s ease-in-out infinite;
}
@keyframes sb-sweep {
  0%, 55% { left: -60%; }
  100% { left: 140%; }
}
.sb-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
}
`;

export default function SpecularButton({ href, children, className = '', ...rest }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - r.left}px`);
    el.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };

  const enter = (e) => {
    move(e);
    ref.current?.style.setProperty('--so', 1);
  };

  const leave = () => {
    ref.current?.style.setProperty('--so', 0);
  };

  const Tag = href ? 'a' : 'button';

  return (
    <>
      <style>{CSS}</style>
      <Tag
        ref={ref}
        href={href}
        className={`sb font-heading ${className}`}
        onPointerEnter={enter}
        onPointerMove={move}
        onPointerLeave={leave}
        {...rest}
      >
        <span className="sb-surface" aria-hidden="true" />
        <span className="sb-rim" aria-hidden="true" />
        <span className="sb-sweep" aria-hidden="true" />
        <span className="sb-label">{children}</span>
      </Tag>
    </>
  );
}
