import React from 'react';

export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0a0d0c]">
      {/* Subtle Top & Bottom Mint-Emerald Ambient Glows */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[46rem] h-[28rem] rounded-full blur-[115px] opacity-[0.12]"
        style={{ background: 'radial-gradient(circle, #00e5c3 0%, #006a58 55%, transparent 100%)' }}
      />
      <div
        className="absolute -bottom-48 right-[-10%] w-[38rem] h-[28rem] rounded-full blur-[120px] opacity-[0.09]"
        style={{ background: 'radial-gradient(circle, #00b99f 0%, #07221c 60%, transparent 100%)' }}
      />

      {/* Architectural Hairline Grid */}
      <div className="absolute inset-0 ambient-grid opacity-80" />

      {/* Subtle Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 55%, rgba(4, 7, 6, 0.72) 100%)',
        }}
      />
    </div>
  );
}
