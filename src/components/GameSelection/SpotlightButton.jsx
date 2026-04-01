import { useRef, useState } from "react";
import { motion as Motion } from "framer-motion";

export function SpotlightButton({ children, game, onClick, onHoverStart, isMobile }) {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current || isMobile) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <Motion.button
      type="button"
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => { setOpacity(1); onHoverStart?.(e); }}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      style={{
        position: "relative",
        marginTop: isMobile ? 10 : 40,
        zIndex: 10,
        padding: 6,
        borderRadius: 12,
        background: "rgba(10, 20, 40, 0.4)",
        border: `2px solid ${game.color}55`,
        boxShadow: `0 0 30px ${game.glow}, inset 0 0 20px ${game.glow}`,
        backdropFilter: "blur(8px)",
        cursor: "pointer",
        transform: isMobile ? "scale(0.85)" : "none",
        overflow: "hidden"
      }}
      whileHover={{ 
        scale: isMobile ? 0.9 : 1.05, 
        borderColor: game.color, 
        boxShadow: `0 0 50px ${game.glow}, inset 0 0 30px ${game.glow}` 
      }}
      whileTap={{ scale: isMobile ? 0.8 : 0.95 }}
    >
      <div
        style={{
          position: "absolute",
          inset: -2,
          background: `radial-gradient(120px circle at ${position.x}px ${position.y}px, ${game.color}90, transparent 50%)`,
          opacity,
          transition: "opacity 0.3s",
          pointerEvents: "none",
          zIndex: 0
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.02) 100%)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 8,
          padding: "16px 50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </Motion.button>
  );
}
