import React from 'react';

export function LightSweepOverlay({ active = true, speed = 1 }) {
  if (!active) return null;

  return (
    <div className="light-sweep-container absolute inset-0 pointer-events-none rounded-2xl z-20 overflow-hidden">
      <div
        className="light-sweep-layer animate-sweep-active"
        style={{
          animationDuration: `${4.5 / speed}s`
        }}
      />
    </div>
  );
}
