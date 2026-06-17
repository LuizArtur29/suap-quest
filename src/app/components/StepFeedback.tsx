import { motion, AnimatePresence } from "motion/react";

interface StepFeedbackProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
}

export function StepFeedback({ message, visible, onDismiss }: StepFeedbackProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{
            position: "absolute",
            bottom: 90,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#fff",
            border: "2px solid #10b981",
            borderRadius: 12,
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 4px 20px rgba(16,185,129,0.2)",
            zIndex: 300,
            whiteSpace: "nowrap",
            cursor: "pointer",
          }}
          onClick={onDismiss}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            style={{ width: 28, height: 28, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
          >
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>✓</span>
          </motion.div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#065f46" }}>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
