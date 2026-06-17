import { motion } from "motion/react";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

interface MissionCompleteProps {
  missionTitle: string;
  xpEarned: number;
  totalXP: number;
  userLevel: number;
  onNewMission: () => void;
  onBackToSUAP: () => void;
}

export function MissionCompleteScreen({ missionTitle, xpEarned, totalXP, userLevel, onNewMission, onBackToSUAP }: MissionCompleteProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!shown) {
      setShown(true);
      const end = Date.now() + 2000;
      const frame = () => {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#6366f1", "#8b5cf6", "#fbbf24"] });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#6366f1", "#8b5cf6", "#fbbf24"] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 500 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: "32px 36px",
          width: 400,
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        {/* Trophy animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
          style={{ fontSize: 64, marginBottom: 12 }}
        >
          🏆
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: "#1f2937", marginBottom: 4 }}>Missão Concluída!</div>
          <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 20 }}>{missionTitle}</div>
        </motion.div>

        {/* XP earned */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          style={{ background: "linear-gradient(135deg, #f0f0ff, #ede9fe)", borderRadius: 14, padding: 16, marginBottom: 16 }}
        >
          <div style={{ fontSize: 32, fontWeight: 800, color: "#6366f1" }}>+{xpEarned} XP</div>
          <div style={{ fontSize: 12, color: "#8b5cf6" }}>Total: {totalXP} XP acumulados</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4, marginTop: 6 }}>
            <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>⭐ Nível {userLevel}</span>
          </div>
        </motion.div>

        {/* Achievement unlocked */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 12, padding: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}
        >
          <motion.div
            initial={{ rotate: -30 }}
            animate={{ rotate: [0, -10, 10, -5, 0] }}
            transition={{ delay: 0.8, duration: 0.5 }}
            style={{ fontSize: 32 }}
          >
            🗺️
          </motion.div>
          <div>
            <div style={{ fontSize: 10, color: "#92400e", fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>Conquista desbloqueada!</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#78350f" }}>Explorador do SUAP</div>
            <div style={{ fontSize: 11, color: "#b45309" }}>Você completou sua primeira missão!</div>
          </div>
        </motion.div>

        {/* Progress bar */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>Progresso para Nível {userLevel + 1}</span>
            <span style={{ fontSize: 11, color: "#6366f1", fontWeight: 600 }}>{Math.round((totalXP / 300) * 100)}%</span>
          </div>
          <div style={{ background: "#e5e7eb", borderRadius: 10, height: 8, overflow: "hidden" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((totalXP / 300) * 100, 100)}%` }}
              transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
              style={{ height: "100%", background: "linear-gradient(90deg, #6366f1, #8b5cf6)", borderRadius: 10 }}
            />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onBackToSUAP}
            style={{ flex: 1, padding: "11px 16px", background: "#f9fafb", color: "#374151", border: "1px solid #e5e7eb", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            Voltar ao SUAP
          </button>
          <button
            onClick={onNewMission}
            style={{ flex: 1, padding: "11px 16px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" }}
          >
            Nova Missão 🚀
          </button>
        </div>
      </motion.div>
    </div>
  );
}
