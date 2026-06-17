import { motion, AnimatePresence } from "motion/react";

export interface HighlightRegion {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface TutorialStep {
  stepNumber: number;
  totalSteps: number;
  title: string;
  instruction: string;
  highlight: HighlightRegion;
  tooltipPosition: "top" | "bottom" | "right" | "left";
  hideHighlight?: boolean;
  tooltipOffset?: { x?: number; y?: number };
}

interface TutorialOverlayProps {
  step: TutorialStep;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  containerRef?: React.RefObject<HTMLDivElement>;
}

export function TutorialOverlay({ step, onNext, onBack, onSkip }: TutorialOverlayProps) {
  const { highlight, tooltipPosition } = step;
  const showHighlight = !step.hideHighlight;
  const pad = 6;

  const hTop = highlight.top - pad;
  const hLeft = highlight.left - pad;
  const hWidth = highlight.width + pad * 2;
  const hHeight = highlight.height + pad * 2;

  // Tooltip positioning
  const tooltipStyle: React.CSSProperties = (() => {
    switch (tooltipPosition) {
      case "bottom":
        return { top: hTop + hHeight + 12, left: hLeft + hWidth / 2 - 160, width: 320 };
      case "top":
        return { top: hTop - 160, left: hLeft + hWidth / 2 - 160, width: 320 };
      case "right":
        return { top: hTop + hHeight / 2 - 80, left: hLeft + hWidth + 12, width: 280 };
      case "left":
        return { top: hTop + hHeight / 2 - 80, left: hLeft - 292, width: 280 };
    }
  })();
  const adjustedTooltipStyle = {
    ...tooltipStyle,
    top: Number(tooltipStyle.top) + (step.tooltipOffset?.y ?? 0),
    left: Number(tooltipStyle.left) + (step.tooltipOffset?.x ?? 0),
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 100, pointerEvents: "none" }}>
      {showHighlight ? (
        <>
          {/* Dark overlay — 4 rectangles around highlight */}
          {/* Top */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: hTop, background: "rgba(0,0,0,0.65)", pointerEvents: "auto" }} />
          {/* Bottom */}
          <div style={{ position: "absolute", top: hTop + hHeight, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.65)", pointerEvents: "auto" }} />
          {/* Left */}
          <div style={{ position: "absolute", top: hTop, left: 0, width: hLeft, height: hHeight, background: "rgba(0,0,0,0.65)", pointerEvents: "auto" }} />
          {/* Right */}
          <div style={{ position: "absolute", top: hTop, left: hLeft + hWidth, right: 0, height: hHeight, background: "rgba(0,0,0,0.65)", pointerEvents: "auto" }} />
        </>
      ) : (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.65)", pointerEvents: "auto" }} />
      )}

      {/* Highlight border */}
      {showHighlight && (
        <motion.div
          key={`highlight-${step.stepNumber}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute",
            top: hTop,
            left: hLeft,
            width: hWidth,
            height: hHeight,
            borderRadius: 6,
            border: "2px solid #6366f1",
            boxShadow: "0 0 0 2px rgba(99,102,241,0.4), 0 0 20px rgba(99,102,241,0.3)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Tooltip */}
      <motion.div
        key={`tooltip-${step.stepNumber}`}
        initial={{ opacity: 0, y: tooltipPosition === "bottom" ? -8 : tooltipPosition === "top" ? 8 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        style={{
          position: "absolute",
          ...adjustedTooltipStyle,
          background: "#fff",
          borderRadius: 12,
          padding: 16,
          boxShadow: "0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)",
          pointerEvents: "auto",
          zIndex: 110,
        }}
      >
        {/* Connector arrow */}
        {showHighlight && tooltipPosition === "bottom" && (
          <div style={{
            position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
            width: 0, height: 0,
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderBottom: "8px solid #fff",
            filter: "drop-shadow(0 -2px 2px rgba(0,0,0,0.08))"
          }} />
        )}
        {showHighlight && tooltipPosition === "top" && (
          <div style={{
            position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)",
            width: 0, height: 0,
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderTop: "8px solid #fff",
          }} />
        )}
        {showHighlight && tooltipPosition === "right" && (
          <div style={{
            position: "absolute", top: "50%", left: -8, transform: "translateY(-50%)",
            width: 0, height: 0,
            borderTop: "8px solid transparent",
            borderBottom: "8px solid transparent",
            borderRight: "8px solid #fff",
          }} />
        )}

        {/* Step badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "#fff",
            borderRadius: 20,
            padding: "2px 10px",
            fontSize: 11,
            fontWeight: 700,
          }}>
            Passo {step.stepNumber} de {step.totalSteps}
          </div>
          {step.title && (
            <span style={{ fontSize: 12, color: "#6b7280", fontWeight: 600 }}>{step.title}</span>
          )}
        </div>

        <p style={{ margin: "0 0 14px 0", fontSize: 13, color: "#374151", lineHeight: 1.5 }}>
          {step.instruction}
        </p>

        {/* Progress dots */}
        <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
          {Array.from({ length: step.totalSteps }).map((_, i) => (
            <div
              key={i}
              style={{
                width: i + 1 === step.stepNumber ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: i + 1 <= step.stepNumber ? "#6366f1" : "#e5e7eb",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button
            onClick={onSkip}
            style={{ background: "none", border: "none", color: "#9ca3af", fontSize: 12, cursor: "pointer", padding: 0 }}
          >
            Pular tutorial
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            {step.stepNumber > 1 && (
              <button
                onClick={onBack}
                style={{
                  background: "#f3f4f6",
                  color: "#374151",
                  border: "none",
                  borderRadius: 8,
                  padding: "7px 14px",
                  fontSize: 12,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                ← Voltar
              </button>
            )}
            <button
              onClick={onNext}
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "7px 18px",
                fontSize: 12,
                cursor: "pointer",
                fontWeight: 600,
                boxShadow: "0 2px 8px rgba(99,102,241,0.3)",
              }}
            >
              {step.stepNumber === step.totalSteps ? "Concluir ✓" : "Próximo →"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
