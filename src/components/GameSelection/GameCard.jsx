import { memo, useState } from "react";
import { AnimatePresence, motion as Motion, useMotionValue, useTransform } from "framer-motion";
import ParticleField from "./ParticleField";
import ScanlineOverlay from "./ScanlineOverlay";
import { GlitchText } from "./GlitchText";
export const GameCard = memo(function GameCard({ game, index, activeIndex, onClick, config }) {
  const { CARD_W, CARD_H, CARD_SPACING, isMobile, playHover } = config;
  
  const [isHovered, setIsHovered] = useState(false);
  const offset = index - activeIndex;
  const absOffset = Math.abs(offset);
  const isActive = offset === 0;
  const isVisible = absOffset <= 2;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [8, -8]);
  const rotateYCard = useTransform(x, [-150, 150], [-8, 8]);

  if (!isVisible) return null;

  const xPos = offset * CARD_SPACING;
  const zIndex = 10 - absOffset;
  const scale = isActive ? 1 : Math.max(0.72, 1 - absOffset * 0.14);
  const opacity = isActive ? 1 : Math.max(0.25, 1 - absOffset * 0.38);
  const rotateY = offset * -12;

  const handleMouseMove = (e) => {
    if (!isActive || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    if (isActive) setIsHovered(false);
  };

  return (
    <Motion.div
      onClick={() => !isActive && onClick(index)}
      onHoverStart={() => {
        if (isActive) {
          setIsHovered(true);
          playHover?.();
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        translateX: "-50%",
        translateY: "-50%",
        zIndex,
        cursor: isActive ? "default" : "pointer",
        width: CARD_W,
        height: CARD_H,
        willChange: "transform, opacity",
        ...(!isMobile && isActive ? { rotateX, rotateY: rotateYCard } : {}),
      }}
      animate={{
        x: xPos,
        scale,
        opacity,
        rotateY: isActive && !isMobile ? 0 : rotateY,
        rotateX: 0,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          position: "relative",
          border: isActive ? `1.5px solid ${game.color}` : "1.5px solid rgba(255,255,255,0.10)",
          boxShadow: isActive
            ? `0 0 40px ${game.glow}, 0 20px 60px rgba(0,0,0,0.8)`
            : "0 10px 40px rgba(0,0,0,0.6)",
          background: "#080b12",
          transform: "translateZ(0)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          {game.image && (
            <Motion.img
              src={game.image}
              alt={game.title}
              draggable={false}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: isActive && isHovered ? "blur(12px) brightness(0.4)" : "brightness(1) saturate(1.1)",
                transition: "filter 0.3s ease",
              }}
            />
          )}

          <ScanlineOverlay />
          {isActive && <ParticleField color={game.color} />}

          <AnimatePresence>
            {isActive && isHovered && (
              <Motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    background: "rgba(220, 220, 220, 0.95)",
                    color: "#000",
                    padding: "6px 16px",
                    borderRadius: 4,
                    fontWeight: 900,
                    letterSpacing: 2,
                    fontSize: 20,
                    marginBottom: 12,
                    textTransform: "uppercase",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  }}
                >
                  HOW TO PLAY
                </div>
                <div
                  style={{
                    color: "#fff",
                    fontWeight: 900,
                    fontSize: 34,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    textShadow: "0 2px 10px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.3)",
                    textAlign: "center",
                    padding: "0 20px",
                  }}
                >
                  <GlitchText text={game.title} />
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        <div
          style={{
            height: isMobile ? "auto" : 60,
            minHeight: 60,
            background: "#111625",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isMobile ? "12px 14px" : "0 20px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            zIndex: 10,
            flexWrap: isMobile ? "wrap" : "nowrap",
            gap: isMobile ? 8 : 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: isMobile ? 18 : 22, filter: "drop-shadow(0 0 5px rgba(255,255,255,0.3))" }}>
              {game.icon}
            </span>
            <span
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: isMobile ? 13 : 16,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              {game.title}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              gap: isMobile ? 8 : 14,
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
              fontFamily: "system-ui, sans-serif",
              flexWrap: "wrap",
            }}
          >
            {game.players && (
              <div>
                <span style={{ color: "#4da8da", marginRight: 6 }}>PLAYERS:</span>
                <span style={{ color: "#fff" }}>{game.players}</span>
              </div>
            )}
            {(game.levels || game.duration) && (
              <div>
                <span style={{ color: "#4da8da", marginRight: 6 }}>
                  {game.levels ? "LEVELS:" : "DURATION:"}
                </span>
                <span style={{ color: "#fff" }}>{game.levels || game.duration}</span>
              </div>
            )}
            {game.age && (
              <div>
                <span style={{ color: "#4da8da", marginRight: 6 }}>AGE:</span>
                <span style={{ color: "#fff" }}>{game.age}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Motion.div>
  );
});
