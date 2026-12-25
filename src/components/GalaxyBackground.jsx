import React from 'react';

export default function GalaxyBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{
        background: 'linear-gradient(155deg, #05132E 0%, #071A3D 45%, #0B275C 78%, #092B4F 100%)',
      }}
    >
      {/* Top Cobalt Glow */}
      <div
        className="absolute -top-36 left-1/3 -translate-x-1/2 w-[48rem] h-[30rem] rounded-full blur-[120px] opacity-[0.28]"
        style={{ background: 'radial-gradient(circle, #174EA6 0%, #071A3D 65%, transparent 100%)' }}
      />

      {/* Bottom Right Ocean Cyan Glow (Matching Image 2 Blue-Teal Gradient) */}
      <div
        className="absolute -bottom-44 -right-24 w-[44rem] h-[34rem] rounded-full blur-[130px] opacity-[0.24]"
        style={{ background: 'radial-gradient(circle, #16A6B6 0%, #174EA6 55%, transparent 100%)' }}
      />

      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 ambient-grid opacity-75" />
    </div>
  );
}
