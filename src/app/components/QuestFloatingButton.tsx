import { motion, AnimatePresence } from "motion/react";
import { Trophy, X } from "lucide-react";

interface QuestFloatingButtonProps {
  onClick: () => void;
  isOpen: boolean;
  userLevel: number;
  xp: number;
}

export function QuestFloatingButton({ onClick, isOpen, userLevel, xp }: QuestFloatingButtonProps) {
  return (
    <motion.div
      style={{ position: "absolute", bottom: 24, right: 24, zIndex: 200 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <button
        onClick={onClick}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: isOpen
            ? "#6366f1"
            : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(99,102,241,0.45)",
          position: "relative",
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} color="#fff" />
            </motion.div>
          ) : (
            <motion.div key="trophy" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Trophy size={22} color="#fff" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Level badge */}
        <div style={{
          position: "absolute",
          top: -4,
          right: -4,
          background: "#f59e0b",
          color: "#fff",
          borderRadius: "50%",
          width: 20,
          height: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
          fontWeight: 700,
          border: "2px solid #fff",
        }}>
          {userLevel}
        </div>
      </button>
      {/* Tooltip */}
      {!isOpen && (
        <div style={{
          position: "absolute",
          right: 64,
          top: "50%",
          transform: "translateY(-50%)",
          background: "#1f2937",
          color: "#fff",
          borderRadius: 8,
          padding: "6px 10px",
          fontSize: 11,
          whiteSpace: "nowrap",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          pointerEvents: "none",
        }}>
          SUAP Quest
          <div style={{
            position: "absolute",
            right: -6,
            top: "50%",
            transform: "translateY(-50%)",
            width: 0,
            height: 0,
            borderTop: "5px solid transparent",
            borderBottom: "5px solid transparent",
            borderLeft: "6px solid #1f2937",
          }} />
        </div>
      )}
    </motion.div>
  );
}
