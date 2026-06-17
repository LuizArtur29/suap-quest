import { motion, AnimatePresence } from "motion/react";
import { Trophy, Star, Target, ChevronRight, BookOpen, FileText, User } from "lucide-react";

interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  status: "locked" | "available" | "in-progress" | "completed";
  icon: React.ReactNode;
  steps: number;
}

interface QuestPanelProps {
  view: "welcome" | "missions" | "progress";
  onStartMission: (id: string) => void;
  onViewChange: (v: "welcome" | "missions" | "progress") => void;
  completedMissions: string[];
  currentMission?: string;
  userLevel: number;
  userXP: number;
  totalXP: number;
}

const missions: Mission[] = [
  {
    id: "trancamento-matricula",
    title: "Abrir Requerimento de Trancamento",
    description: "Aprenda a abrir um requerimento de trancamento voluntário de matrícula no SUAP.",
    xp: 150,
    status: "available",
    icon: <FileText size={18} />,
    steps: 7,
  },
  {
    id: "editar-caracterizacao",
    title: "Editar Caracterização do Aluno",
    description: "Aprenda a acessar seus dados, editar a caracterização socioeconômica e salvar as alterações.",
    xp: 100,
    status: "available",
    icon: <User size={18} />,
    steps: 5,
  },
  {
    id: "consultar-notas",
    title: "Consultar Informações Acadêmicas",
    description: "Acesse seu histórico, boletim e situação de matrícula com facilidade.",
    xp: 60,
    status: "available",
    icon: <BookOpen size={18} />,
    steps: 4,
  },
];

