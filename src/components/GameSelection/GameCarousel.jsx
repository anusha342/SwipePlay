import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { games } from "../../data/games";
import { GameCard } from "./GameCard";
import VideoModal from "./VideoModal";
import { SpotlightButton } from "./SpotlightButton";
import { useUISounds } from "../../hooks/useUISounds";

function useViewport() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return width;
}

export default function GameCarousel() {
  const windowWidth = useViewport();
  const isMobile = windowWidth <= 768;
  const { playHover, playSwitch, playSelect } = useUISounds();
  
  const CAROUSEL_CONFIG = {
    CARD_W: Math.min(windowWidth * 0.85, 640),
    CARD_H: isMobile ? 300 : 380,
    CARD_SPACING: Math.min(windowWidth * 0.9, 680),
    isMobile,
    playHover,
  };
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalGame, setModalGame] = useState(null);
  const dragStartX = useRef(null);
  const game = games[activeIndex];

  const prev = () => { playSwitch(); setActiveIndex((i) => (i - 1 + games.length) % games.length); };
  const next = () => { playSwitch(); setActiveIndex((i) => (i + 1) % games.length); };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleDragStart = (e) => {
    dragStartX.current = e.touches?.[0]?.clientX ?? e.clientX;
  };
  const handleDragEnd = (e) => {
    const endX = e.changedTouches?.[0]?.clientX ?? e.clientX;
    const diff = (dragStartX.current ?? 0) - endX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#04040c",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden",
        position: "relative",
        userSelect: "none",
      }}
    >
      <AnimatePresence mode="wait">
        <Motion.img
          key={`bg-${game.id}`}
          src={game.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            position: "fixed",
            inset: -50,
            width: "120vw",
            height: "120vh",
            objectFit: "cover",
            filter: "blur(50px) grayscale(0.6)",
            zIndex: 0,
            pointerEvents: "none"
          }}
        />
        <Motion.div
          key={game.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: "fixed",
            inset: 0,
            background: `radial-gradient(ellipse 60% 50% at 50% 60%, ${game.glow} 0%, transparent 70%)`,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      </AnimatePresence>

      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "fixed",
          inset: 0,
          border: "1.5px solid rgba(255,255,255,0.06)",
          pointerEvents: "none",
          zIndex: 50,
          margin: 16,
          borderRadius: 8,
        }}
      >
        <div style={{ position: "absolute", top: -2, left: -2, width: 30, height: 30, borderTop: "3px solid #fff", borderLeft: "3px solid #fff", borderRadius: "8px 0 0 0" }} />
        <div style={{ position: "absolute", top: -2, right: -2, width: 30, height: 30, borderTop: "3px solid #fff", borderRight: "3px solid #fff", borderRadius: "0 8px 0 0" }} />
        <div style={{ position: "absolute", bottom: -2, left: -2, width: 30, height: 30, borderBottom: "3px solid #fff", borderLeft: "3px solid #fff", borderRadius: "0 0 0 8px" }} />
        <div style={{ position: "absolute", bottom: -2, right: -2, width: 30, height: 30, borderBottom: "3px solid #fff", borderRight: "3px solid #fff", borderRadius: "0 0 8px 0" }} />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 60,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "all",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", padding: "16px 24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3, width: 22 }}>
              {Array.from({length: 9}).map((_, i) => (
                <div key={i} style={{ width: 5, height: 5, background: "#fff", opacity: 0.9, borderRadius: 1 }} />
              ))}
            </div>
          </div>
          
          <div
            style={{
              clipPath: "polygon(0 0, 100% 0, 92% 100%, 8% 100%)",
              background: "linear-gradient(180deg, rgba(20,20,30,0.95), rgba(0,0,0,0.8))",
              borderBottom: "1.5px solid rgba(255,255,255,0.15)",
              padding: isMobile ? "12px 30px" : "16px 80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: -2,
            }}
          >
            <div style={{ fontSize: isMobile ? 12 : 16, letterSpacing: isMobile ? 2 : 4, color: "#fff", fontWeight: 700 }}>
              SELECT YOUR GAME
            </div>
          </div>

          <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 5, cursor: "pointer" }}>
            <div style={{ width: 28, height: 3, background: "#fff", opacity: 0.9, borderRadius: 2 }} />
            <div style={{ width: 28, height: 3, background: "#fff", opacity: 0.9, borderRadius: 2 }} />
            <div style={{ width: 28, height: 3, background: "#fff", opacity: 0.9, borderRadius: 2 }} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: isMobile ? 320 : 420,
          zIndex: 10,
          marginTop: isMobile ? 40 : 20,
        }}

        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
      >
        {games.map((g, i) => (
          <GameCard key={g.id} game={g} index={i} activeIndex={activeIndex} onClick={setActiveIndex} config={CAROUSEL_CONFIG} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: isMobile ? 30 : 50,
          left: isMobile ? 10 : 60,
          right: isMobile ? 10 : 60,
          display: "flex",
          justifyContent: "space-between",
          zIndex: 20,
          pointerEvents: "none",
        }}
      >
        {[
          ["<", prev],
          [">", next],
        ].map(([label, handler]) => (
          <Motion.button
            key={label}
            whileHover={{ scale: 1.2, x: label === "<" ? -10 : 10, filter: `drop-shadow(0 0 15px ${game.color})` }}
            whileTap={{ scale: 0.9 }}
            onClick={handler}
            type="button"
            style={{
              pointerEvents: "all",
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: isMobile ? 60 : 100,
              fontWeight: 900,
              cursor: "pointer",
              lineHeight: 1,
              fontFamily: "system-ui, sans-serif",
              filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.8))",
            }}
          >
            {label}
          </Motion.button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, zIndex: 10, marginTop: 22 }}>
        {games.map((g, i) => (
          <Motion.div
            key={g.id}
            onClick={() => setActiveIndex(i)}
            animate={{
              width: i === activeIndex ? 28 : 6,
              background: i === activeIndex ? game.color : "rgba(255,255,255,0.15)",
            }}
            style={{
              height: 6,
              borderRadius: 3,
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <Motion.div
          key={`play-${game.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{ zIndex: 10 }}
        >
          <SpotlightButton game={game} isMobile={isMobile} onClick={() => { playSelect(); setModalGame(game); }} onHoverStart={playHover}>
            <span
              style={{
                color: "#fff",
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 4,
                textTransform: "uppercase",
                fontFamily: "system-ui, sans-serif",
                textShadow: "0 2px 10px rgba(0,0,0,0.6)",
              }}
            >
              START GAME
            </span>
          </SpotlightButton>
        </Motion.div>
      </AnimatePresence>

      <div
        style={{
          marginTop: 20,
          zIndex: 10,
          fontSize: 10,
          letterSpacing: 2,
          color: "rgba(255,255,255,0.18)",
          fontFamily: "'Courier New', monospace",
        }}
      >
        ← → ARROW KEYS OR SWIPE TO NAVIGATE
      </div>

      <VideoModal game={modalGame} onClose={() => setModalGame(null)} />
    </div>
  );
}