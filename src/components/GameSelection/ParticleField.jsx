import { useMemo } from "react";
import { motion as Motion } from "framer-motion";

export default function ParticleField({ color, particleCount = 12 }) {
  const particles = useMemo(() => {
    const rand = (seed) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };

    return Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: rand(i * 11.3) * 100,
      y: rand(i * 17.7) * 100,
      size: rand(i * 23.9) * 3 + 1,
      duration: rand(i * 31.1) * 4 + 3,
      delay: rand(i * 41.9) * 2,
    }));
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((p) => (
        <Motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: color,
            opacity: 0,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.7, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