export function QuestPanel({ view, onStartMission, onViewChange, completedMissions, currentMission, userLevel, userXP, totalXP }: QuestPanelProps) {
  const xpPercent = Math.round((userXP / totalXP) * 100);
  const completedCount = completedMissions.length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{
        position: "absolute",
        bottom: 90,
        right: 24,
        width: 340,
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 8px 40px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)",
        overflow: "hidden",
        zIndex: 190,
        maxHeight: "calc(100vh - 140px)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)", padding: "16px 18px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Trophy size={18} color="#fff" />
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>SUAP Quest</div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 11 }}>Seu guia interativo no SUAP</div>
          </div>
          <div style={{ marginLeft: "auto", background: "rgba(255,255,255,0.2)", borderRadius: 20, padding: "3px 10px" }}>
            <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: 12 }}>⭐ Nível {userLevel}</span>
          </div>
        </div>
        {/* XP bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 10 }}>Experiência</span>
            <span style={{ color: "#fff", fontSize: 10, fontWeight: 600 }}>{userXP} / {totalXP} XP</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.25)", borderRadius: 10, height: 6, overflow: "hidden" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ height: "100%", background: "#fbbf24", borderRadius: 10 }}
            />
          </div>
        </div>
      </div>

      {/* Nav tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #f0f0f0", flexShrink: 0 }}>
        {(["welcome", "missions", "progress"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => onViewChange(tab)}
            style={{
              flex: 1,
              padding: "10px 4px",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: 11,
              fontWeight: 600,
              color: view === tab ? "#6366f1" : "#9ca3af",
              borderBottom: view === tab ? "2px solid #6366f1" : "2px solid transparent",
              transition: "all 0.2s",
            }}
          >
            {tab === "welcome" ? "🏠 Início" : tab === "missions" ? "🎯 Missões" : "📊 Progresso"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ overflowY: "auto", flex: 1 }}>
        <AnimatePresence mode="wait">
          {view === "welcome" && (
            <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: 18 }}>
              <div style={{ textAlign: "center", padding: "8px 0 16px" }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>👋</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1f2937", marginBottom: 6 }}>Bem-vindo ao SUAP Quest!</div>
                <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, margin: "0 0 20px" }}>
                  Aprenda a usar o SUAP completando missões guiadas. Ganhe XP, suba de nível e desbloqueie conquistas!
                </p>
              </div>

              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 18 }}>
                {[
                  { label: "Missões", value: `${completedCount}/${missions.length}`, icon: "🎯" },
                  { label: "Nível atual", value: `Nível ${userLevel}`, icon: "⭐" },
                  { label: "XP Total", value: `${userXP} XP`, icon: "✨" },
                ].map(s => (
                  <div key={s.label} style={{ background: "#f9fafb", borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: 18, marginBottom: 2 }}>{s.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: "#9ca3af" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onStartMission("trancamento-matricula")}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  marginBottom: 8,
                  boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
                }}
              >
                🚀 Iniciar missão
              </button>
              <button
                onClick={() => onViewChange("missions")}
                style={{
                  width: "100%",
                  padding: "10px 16px",
                  background: "#f9fafb",
                  color: "#6366f1",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Ver missões disponíveis →
              </button>
            </motion.div>
          )}

          {view === "missions" && (
            <motion.div key="missions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: 14 }}>
              {/* Overall progress */}
              <div style={{ background: "#f0f0ff", borderRadius: 10, padding: 12, marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#6366f1" }}>Progresso Geral</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#6366f1" }}>{Math.round((completedCount / missions.length) * 100)}%</span>
                </div>
                <div style={{ background: "#ddd8ff", borderRadius: 10, height: 8, overflow: "hidden" }}>
                  <motion.div
                    animate={{ width: `${(completedCount / missions.length) * 100}%` }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #6366f1, #8b5cf6)", borderRadius: 10 }}
                  />
                </div>
                <div style={{ fontSize: 10, color: "#8b8cb1", marginTop: 4 }}>{completedCount} de {missions.length} missões concluídas</div>
              </div>

              {/* Mission cards */}
              {missions.map(mission => {
                const isCompleted = completedMissions.includes(mission.id);
                const isActive = currentMission === mission.id;
                const status = isCompleted ? "completed" : isActive ? "in-progress" : mission.status;
                return (
                  <MissionCard
                    key={mission.id}
                    mission={{ ...mission, status }}
                    onStart={() => onStartMission(mission.id)}
                  />
                );
              })}
            </motion.div>
          )}

          {view === "progress" && (
            <motion.div key="progress" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: 16 }}>
              {/* User card */}
              <div style={{ background: "linear-gradient(135deg, #f0f0ff, #ede9fe)", borderRadius: 12, padding: 16, marginBottom: 14, textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontSize: 20, color: "#fff", fontWeight: 700 }}>LR</div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#1f2937" }}>Luiz Rocha</div>
                <div style={{ fontSize: 12, color: "#8b5cf6", fontWeight: 600 }}>⭐ Nível {userLevel} — Explorador Iniciante</div>
              </div>

              {/* Stats grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                {[
                  { label: "XP Acumulado", value: `${userXP} XP`, color: "#f59e0b", icon: "✨" },
                  { label: "Missões Concluídas", value: `${completedCount}`, color: "#10b981", icon: "✅" },
                  { label: "Conquistas", value: completedCount > 0 ? "1" : "0", color: "#6366f1", icon: "🏆" },
                  { label: "Próximo nível", value: `${totalXP - userXP} XP`, color: "#ef4444", icon: "🎯" },
                ].map(s => (
                  <div key={s.label} style={{ background: "#f9fafb", borderRadius: 10, padding: 12 }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: "#9ca3af" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>🏆 Conquistas</div>
                {completedCount > 0 ? (
                  <div style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 10, padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 28 }}>🗺️</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#92400e" }}>Explorador do SUAP</div>
                      <div style={{ fontSize: 11, color: "#b45309" }}>Completou sua primeira missão!</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: "#f9fafb", borderRadius: 10, padding: 12, textAlign: "center", color: "#9ca3af", fontSize: 12 }}>
                    Complete missões para desbloquear conquistas 🔒
                  </div>
                )}
              </div>

              {/* Recommended */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>🎯 Próximas Missões Recomendadas</div>
                {missions.filter(m => !completedMissions.includes(m.id)).slice(0, 2).map(m => (
                  <div key={m.id} style={{ background: "#f0f0ff", borderRadius: 8, padding: "8px 12px", marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ color: "#6366f1" }}>{m.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{m.title}</div>
                      <div style={{ fontSize: 10, color: "#8b5cf6" }}>+{m.xp} XP</div>
                    </div>
                    <ChevronRight size={14} color="#6366f1" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function MissionCard({ mission, onStart }: { mission: Mission; onStart: () => void }) {
  const statusConfig = {
    locked: { label: "Bloqueada", color: "#9ca3af", bg: "#f9fafb", border: "#e5e7eb", dot: "#d1d5db" },
    available: { label: "Disponível", color: "#6366f1", bg: "#f0f0ff", border: "#c7d2fe", dot: "#6366f1" },
    "in-progress": { label: "Em andamento", color: "#f59e0b", bg: "#fffbeb", border: "#fde68a", dot: "#f59e0b" },
    completed: { label: "Concluída", color: "#10b981", bg: "#ecfdf5", border: "#a7f3d0", dot: "#10b981" },
  }[mission.status];

  return (
    <div style={{
      background: statusConfig.bg,
      border: `1px solid ${statusConfig.border}`,
      borderRadius: 10,
      padding: 12,
      marginBottom: 10,
      opacity: mission.status === "locked" ? 0.6 : 1,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: mission.status === "locked" ? "#e5e7eb" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: mission.status === "locked" ? "#9ca3af" : "#fff",
          flexShrink: 0,
        }}>
          {mission.status === "completed" ? "✓" : mission.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1f2937" }}>{mission.title}</span>
          </div>
          <div style={{ fontSize: 11, color: "#6b7280", lineHeight: 1.4, marginBottom: 8 }}>{mission.description}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ background: "#fff", border: `1px solid ${statusConfig.border}`, borderRadius: 20, padding: "2px 8px", fontSize: 10, color: statusConfig.color, fontWeight: 600 }}>
                <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: statusConfig.dot, marginRight: 4, verticalAlign: "middle" }} />
                {statusConfig.label}
              </span>
              <span style={{ fontSize: 10, color: "#f59e0b", fontWeight: 600 }}>+{mission.xp} XP</span>
            </div>
            {(mission.status === "available" || mission.status === "in-progress") && (
              <button
                onClick={onStart}
                style={{
                  background: mission.status === "in-progress" ? "#f59e0b" : "#6366f1",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "5px 12px",
                  fontSize: 11,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                {mission.status === "in-progress" ? "Continuar" : "Iniciar"}
              </button>
            )}
            {mission.status === "completed" && (
              <span style={{ fontSize: 18 }}>🏆</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
