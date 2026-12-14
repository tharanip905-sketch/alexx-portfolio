import { useEffect, useState } from 'react';

export function MouseGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden md:block transition-opacity duration-300"
      style={{
        background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(0, 168, 255, 0.095), rgba(156, 255, 0, 0.035) 45%, transparent 74%)`,
      }}
    />
  );
}
