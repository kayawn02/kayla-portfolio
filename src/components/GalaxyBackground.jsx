import React from 'react';

export default function GalaxyBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{
        background:
          'radial-gradient(110% 85% at 92% 94%, rgba(115, 217, 194, 0.45) 0%, rgba(22, 166, 182, 0.36) 28%, rgba(23, 78, 166, 0.28) 56%, rgba(7, 26, 61, 0.98) 88%), radial-gradient(85% 70% at 8% 55%, rgba(22, 166, 182, 0.28) 0%, rgba(23, 78, 166, 0.25) 42%, transparent 78%), linear-gradient(160deg, #040F26 0%, #071A3D 38%, #0E357A 72%, #11648C 100%)',
      }}
    >
      {/* Smooth Luminous Cobalt & Cyan Blooms (Image 3 Mesh Gradient Style, Zero Grid) */}
      <div
        className="absolute -top-24 -left-24 w-[46rem] h-[40rem] rounded-full blur-[130px] opacity-[0.42]"
        style={{ background: 'radial-gradient(circle, #174EA6 0%, #071A3D 70%, transparent 100%)' }}
      />
      <div
        className="absolute top-[28%] left-[12%] w-[36rem] h-[32rem] rounded-full blur-[140px] opacity-[0.34]"
        style={{ background: 'radial-gradient(circle, #16A6B6 0%, #174EA6 55%, transparent 100%)' }}
      />
      <div
        className="absolute -bottom-32 -right-20 w-[48rem] h-[42rem] rounded-full blur-[130px] opacity-[0.48]"
        style={{ background: 'radial-gradient(circle, #73D9C2 0%, #16A6B6 42%, #174EA6 78%, transparent 100%)' }}
      />
    </div>
  );
}
