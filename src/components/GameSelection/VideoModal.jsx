import { AnimatePresence, motion as Motion } from "framer-motion";

export default function VideoModal({ game, onClose }) {
  const videoSrc = "/videos/mov_bbb.mp4";

  return (
    <AnimatePresence>
      {game && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(8px)",
          }}
        >
          <Motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(92vw, 680px)",
              background: "#080810",
              borderRadius: 20,
              overflow: "hidden",
              border: `1px solid ${game.color}44`,
              boxShadow: `0 0 80px ${game.glow}, 0 0 0 1px ${game.color}22`,
            }}
          >
            <div
              style={{
                height: 3,
                background: `linear-gradient(90deg, transparent 0%, ${game.color} 40%, ${game.accent} 60%, transparent 100%)`,
              }}
            />

            <div style={{ padding: "28px 32px 32px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 24,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: 4,
                      color: game.color,
                      fontFamily: "'Courier New', monospace",
                      marginBottom: 6,
                    }}
                  >
                    HOW TO PLAY
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: 2, lineHeight: 1 }}>
                    {game.title.toUpperCase()}
                  </div>
                </div>
                {game.image ? (
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      overflow: "hidden",
                      border: `1px solid ${game.color}44`,
                      boxShadow: `0 0 18px ${game.glow}`,
                      flex: "0 0 auto",
                    }}
                  >
                    <img
                      src={game.image}
                      alt={game.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div style={{ fontSize: 32, filter: `drop-shadow(0 0 10px ${game.color})` }}>{game.icon}</div>
                )}
              </div>

              <div
                style={{
                  width: "100%",
                  paddingTop: "56.25%",
                  position: "relative",
                  borderRadius: 12,
                  background: `radial-gradient(ellipse at center, ${game.color}08 0%, #050508 70%)`,
                  border: `1px solid ${game.color}22`,
                  marginBottom: 24,
                  overflow: "hidden",
                }}
              >
                <video
                  key={`${game.id}-${videoSrc}`}
                  src={videoSrc}
                  controls
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
                {[
                  ["PLAYERS", game.players],
                  game.levels ? ["LEVELS", game.levels] : null,
                  game.duration ? ["DURATION", game.duration] : null,
                  ["MIN AGE", `${game.age}+`],
                ]
                  .filter(Boolean)
                  .map(([label, val]) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        background: `${game.color}0d`,
                        border: `1px solid ${game.color}22`,
                        borderRadius: 10,
                        padding: "10px 12px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 9,
                          color: game.color,
                          letterSpacing: 2,
                          fontFamily: "'Courier New', monospace",
                          marginBottom: 4,
                        }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{val}</div>
                    </div>
                  ))}
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <Motion.button
                  whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${game.glow}` }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  style={{
                    flex: 1,
                    background: `linear-gradient(135deg, ${game.color}, ${game.accent})`,
                    color: "#000",
                    border: "none",
                    borderRadius: 10,
                    padding: "14px 0",
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: 3,
                    cursor: "pointer",
                  }}
                >
                  PLAY NOW
                </Motion.button>
                <Motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  type="button"
                  style={{
                    width: 50,
                    background: "transparent",
                    color: "rgba(255,255,255,0.4)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    fontSize: 18,
                    cursor: "pointer",
                  }}
                >
                  ✕
                </Motion.button>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
