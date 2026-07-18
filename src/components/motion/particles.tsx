const particles = Array.from({ length: 22 }).map((_, i) => {
  const seed = i * 137.5;
  return {
    left: `${(seed % 100).toFixed(2)}%`,
    top: `${((seed * 1.7) % 100).toFixed(2)}%`,
    size: 2 + (i % 4),
    duration: 5 + (i % 6),
    delay: (i % 5) * 0.6,
  };
});

export function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold/50"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s, pulse-slow ${particle.duration * 0.7}s ease-in-out infinite ${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
